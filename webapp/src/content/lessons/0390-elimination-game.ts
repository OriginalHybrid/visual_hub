import type { Lesson } from "../../lib/types";

export const eliminationGame: Lesson = {
  question: 390,
  statement:
    "You have a list of all integers from `1` to `n`. Repeatedly remove every other number - first from left to right, then from right to left, alternating - until only one number remains. Return that last remaining number.",
  example: {
    input: "n = 9",
    output: "6",
    explanation: "[1..9] keeps [2, 4, 6, 8] from the left, then [2, 6] from the right, then [6] from the left.",
  },
  tags: ["Math", "Recursion", "Simulation"],
  approaches: [
    {
      id: "simulate",
      name: "Simulate the rounds",
      tagline: "Keep the actual list and slice it every round - exactly what the statement describes.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "arr = list(range(1, n + 1))",
        "left = True",
        "while len(arr) > 1:",
        "    if left:",
        "        arr = arr[1::2]",
        "    else:",
        "        arr = arr[::-1][1::2][::-1]",
        "    left = not left",
        "return arr[0]",
      ],
      code: `def last_remaining(n):
    arr = list(range(1, n + 1))
    left = True
    while len(arr) > 1:
        if left:
            arr = arr[1::2]
        else:
            arr = arr[::-1][1::2][::-1]
        left = not left
    return arr[0]`,
      steps: [
        {
          title: "Start: [1..9], left = True",
          body:
            "The game keeps a list `arr` and a flag `left`. `left = True` means the next pass removes from the left, and the flag flips after every pass.\n\nBuild the list with `list(range(1, n + 1))` - here 1 through 9.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "True" },
                { name: "len(arr)", value: "9" },
              ],
            },
          ],
        },
        {
          title: "Left → right: keep every second cell",
          body:
            "From the left the first number is removed, then every other one: indices 0, 2, 4, 6, 8 go, so 1, 3, 5, 7, 9 are dropped. The slice `arr[1::2]` does exactly this - start at index 1, take every second cell.\n\nWhat survives is [2, 4, 6, 8] - four of the nine numbers.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "out", 1: "visited", 2: "out", 3: "visited", 4: "out", 5: "visited", 6: "out", 7: "visited", 8: "out" },
              caption: "kept = indices 1, 3, 5, 7 → [2, 4, 6, 8]",
            },
            { kind: "vars", items: [{ name: "kept", value: "4 of 9" }] },
          ],
        },
        {
          title: "arr = [2, 4, 6, 8] · flip direction",
          body:
            "The slice returns the survivors, and `left = not left` turns the flag to False: the next pass removes from the right.\n\nThe list is half as long, but the rules do not change.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "arr", values: [2, 4, 6, 8] },
            {
              kind: "vars",
              items: [
                { name: "left", value: "False", state: "active" },
                { name: "len(arr)", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Right → left: drop 8, then 4",
          body:
            "From the right the rightmost number goes first: 8 is removed, 6 survives, 4 is removed, 2 survives.\n\nThere is no special reverse loop in the code - it reverses the list, keeps `[1::2]`, and reverses back: `[8, 6, 4, 2]` → `[6, 2]` → `[2, 6]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 4, 6, 8],
              states: { 0: "visited", 1: "out", 2: "visited", 3: "out" },
              caption: "from the right: 8 out, 6 kept, 4 out, 2 kept",
            },
            {
              kind: "vars",
              items: [
                { name: "arr[::-1]", value: "[8, 6, 4, 2]" },
                { name: "[1::2]", value: "[6, 2]" },
                { name: "[::-1]", value: "[2, 6]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "arr = [2, 6] · flip to left again",
          body:
            "The survivors are [2, 6] and `left = not left` sets the flag back to True.\n\nOnly two numbers remain, so one more pass decides the winner.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "arr", values: [2, 6] },
            {
              kind: "vars",
              items: [
                { name: "left", value: "True", state: "active" },
                { name: "len(arr)", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Left → right: drop 2 → [6]",
          body:
            "`arr[1::2]` on [2, 6] keeps only index 1: [6].\n\nNow `len(arr) == 1`, so the `while` condition fails and the loop stops.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 6],
              states: { 0: "out", 1: "found" },
              caption: "kept = index 1",
            },
            { kind: "vars", items: [{ name: "len(arr)", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Return 6",
          body: "`arr[0]` is 6 - the last number standing after three passes.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "arr", values: [6], states: { 0: "found" } },
            { kind: "answer", label: "return", value: "6", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "mirror-recursion",
      name: "Mirror recursion",
      tagline: "One pass leaves 2·[1..m] and the next pass is mirrored - which gives a one-line recurrence.",
      time: "O(log n)",
      space: "O(log n) call stack",
      pseudocode: [
        "f(n):",
        "    if n == 1: return 1",
        "    m = n // 2",
        "    return 2 * (m + 1 - f(m))",
      ],
      code: `def last_remaining(n):
    if n == 1:
        return 1
    m = n // 2
    return 2 * (m + 1 - last_remaining(m))`,
      steps: [
        {
          title: "f(9): one pass leaves the evens",
          body:
            "A left → right pass removes 1, 3, 5, 7, 9, leaving [2, 4, 6, 8] = `2 · [1, 2, 3, 4]`. So the rest of the game runs on `m = n // 2 = 4` numbers, scaled by 2.\n\nThe one twist: the next pass starts from the right.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "1..9 after one pass",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "out", 1: "visited", 2: "out", 3: "visited", 4: "out", 5: "visited", 6: "out", 7: "visited", 8: "out" },
            },
            { kind: "calc", label: "m = n // 2", left: "9", op: "//", right: "2", result: "4" },
            { kind: "vars", items: [{ name: "m", value: "4" }] },
          ],
        },
        {
          title: "Mirror the right → left pass",
          body:
            "Reflecting position `x` to `m + 1 - x` turns a right → left pass on [1..m] into a left → right pass. If `f(m)` survives the normal game, the mirrored survivor is `m + 1 - f(m)`.\n\nScaling back by 2 gives the recurrence `f(n) = 2 · (m + 1 - f(m))`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "[2, 4, 6, 8] = 2 · [1..4]",
              values: [2, 4, 6, 8],
              connectors: [
                { from: 0, to: 3, label: "mirror", tone: "muted" },
                { from: 1, to: 2, label: "mirror", tone: "muted" },
              ],
              caption: "x ↔ m + 1 − x with m = 4",
            },
            { kind: "vars", items: [{ name: "f(9)", value: "2 · (5 − f(4))" }] },
          ],
        },
        {
          title: "f(4): m = 4 // 2 = 2",
          body:
            "The recurrence calls itself on m: `f(9) = 2 · (5 − f(4))` pauses while f(4) starts. `m = 4 // 2 = 2`, so `f(4) = 2 · (3 − f(2))`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "f", args: "n=4", state: "active" },
                { name: "f", args: "n=9", state: "waiting" },
              ],
            },
            { kind: "calc", left: "4", op: "//", right: "2", result: "2" },
          ],
        },
        {
          title: "f(2): m = 2 // 2 = 1",
          body:
            "One level deeper: `m = 1`, so `f(2) = 2 · (2 − f(1))`. The stack is now three calls deep and no value has been computed yet.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "f", args: "n=2", state: "active" },
                { name: "f", args: "n=4", state: "waiting" },
                { name: "f", args: "n=9", state: "waiting" },
              ],
            },
            { kind: "calc", left: "2", op: "//", right: "2", result: "1" },
          ],
        },
        {
          title: "Base case: f(1) = 1",
          body:
            "`n == 1` is the stop condition: with a single number there is nothing to eliminate, so return 1 immediately.\n\nThis is the first actual value - it now flows back up the stack.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "f", args: "n=1 → 1", state: "returning" },
                { name: "f", args: "n=2", state: "waiting" },
                { name: "f", args: "n=4", state: "waiting" },
                { name: "f", args: "n=9", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "f(2) = 2 · (2 − 1) = 2",
          body:
            "f(2) receives f(1) = 1: `1 + 1 - 1 = 1`, then `2 · 1 = 2`.\n\nCheck against the simulation: [1, 2] → remove 1 → [2].",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "f", args: "n=2 → 2", state: "returning" },
                { name: "f", args: "n=4", state: "waiting" },
                { name: "f", args: "n=9", state: "waiting" },
              ],
            },
            { kind: "calc", left: "1 + 1", op: "−", right: "1", result: "1" },
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
          ],
        },
        {
          title: "f(4) = 2 · (3 − 2) = 2",
          body:
            "One frame up: `2 + 1 - 2 = 1`, then `2 · 1 = 2`.\n\nCheck: [1, 2, 3, 4] → [2, 4] → [2].",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "f", args: "n=4 → 2", state: "returning" },
                { name: "f", args: "n=9", state: "waiting" },
              ],
            },
            { kind: "calc", left: "2 + 1", op: "−", right: "2", result: "1" },
            { kind: "calc", left: "2", op: "×", right: "1", result: "2" },
          ],
        },
        {
          title: "f(9) = 2 · (5 − 2) = 6",
          body:
            "The outermost frame finishes: `4 + 1 - 2 = 3`, then `2 · 3 = 6`.\n\nEach call shrinks n by half, so there are only O(log n) frames - but they all stay on the stack.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "f", args: "n=9 → 6", state: "returning" }],
            },
            { kind: "calc", left: "4 + 1", op: "−", right: "2", result: "3" },
            { kind: "calc", left: "2", op: "×", right: "3", result: "6", verdict: "match", verdictText: "final result" },
            { kind: "answer", label: "return", value: "6", sub: "O(log n) time · O(log n) stack" },
          ],
        },
      ],
    },
    {
      id: "head-step",
      name: "Head + step",
      tagline: "The survivors are always an arithmetic sequence - track its first number, its gap and its length.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "head, step, size = 1, 1, n",
        "left = True",
        "while size > 1:",
        "    if left or size % 2 == 1:",
        "        head += step",
        "    size, step, left = size // 2, step * 2, not left",
        "return head",
      ],
      code: `def last_remaining(n):
    head, step, size = 1, 1, n
    left = True
    while size > 1:
        if left or size % 2 == 1:
            head += step
        size, step, left = size // 2, step * 2, not left
    return head`,
      steps: [
        {
          title: "Track only the head of the survivors",
          body:
            "After every pass the remaining numbers are equally spaced: `head, head + step, head + 2·step, ...` with `size` numbers left. Instead of keeping the whole list, remember just these three values.\n\nAt the start `head = 1, step = 1, size = n = 9` - the full list.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "survivors = 1, 2, 3, ...",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              pointers: [{ name: "head", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "head", value: "1" },
                { name: "step", value: "1" },
                { name: "size", value: "9" },
                { name: "left", value: "True" },
              ],
            },
          ],
        },
        {
          title: "Left → right: head 1 → 2",
          body:
            "From the left the first number is always removed, so the head must move to the next survivor: `head = 1 + 1 = 2`.\n\nThe old head 1 is gone - everything that remains starts at 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "out", 1: "visited", 2: "out", 3: "visited", 4: "out", 5: "visited", 6: "out", 7: "visited", 8: "out" },
              pointers: [{ name: "head", index: 1 }],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Halve size, double step, flip",
          body:
            "The list halved: `size = 9 // 2 = 4`. The gap between survivors doubled: `step = 1 · 2 = 2`. And the direction flips: `left = False`.\n\nThe survivors 2, 4, 6, 8 are exactly `head = 2, step = 2, size = 4`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "survivors",
              values: [2, 4, 6, 8],
              pointers: [{ name: "head", index: 0 }],
            },
            { kind: "calc", label: "size", left: "9", op: "//", right: "2", result: "4" },
            { kind: "calc", label: "step", left: "1", op: "×", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "head", value: "2" },
                { name: "step", value: "2" },
                { name: "size", value: "4" },
                { name: "left", value: "False", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Right → left: size 4 is even → head stays",
          body:
            "From the right the last number (8) is removed. With an even count the alternation ends on a kept number at the left end, so 2 survives: `size % 2 = 4 % 2 = 0`, and `left` is False - the condition is false, so `head` is not touched.\n\nAfter the pass only 2 and 6 remain.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "When size is odd",
            text: "Right → left on [2, 4, 6]: 6 goes, 4 stays, 2 goes - even the head disappears. That is why the condition also checks size % 2 == 1.",
          },
          visual: [
            {
              kind: "array",
              label: "survivors before the pass",
              values: [2, 4, 6, 8],
              states: { 0: "visited", 1: "out", 2: "visited", 3: "out" },
              pointers: [{ name: "head", index: 0 }],
            },
            { kind: "calc", left: "4", op: "%", right: "2", result: "0", verdictText: "even → first number survives" },
          ],
        },
        {
          title: "Halve, double, flip again",
          body:
            "`size = 4 // 2 = 2`, `step = 2 · 2 = 4`, `left = True`. The remaining numbers 2 and 6 are exactly `head = 2, step = 4, size = 2`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "survivors", values: [2, 6], pointers: [{ name: "head", index: 0 }] },
            { kind: "calc", label: "size", left: "4", op: "//", right: "2", result: "2" },
            { kind: "calc", label: "step", left: "2", op: "×", right: "2", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "head", value: "2" },
                { name: "step", value: "4" },
                { name: "size", value: "2" },
                { name: "left", value: "True", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Left → right: head 2 → 6",
          body:
            "The first number is removed again, so `head = 2 + 4 = 6`.\n\nThat leaves the single number 6.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "survivors",
              values: [2, 6],
              states: { 0: "out", 1: "found" },
              pointers: [{ name: "head", index: 1 }],
            },
            { kind: "calc", left: "2", op: "+", right: "4", result: "6" },
          ],
        },
        {
          title: "Halve: size = 1, loop ends",
          body:
            "`size = 2 // 2 = 1`, so the `while` condition is false on the next check. The descriptor is now `head = 6, step = 8, size = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "survivors", values: [6], states: { 0: "found" } },
            { kind: "calc", label: "size", left: "2", op: "//", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "head", value: "6", state: "found" },
                { name: "step", value: "8" },
                { name: "size", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return head = 6",
          body:
            "When only one number is left, `head` is that number: 6.\n\nEvery round halves `size`, so there are O(log n) rounds and only O(1) state - this is the optimal solution.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "O(log n) time · O(1) space" }],
        },
      ],
    },
  ],
};
