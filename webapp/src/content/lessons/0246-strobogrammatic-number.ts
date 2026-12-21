import type { Lesson } from "../../lib/types";

export const strobogrammaticNumber: Lesson = {
  question: 246,
  statement:
    "A strobogrammatic number looks the same after being rotated 180°. Given `num` as a string of digits, return `true` if it is strobogrammatic. Only five digits survive the rotation: 0→0, 1→1, 6→9, 8→8 and 9→6.",
  example: {
    input: 'num = "69"',
    output: "true",
    explanation:
      'Rotated 180°, the "6" becomes "9" and the "9" becomes "6" - read from the other end the digits spell "69" again.',
  },
  tags: ["Math", "String", "Two Pointers"],
  approaches: [
    {
      id: "rotate-and-compare",
      name: "Rotate the whole string",
      tagline: "Build the rotated copy of num, then compare it with the original.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "rotate = {0:0, 1:1, 6:9, 8:8, 9:6}",
        'rotated = ""',
        "for ch in reversed(num):",
        "    if ch not in rotate: return False",
        "    rotated += rotate[ch]",
        "return rotated == num",
      ],
      code: `def is_strobogrammatic(num):
    rotate = {"0": "0", "1": "1", "6": "9", "8": "8", "9": "6"}
    rotated = ""
    for ch in reversed(num):
        if ch not in rotate:
            return False
        rotated += rotate[ch]
    return rotated == num`,
      steps: [
        {
          title: "The rotation table",
          body:
            "A 180° rotation turns every digit upside down **and reverses the order**. Only five digits stay digits: 0, 1 and 8 map to themselves, while 6 and 9 swap. Anything else (2, 3, 4, 5, 7) cannot survive.\n\n`rotated` starts empty and will collect the rotated digits.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["6", "9"],
            },
            {
              kind: "hash",
              label: "rotate",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "6", value: "9" },
                { key: "8", value: "8" },
                { key: "9", value: "6" },
              ],
            },
            { kind: "vars", items: [{ name: "rotated", value: '""' }] },
          ],
        },
        {
          title: "Read '9' from the right → '6'",
          body:
            "`reversed(num)` gives the digits in rotation order, rightmost first. `ch = '9'` is in the table and `rotate['9'] = '6'`, so append it: `rotated = \"6\"`.",
          pseudoLine: 5,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Digits without a partner",
            text: "For num = \"962\" the first digit read is '2' - not in the table - so the function returns False on the spot.",
          },
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["6", "9"],
              states: { 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
            {
              kind: "hash",
              label: "rotate",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "6", value: "9" },
                { key: "8", value: "8" },
                { key: "9", value: "6", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "rotated", value: '"6"', state: "new" }] },
          ],
        },
        {
          title: "Read '6' → '9'",
          body:
            "Next `ch = '6'`; the table gives `rotate['6'] = '9'`. Appended after the first digit, `rotated` becomes `\"69\"`.\n\nReading right-to-left and appending already produces the string in its final orientation.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["6", "9"],
              states: { 0: "active", 1: "visited" },
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "hash",
              label: "rotate",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "6", value: "9", state: "found" },
                { key: "8", value: "8" },
                { key: "9", value: "6" },
              ],
            },
            { kind: "vars", items: [{ name: "rotated", value: '"69"', state: "new" }] },
          ],
        },
        {
          title: "Compare with the original",
          body:
            "The rotated copy is complete. `\"69\" == \"69\"` is True - the number looks the same after the rotation, so return True.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: '"69"',
              op: "==",
              right: '"69"',
              result: "True",
              verdict: "match",
              verdictText: "same after 180°",
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "recursive-peel",
      name: "Recursive pair check",
      tagline: "Check the outermost mirrored pair, then recurse on the slice between them.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "rotate = {0:0, 1:1, 6:9, 8:8, 9:6}",
        "if len(num) <= 1:",
        '    return num in ("", "0", "1", "8")',
        "if num[0] not in rotate or rotate[num[0]] != num[-1]:",
        "    return False",
        "return recurse(num[1:-1])",
      ],
      code: `def is_strobogrammatic(num):
    rotate = {"0": "0", "1": "1", "6": "9", "8": "8", "9": "6"}
    if len(num) <= 1:
        return num in ("", "0", "1", "8")
    if num[0] not in rotate or rotate[num[0]] != num[-1]:
        return False
    return is_strobogrammatic(num[1:-1])`,
      steps: [
        {
          title: "Outermost pair: '6' vs '9'",
          body:
            "The recursion peels one mirrored pair at a time and delegates the middle. For `\"69\"` the pair is `num[0] = '6'` and `num[-1] = '9'`. Compute the rotation of the left digit first: `rotate['6'] = '9'`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["6", "9"],
              states: { 0: "compare", 1: "compare" },
              pointers: [
                { name: "first", index: 0 },
                { name: "last", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "6 ↔ 9", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "rotate",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "6", value: "9", state: "found" },
                { key: "8", value: "8" },
                { key: "9", value: "6" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "is_strobo", args: '"69"', state: "active" }] },
          ],
        },
        {
          title: "They match → recurse inside",
          body:
            "`'9' == '9'`, so the outer pair is fine and the call shrinks to `num[1:-1] = \"\"`.\n\nThe outer frame pauses while the inner call checks what is left.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["6", "9"],
              states: { 0: "visited", 1: "visited" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "is_strobo", args: '""', state: "active" },
                { name: "is_strobo", args: '"69"', state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case: '' has nothing to mirror",
          body:
            "`len(\"\") <= 1`, and the empty string is in `(\"\", \"0\", \"1\", \"8\")`, so return True.\n\nA single leftover digit must be its own rotation: 0, 1 or 8. (`'6'` alone would fail - it rotates to `'9'`.)",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "is_strobo", args: '""', state: "returning" },
                { name: "is_strobo", args: '"69"', state: "waiting" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "len(num)", value: "0" },
                { name: 'num in ("", "0", "1", "8")', value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Unwind with True",
          body:
            "The inner call returned True and the outer pair already matched, so the outer call returns True too.\n\nEach level checks one pair, but `num[1:-1]` copies the substring - that is why slicing makes this O(n²).",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "is_strobo", args: '"69" → True', state: "done" }],
            },
            { kind: "answer", label: "return", value: "true", sub: "recursion depth n/2" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers",
      tagline: "Compare mirrored digits in place, looking up the rotation of the right one.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "rotate = {0:0, 1:1, 6:9, 8:8, 9:6}",
        "left, right = 0, len(num) - 1",
        "while left <= right:",
        "    if num[right] not in rotate:",
        "        return False",
        "    if rotate[num[right]] != num[left]:",
        "        return False",
        "    left += 1",
        "    right -= 1",
        "return True",
      ],
      code: `def is_strobogrammatic(num):
    rotate = {"0": "0", "1": "1", "6": "9", "8": "8", "9": "6"}
    left, right = 0, len(num) - 1
    while left <= right:
        if num[right] not in rotate:
            return False
        if rotate[num[right]] != num[left]:
            return False
        left += 1
        right -= 1
    return True`,
      steps: [
        {
          title: "Pointers at both ends",
          body:
            "The optimal version compares mirrored digits in place. `left = 0`, `right = len(num) - 1 = 1`, and the loop runs while `left <= right`.\n\nNo extra string is ever built - just two indexes and the table.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["6", "9"],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Look up the right digit: rotate['9'] = '6'",
          body:
            "Read the right digit first: `num[right] = '9'`. It is in the table, and its rotation is `'6'` - the digit the left side must equal.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "warn",
            title: "The other failure path",
            text: "For num = \"962\" this lookup fails immediately: '2' is not in the table, so the function returns False before comparing anything.",
          },
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["6", "9"],
              states: { 1: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "must mirror", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "rotate",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "6", value: "9" },
                { key: "8", value: "8" },
                { key: "9", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Compare: '6' == '6'",
          body:
            "`rotate[num[right]] = '6'` and `num[left] = '6'` - equal, so this pair mirrors correctly and both pointers move inward.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["6", "9"],
              states: { 0: "compare", 1: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "'6'",
              op: "==",
              right: "'6'",
              result: "True",
              verdict: "match",
              verdictText: "move inward",
            },
          ],
        },
        {
          title: "Inward: left = 1, right = 0 → stop",
          body:
            "After `left += 1` and `right -= 1` the pointers cross: `1 <= 0` is False, so the loop ends.\n\nFor an odd-length number the middle digit is compared with itself - only 0, 1 and 8 pass that check.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "num",
              chars: true,
              values: ["6", "9"],
              states: { 0: "visited", 1: "visited" },
            },
            { kind: "calc", left: "1", op: "<=", right: "0", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "Every mirrored pair matched, so the number is strobogrammatic - checked in O(n) time with O(1) extra space.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
