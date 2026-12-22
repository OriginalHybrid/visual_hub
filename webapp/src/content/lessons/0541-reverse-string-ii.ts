import type { Lesson } from "../../lib/types";

export const reverseStringII: Lesson = {
  question: 541,
  statement:
    "Given a string `s` and an integer `k`, reverse the first `k` characters of every `2k`-character block, counting from the start of the string. If fewer than `k` characters remain, reverse all of them; if at least `k` but fewer than `2k` remain, reverse the first `k` and leave the rest.",
  example: {
    input: 's = "abcdefg", k = 2',
    output: '"bacdfeg"',
    explanation: 'The first block "abcd" becomes "bacd" and the second block "efg" becomes "feg".',
  },
  tags: ["Two Pointers", "String", "Simulation"],
  approaches: [
    {
      id: "manual-swaps",
      name: "Swap pairs by hand",
      tagline: "Walk each block with two pointers and exchange characters until they meet.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "chars = list(s); n = len(chars)",
        "start = 0",
        "while start < n:",
        "    left, right = start, min(start + k, n) - 1",
        "    while left < right:",
        "        swap chars[left] and chars[right]",
        "        left, right = left + 1, right - 1",
        "    start += 2 * k",
        'return "".join(chars)',
      ],
      code: `def reverse_str(s, k):
    chars = list(s)
    n = len(chars)
    start = 0
    while start < n:
        left, right = start, min(start + k, n) - 1
        while left < right:
            chars[left], chars[right] = chars[right], chars[left]
            left, right = left + 1, right - 1
        start += 2 * k
    return "".join(chars)`,
      steps: [
        {
          title: "Copy into a mutable list",
          body:
            "Python strings are immutable, so no character can be swapped inside `s` directly. `chars = list(s)` turns it into seven individual, mutable slots.\n\n`n = 7` is read once and reused for both the clamp and the stop test.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "g"],
              caption: 'mutable copy of "abcdefg"',
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "n", value: "7" },
              ],
            },
          ],
        },
        {
          title: "start = 0 · clamp the block end",
          body:
            "Every block starts at `start`, but only its first `k` characters are mirrored. The right end of that mirrored part is `min(start + k, n) - 1` - the clamp keeps the last short block inside the string.\n\nAt `start = 0`: `min(0 + 2, 7) = 2`, so `right = 2 - 1 = 1`. The block is `a b c d`, but only `a b` is in the reversed range.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "g"],
              states: { 0: "active", 1: "compare", 2: "muted", 3: "muted" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
              caption: "window = the current 2k block",
            },
            {
              kind: "calc",
              label: "right = min(start + k, n) − 1",
              left: "min(0 + 2, 7)",
              op: "−",
              right: "1",
              result: "1",
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "0" },
                { name: "left", value: "0" },
                { name: "right", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "left 0 < right 1 → swap",
          body:
            "The inner test compares the pointers: `0 < 1` is true, they have not crossed.\n\nSo exchange the characters they sit on - 'a' and 'b' - and nothing else in the block moves yet.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "g"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "swap", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "1" },
                { name: "left < right", value: "true", state: "active" },
              ],
            },
          ],
        },
        {
          title: "After the swap: b a",
          body:
            "The two slots traded values: index 0 now holds 'b' and index 1 holds 'a'.\n\nThen `left, right = left + 1, right - 1` makes them 1 and 0. They crossed, so the inner loop ends - the block needs no more swaps.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["b", "a", "c", "d", "e", "f", "g"],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 0, tone: "mint" },
              ],
              caption: "pointers crossed",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "0" },
                { name: "left < right", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "start += 2k → 4",
          body:
            "The whole 2k block is consumed: `k` characters reversed plus `k` left untouched. `start += 2 * k` jumps from 0 to 4.\n\nIndices 2 and 3 ('c' and 'd') are simply skipped - that stride is the entire rule of the problem.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["b", "a", "c", "d", "e", "f", "g"],
              states: { 0: "found", 1: "found", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "start", index: 4 }],
            },
            {
              kind: "calc",
              label: "start += 2 · k",
              left: "0",
              op: "+",
              right: "4",
              result: "4",
            },
          ],
        },
        {
          title: "start = 4 · clamp again",
          body:
            "`4 < 7`, so a second block begins. This time `min(4 + 2, 7) = 6`, giving `right = 5`.\n\nOnly 'e' and 'f' are mirrored; the leftover 'g' at index 6 falls outside the reversed range.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["b", "a", "c", "d", "e", "f", "g"],
              states: { 4: "active", 5: "compare", 6: "muted" },
              pointers: [
                { name: "left", index: 4 },
                { name: "right", index: 5, tone: "mint" },
              ],
              window: { from: 4, to: 6 },
            },
            {
              kind: "calc",
              label: "right = min(start + k, n) − 1",
              left: "min(4 + 2, 7)",
              op: "−",
              right: "1",
              result: "5",
            },
          ],
        },
        {
          title: "Swap e and f",
          body:
            "`left = 4 < right = 5` is true, so the characters at 4 and 5 exchange places.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["b", "a", "c", "d", "e", "f", "g"],
              states: { 4: "active", 5: "compare" },
              pointers: [
                { name: "left", index: 4 },
                { name: "right", index: 5, tone: "mint" },
              ],
              connectors: [{ from: 4, to: 5, label: "swap", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "4" },
                { name: "right", value: "5" },
                { name: "left < right", value: "true", state: "active" },
              ],
            },
          ],
        },
        {
          title: "After the swap: f e",
          body:
            "The list now reads `b a c d f e g`, and the pointer update gives `left = 5`, `right = 4` - crossed again.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["b", "a", "c", "d", "f", "e", "g"],
              states: { 4: "found", 5: "found" },
              pointers: [
                { name: "left", index: 5 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "5" },
                { name: "right", value: "4" },
                { name: "left < right", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "start = 8 ≥ 7 → return",
          body:
            "`start += 2 * k` makes 8, and `8 < 7` is false, so the outer loop stops.\n\nJoining the characters returns \"bacdfeg\".",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "chars (final)",
              chars: true,
              values: ["b", "a", "c", "d", "f", "e", "g"],
              states: { 0: "found", 1: "found", 4: "found", 5: "found", 6: "visited" },
            },
            { kind: "answer", label: "return", value: "bacdfeg", sub: '"ba" + "cd" + "fe" + "g"' },
          ],
        },
      ],
    },
    {
      id: "slicing",
      name: "Slice and rebuild",
      tagline: "Cut each 2k block into slices, reverse the first one with [::-1], and join the pieces.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "parts = []",
        "for i in 0, 2k, 4k, ... while i < len(s):",
        "    parts.append(reverse of s[i:i+k])",
        "    parts.append(s[i+k:i+2k])",
        'return "".join(parts)',
      ],
      code: `def reverse_str(s, k):
    parts = []
    for i in range(0, len(s), 2 * k):
        parts.append(s[i:i + k][::-1])
        parts.append(s[i + k:i + 2 * k])
    return "".join(parts)`,
      steps: [
        {
          title: "i = 0 · first block",
          body:
            "`range(0, 7, 4)` yields 0 and then 4 - one start per 2k block. At `i = 0` the block is `s[0:4]`.\n\nNothing is reversed yet; the loop just picks where the block begins.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "g"],
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 3 },
              caption: "block s[0:4] = abcd",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "parts", value: "[]" },
              ],
            },
          ],
        },
        {
          title: 'Reverse the first k: "ab" → "ba"',
          body:
            "`s[0:2]` is 'ab'. The slice `[::-1]` walks it backwards into 'ba', which is appended to `parts`.\n\nThis is the only place where characters change order.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "g"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 1 },
              connectors: [{ from: 0, to: 1, label: "reverse", tone: "amber" }],
            },
            { kind: "array", label: "parts", values: ["ba"] },
          ],
        },
        {
          title: 'Keep the second half: "cd"',
          body:
            "The next `k` characters must stay in their original order, so `s[2:4]` = 'cd' is appended as-is.\n\n`parts` now holds the finished first block, split into reversed + untouched.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "g"],
              states: { 2: "visited", 3: "visited" },
              window: { from: 2, to: 3 },
            },
            { kind: "array", label: "parts", values: ["ba", "cd"] },
          ],
        },
        {
          title: "i = 4 · the last block is short",
          body:
            "`i` jumps to 4. Only three characters are left, so `s[4:8]` quietly stops at index 7 - Python slicing clamps instead of raising an error.\n\nThe block is the short tail 'efg'.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "g"],
              pointers: [{ name: "i", index: 4 }],
              window: { from: 4, to: 6 },
              caption: "s[4:8] = efg",
            },
            {
              kind: "vars",
              items: [
                { name: "len(s)", value: "7" },
                { name: "i + 2k", value: "8", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Reverse "ef" → "fe"',
          body:
            "`s[4:6]` = 'ef' becomes 'fe'. The same two lines also handle a block with fewer than `k` characters: the slice is simply shorter and `[::-1]` reverses whatever it received.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "g"],
              states: { 4: "active", 5: "compare" },
              window: { from: 4, to: 5 },
              connectors: [{ from: 4, to: 5, label: "reverse", tone: "amber" }],
            },
            { kind: "array", label: "parts", values: ["ba", "cd", "fe"] },
          ],
        },
        {
          title: 'Append the tail "g"',
          body:
            "`s[6:8]` = 'g' - the leftover is appended untouched, exactly like the second half of a full block.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "g"],
              states: { 6: "visited" },
              window: { from: 6, to: 6 },
            },
            { kind: "array", label: "parts", values: ["ba", "cd", "fe", "g"] },
          ],
        },
        {
          title: "i = 8 → join everything",
          body:
            "`i = 8` is past the end, so the loop stops. `\"\".join(parts)` glues the chunks back together: \"bacdfeg\".",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s (final)",
              chars: true,
              values: ["b", "a", "c", "d", "f", "e", "g"],
              states: { 0: "found", 1: "found", 4: "found", 5: "found", 6: "visited" },
            },
            { kind: "answer", label: "return", value: "bacdfeg", sub: "ba + cd + fe + g" },
          ],
        },
      ],
    },
    {
      id: "in-place-reversed",
      name: "In-place slice reversal",
      tagline: "The reference solution: replace each k-slice of the list with its own reverse.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "chars = list(s)",
        "for i in 0, 2k, 4k, ... while i < n:",
        "    block = chars[i:i+k]",
        "    chars[i:i+k] = reversed(block)",
        'return "".join(chars)',
      ],
      code: `def reverse_str(s, k):
    chars = list(s)
    for i in range(0, len(chars), 2 * k):
        chars[i:i + k] = reversed(chars[i:i + k])
    return "".join(chars)`,
      steps: [
        {
          title: "Copy into a list",
          body:
            "The reference solution also works on a list copy, because slice assignment needs a mutable sequence.\n\n`k = 2`, so the `for` range will step by 4: i = 0, 4 (and 8, which is already out of range).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "g"],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "step", value: "2 · k = 4" },
              ],
            },
          ],
        },
        {
          title: "i = 0 · read chars[0:2]",
          body:
            "The slice to reverse is `chars[i:i + k]`, so its end is `i + k`.\n\nAt `i = 0`: `0 + 2 = 2` - the first two characters 'a' and 'b' are read as a block.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "g"],
              states: { 0: "active", 1: "compare" },
              window: { from: 0, to: 1 },
              caption: "chars[0:2] = ab",
            },
            {
              kind: "calc",
              label: "slice end = i + k",
              left: "0",
              op: "+",
              right: "2",
              result: "2",
            },
          ],
        },
        {
          title: 'reversed("ab") = "ba" · write back',
          body:
            "`reversed(...)` yields 'b', 'a', and slice assignment replaces `chars[0:2]` with them.\n\nBoth sides have the same length, so no character shifts - the list stays 7 long.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["b", "a", "c", "d", "e", "f", "g"],
              states: { 0: "found", 1: "found" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "written", value: "b a", state: "new" },
                { name: "len(chars)", value: "7" },
              ],
            },
          ],
        },
        {
          title: "i advances by 2k → 4",
          body:
            "The `for` range steps by `2 * k = 4`, so `i` jumps straight to 4.\n\nIndices 2 and 3 are never touched - 'c' and 'd' keep their order by construction.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["b", "a", "c", "d", "e", "f", "g"],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "calc",
              label: "i += 2 · k",
              left: "0",
              op: "+",
              right: "4",
              result: "4",
            },
          ],
        },
        {
          title: "i = 4 · read chars[4:6]",
          body:
            "Now `4 + 2 = 6`, so `chars[4:6]` = 'ef'. The slice end is still inside the string because `6 ≤ 7`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["b", "a", "c", "d", "e", "f", "g"],
              states: { 4: "active", 5: "compare" },
              window: { from: 4, to: 5 },
              caption: "chars[4:6] = ef",
            },
            {
              kind: "calc",
              label: "slice end = i + k",
              left: "4",
              op: "+",
              right: "2",
              result: "6",
            },
          ],
        },
        {
          title: 'reversed("ef") = "fe" · write back',
          body:
            "Reversed and written in place: 'f' then 'e'. The list reads `b a c d f e g`.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["b", "a", "c", "d", "f", "e", "g"],
              states: { 4: "found", 5: "found" },
              window: { from: 4, to: 5 },
            },
            {
              kind: "vars",
              items: [
                { name: "written", value: "f e", state: "new" },
                { name: "len(chars)", value: "7" },
              ],
            },
          ],
        },
        {
          title: "i = 8 ≥ 7 → return join",
          body:
            "The next `i` is 8, which is not less than 7, so the loop ends.\n\n`\"\".join(chars)` returns \"bacdfeg\". Every character is touched a constant number of times - O(n) - and the only extra memory is the list copy.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "chars (final)",
              chars: true,
              values: ["b", "a", "c", "d", "f", "e", "g"],
              states: { 0: "found", 1: "found", 4: "found", 5: "found", 6: "visited" },
            },
            { kind: "answer", label: "return", value: "bacdfeg", sub: "O(n) time · O(n) space for the list" },
          ],
        },
      ],
    },
  ],
};
