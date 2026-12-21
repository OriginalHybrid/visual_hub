import type { Lesson } from "../../lib/types";

export const reverseString: Lesson = {
  question: 344,
  statement:
    "Write a function that reverses a string. The string is given as an array of characters `s`, and you must reverse it **in place** with O(1) extra memory - mutate `s` instead of returning a new array.",
  example: {
    input: 's = ["h","e","l","l","o"]',
    output: '["o","l","l","e","h"]',
    explanation:
      "The outer pair 'h' and 'o' trades places, then 'e' and 'l', and the middle 'l' stays where it is.",
  },
  tags: ["Two Pointers", "String", "Recursion"],
  approaches: [
    {
      id: "slice-copy",
      name: "Slice copy",
      tagline: "Build the reversed list with s[::-1], then copy it back cell by cell.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "reversed_s = s[::-1]",
        "for i in range(len(s)):",
        "    s[i] = reversed_s[i]",
      ],
      code: `def reverse_string(s):
    reversed_s = s[::-1]
    for i in range(len(s)):
        s[i] = reversed_s[i]`,
      steps: [
        {
          title: "Slice from the end",
          body:
            "`s[::-1]` walks `s` backwards - indexes 4, 3, 2, 1, 0 - and writes those characters into a **new** list. Nothing in `s` changes yet.\n\nFor `[\"h\",\"e\",\"l\",\"l\",\"o\"]` that gives `[\"o\",\"l\",\"l\",\"e\",\"h\"]`. The small numbers under the new cells show which index each character was read from.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              caption: "the original - untouched so far",
            },
            {
              kind: "array",
              label: "reversed_s",
              chars: true,
              values: ["o", "l", "l", "e", "h"],
              indexLabels: [4, 3, 2, 1, 0],
              caption: "index 4 was read first",
            },
          ],
        },
        {
          title: "i = 0: copy 'o'",
          body:
            "The loop copies one cell at a time: `s[0] = reversed_s[0]` writes `'o'` where `'h'` was.\n\nAfter the write `s` is `[\"o\",\"e\",\"l\",\"l\",\"o\"]` - only the first cell changed.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["o", "e", "l", "l", "o"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "reversed_s",
              chars: true,
              values: ["o", "l", "l", "e", "h"],
              states: { 0: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "reversed_s[0]", value: "'o'", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 1 and 2: fill the inside",
          body:
            "`i = 1` copies `'l'` over `'e'`. Then `i = 2` copies the middle `'l'` onto itself - writing the same character back is harmless.\n\n`s` is now `[\"o\",\"l\",\"l\",\"l\",\"o\"]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["o", "l", "l", "l", "o"],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "reversed_s",
              chars: true,
              values: ["o", "l", "l", "e", "h"],
              states: { 1: "visited", 2: "visited" },
            },
          ],
        },
        {
          title: "i = 3: copy 'e'",
          body:
            "`reversed_s[3] = 'e'` overwrites the second `'l'`: `s = [\"o\",\"l\",\"l\",\"e\",\"o\"]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["o", "l", "l", "e", "o"],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "reversed_s",
              chars: true,
              values: ["o", "l", "l", "e", "h"],
              states: { 3: "compare" },
            },
          ],
        },
        {
          title: "i = 4: done",
          body:
            "The last copy puts `'h'` at `s[4]`, the loop ends, and `s` is fully reversed.\n\nCorrect - but it cost a whole second list of n characters. The next approaches avoid that extra memory.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["o", "l", "l", "e", "h"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "in-place result",
              value: '["o","l","l","e","h"]',
              sub: "O(n) time · O(n) extra space",
            },
          ],
        },
      ],
    },
    {
      id: "recursion",
      name: "Recursion",
      tagline: "Swap the outer pair, then let a smaller call handle the inside.",
      time: "O(n)",
      space: "O(n) call stack",
      pseudocode: [
        "helper(i, j):",
        "    if i >= j:",
        "        return",
        "    s[i], s[j] = s[j], s[i]",
        "    helper(i + 1, j - 1)",
        "helper(0, len(s) - 1)",
      ],
      code: `def reverse_string(s):
    def helper(i, j):
        if i >= j:
            return
        s[i], s[j] = s[j], s[i]
        helper(i + 1, j - 1)
    helper(0, len(s) - 1)`,
      steps: [
        {
          title: "Call helper(0, 4)",
          body:
            "`helper(i, j)` is responsible for reversing the slice `s[i..j]`. The first call gets the whole array: `i = 0`, `j = 4`.\n\nBefore touching anything it checks the base case - if the two indexes meet or cross, there is nothing left to do.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 0: "active", 4: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "0", op: ">=", right: "4", result: "False" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "helper", args: "i=0, j=4", state: "active" }],
            },
          ],
        },
        {
          title: "Swap 'h' and 'o'",
          body:
            "`0 >= 4` is False, so the pair is swapped: `s[0], s[4] = s[4], s[0]` → `[\"o\",\"e\",\"l\",\"l\",\"h\"]`.\n\nOnly after the swap does the function recurse.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["o", "e", "l", "l", "h"],
              states: { 0: "found", 4: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 4, label: "h ↔ o", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "s[i]", value: "'h'" },
                { name: "s[j]", value: "'o'" },
                { name: "after swap", value: "o … h", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "helper", args: "i=0, j=4", state: "active" }],
            },
          ],
        },
        {
          title: "Recurse: helper(1, 3)",
          body:
            "`helper(i + 1, j - 1)` = `helper(1, 3)` shrinks the range by one on each side. The new frame sits on top; the outer frame waits for it to finish.\n\nThe outer pair `'o' … 'h'` is already final.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["o", "e", "l", "l", "h"],
              states: { 0: "out", 1: "active", 3: "active", 4: "out" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper", args: "i=1, j=3", state: "active" },
                { name: "helper", args: "i=0, j=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Check: 1 >= 3 → False",
          body:
            "The new frame runs the same base check: `1 >= 3` is False, so there is still a pair to swap.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["o", "e", "l", "l", "h"],
              states: { 0: "out", 1: "active", 3: "active", 4: "out" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: ">=", right: "3", result: "False" },
          ],
        },
        {
          title: "Swap 'e' and 'l'",
          body:
            "`s[1], s[3] = s[3], s[1]` → `[\"o\",\"l\",\"l\",\"e\",\"h\"]`. The inside is now reversed too.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["o", "l", "l", "e", "h"],
              states: { 1: "found", 3: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 3, label: "e ↔ l", tone: "amber" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper", args: "i=1, j=3", state: "active" },
                { name: "helper", args: "i=0, j=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Recurse: helper(2, 2)",
          body:
            "Again `helper(i + 1, j - 1)` - now `helper(2, 2)`. The range is a single cell, so the base case is about to fire.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["o", "l", "l", "e", "h"],
              states: { 2: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper", args: "i=2, j=2", state: "active" },
                { name: "helper", args: "i=1, j=3", state: "waiting" },
                { name: "helper", args: "i=0, j=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case: 2 >= 2 → True",
          body:
            "`2 >= 2` is True: `i` and `j` met on the middle cell. There is nothing to swap, so this call returns immediately.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "2", op: ">=", right: "2", result: "True" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper", args: "i=2, j=2", state: "returning" },
                { name: "helper", args: "i=1, j=3", state: "waiting" },
                { name: "helper", args: "i=0, j=4", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Return unwinds all frames",
          body:
            "Each waiting call has nothing left to do after its recursive call, so all three frames finish. `s` stays `[\"o\",\"l\",\"l\",\"e\",\"h\"]`.\n\nSame O(n) work as the loop, but each call adds a stack frame - O(n) extra space.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["o", "l", "l", "e", "h"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "helper", args: "i=2, j=2", state: "done" },
                { name: "helper", args: "i=1, j=3", state: "done" },
                { name: "helper", args: "i=0, j=4", state: "done" },
              ],
            },
            {
              kind: "answer",
              label: "in-place result",
              value: '["o","l","l","e","h"]',
              sub: "O(n) time · O(n) call stack",
            },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers (in place)",
      tagline: "One pointer from each end: swap, then step inward until they meet.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "i, j = 0, len(s) - 1",
        "while i < j:",
        "    s[i], s[j] = s[j], s[i]",
        "    i, j = i + 1, j - 1",
      ],
      code: `def reverse_string(s):
    i, j = 0, len(s) - 1
    while i < j:
        s[i], s[j] = s[j], s[i]
        i, j = i + 1, j - 1`,
      steps: [
        {
          title: "Pointers at both ends",
          body:
            "The optimal version pairs the first cell with the last, the second with the second-to-last, and so on.\n\n`i` starts at 0 and `j` at `len(s) - 1 = 4`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 0: "active", 4: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "4" },
              ],
            },
          ],
        },
        {
          title: "0 < 4 → enter the loop",
          body:
            "The loop keeps running while the pointers have not met: `0 < 4` is True.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "0", op: "<", right: "4", result: "True" },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 0: "active", 4: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Swap 'h' and 'o'",
          body:
            "Read the pair first: `s[i] = 'h'` and `s[j] = 'o'`. The swap `s[i], s[j] = s[j], s[i]` puts `'o'` at the front and `'h'` at the back: `[\"o\",\"e\",\"l\",\"l\",\"h\"]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["o", "e", "l", "l", "h"],
              states: { 0: "found", 4: "found" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 4, label: "h ↔ o", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "s[i]", value: "'h'" },
                { name: "s[j]", value: "'o'" },
              ],
            },
          ],
        },
        {
          title: "Step inward: i = 1, j = 3",
          body:
            "Both pointers move one cell toward the middle: `i = 0 + 1 = 1`, `j = 4 - 1 = 3`.\n\nThe swapped pair is finished forever - it is never touched again.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["o", "e", "l", "l", "h"],
              states: { 0: "out", 4: "out" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0 → 1", state: "active" },
                { name: "j", value: "4 → 3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "1 < 3 → True again",
          body: "The pointers have not crossed, so there is one more pair.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "1", op: "<", right: "3", result: "True" },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["o", "e", "l", "l", "h"],
              states: { 1: "active", 3: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Swap 'e' and 'l'",
          body:
            "`s[1] = 'e'` and `s[3] = 'l'` trade places: `[\"o\",\"l\",\"l\",\"e\",\"h\"]`.\n\nNow every character is in its final position.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["o", "l", "l", "e", "h"],
              states: { 1: "found", 3: "found" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 3, label: "e ↔ l", tone: "amber" }],
            },
          ],
        },
        {
          title: "Step inward: i = 2, j = 2",
          body:
            "`i` becomes 2 and `j` becomes 2 - the pointers land on the same middle cell.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["o", "l", "l", "e", "h"],
              states: { 0: "out", 1: "out", 3: "out", 4: "out", 2: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "2 < 2 → False → stop",
          body:
            "The condition is now False, so the loop ends. Every pair was swapped exactly once: n/2 swaps, O(n) time.\n\nOnly two integer indexes were ever stored - O(1) extra space.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "2", op: "<", right: "2", result: "False" },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["o", "l", "l", "e", "h"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "in-place result",
              value: '["o","l","l","e","h"]',
              sub: "O(n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
