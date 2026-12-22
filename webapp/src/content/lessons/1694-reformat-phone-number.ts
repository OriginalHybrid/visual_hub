import type { Lesson } from "../../lib/types";

export const reformatPhoneNumber: Lesson = {
  question: 1694,
  statement:
    "You are given a phone number as a string `number` made of digits, spaces and dashes. Remove every space and dash, then regroup the digits into blocks of three - except that a final group of four digits becomes two groups of two, and a final group of two stays as it is. Return the reformatted number.",
  example: {
    input: 'number = "1-23-45 6"',
    output: '"123-456"',
    explanation:
      'The digits are 123456: two clean blocks of three. With seven digits, as in "123 4-567", the last four become two pairs: "123-45-67".',
  },
  tags: ["String"],
  approaches: [
    {
      id: "scan-and-rebuild",
      name: "Scan and rebuild",
      tagline: "Collect the digits, slice threes while more than four remain, then fix the tail.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "digits = keep only '0'-'9' from number",
        "blocks, i = [], 0",
        "while len(digits) - i > 4:        # a 4-digit tail needs care",
        "    blocks.append(digits[i:i+3])",
        "    i += 3",
        "tail = digits[i:]                # 2, 3 or 4 digits",
        "if len(tail) == 4:",
        "    blocks += [tail[:2], tail[2:]]",
        "else:",
        "    blocks.append(tail)",
        'return "-".join(blocks)',
      ],
      code: `def reformat_number(number):
    digits = "".join(ch for ch in number if ch.isdigit())
    blocks, i = [], 0
    while len(digits) - i > 4:
        blocks.append(digits[i:i + 3])
        i += 3
    tail = digits[i:]
    if len(tail) == 4:
        blocks += [tail[:2], tail[2:]]
    else:
        blocks.append(tail)
    return "-".join(blocks)`,
      steps: [
        {
          title: "Keep only the digits",
          body:
            '`number = "1-23-45 6"` mixes digits with spaces and dashes. Only the digits matter - the separators are pure formatting, so the first pass drops them.\n\nEvery character is visited once, left to right, and the digits are appended in order: `123456`.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "number",
              chars: true,
              values: ["1", "-", "2", "3", "-", "4", "5", " ", "6"],
              states: { 1: "out", 4: "out", 7: "out" },
              pointers: [{ name: "scan", index: 0 }],
              caption: "solid cells are kept - dashed ones are dropped",
            },
          ],
        },
        {
          title: "Start empty: i = 0",
          body:
            "`blocks` stores finished groups and `i` is the first digit that has not been grouped yet. Both start at the beginning: `blocks = []` and `i = 0`.\n\nThe six collected digits are clean now - no separators left.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6"],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "blocks", entries: [], emptyHint: "no groups yet" },
          ],
        },
        {
          title: "Six digits left: 6 − 0 = 6",
          body:
            "Before slicing anything, check the loop condition: `len(digits) - i = 6 - 0 = 6`.\n\n6 is greater than 4, so another block is taken. The loop only stops once 4 or fewer digits remain - a 4-digit tail must still be split into 2 + 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              label: "digits left",
              left: "6",
              op: "−",
              right: "0",
              result: "6",
              verdict: "too-big",
              verdictText: "6 > 4 → enter the loop",
            },
          ],
        },
        {
          title: "Slice digits[0:3] = 123",
          body:
            "Take three digits starting at `i` and append them to `blocks`. The window on the array shows exactly the slice that was taken.\n\nThe end of the string is untouched - those digits may still need the 2 + 2 treatment.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6"],
              states: { 0: "active", 1: "active", 2: "active" },
              window: { from: 0, to: 2 },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "blocks", entries: [{ key: "[0]", value: "123", state: "new" }] },
          ],
        },
        {
          title: "Advance: i = 0 + 3",
          body:
            "`i += 3` moves the start past the block just stored, onto index 3. The first three digits are done.\n\nRechecking the condition: `6 - 3 = 3` digits are left.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "3" },
                { name: "digits left", value: "6 − 3 = 3" },
              ],
            },
          ],
        },
        {
          title: "3 is not > 4 → stop",
          body:
            "The condition `len(digits) - i > 4` is now `3 > 4` → false, so the loop exits.\n\nThree digits remain - exactly one legal final block, no split needed.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              label: "digits left",
              left: "6",
              op: "−",
              right: "3",
              result: "3",
              verdict: "too-small",
              verdictText: "3 ≤ 4 → exit the loop",
            },
          ],
        },
        {
          title: "Tail = 456",
          body:
            "Everything from `i` onwards is the tail: `digits[3:] = 456`. It is the last chance to get the grouping right, so look at its length next.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "active", 5: "active" },
              window: { from: 3, to: 5 },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "tail", value: "456" },
                { name: "len(tail)", value: "3" },
              ],
            },
          ],
        },
        {
          title: "len(tail) == 4? No",
          body:
            "`3 == 4` is false, so the `else` branch will run. The tail is already a legal size (2 or 3) - nothing special to do.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "When the tail is 4",
            text: 'For `"123 4-567"` the digits are `1234567` and the tail is `4567`. Then the `if` branch stores `45` and `67`, giving `123-45-67`.',
          },
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6"],
              states: { 3: "active", 4: "active", 5: "active" },
              window: { from: 3, to: 5 },
            },
            { kind: "calc", left: "len(tail)", op: "==", right: "4", result: "False" },
          ],
        },
        {
          title: "Append the tail",
          body:
            '`blocks.append("456")` - the final group joins the list. Every digit now sits inside exactly one block.',
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "blocks",
              entries: [
                { key: "[0]", value: "123" },
                { key: "[1]", value: "456", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Join with dashes",
          body:
            'Joining the blocks with `"-"` returns `123-456`. None of the original separators survived - only the ones we chose to insert.',
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "array", label: "blocks", values: ["123", "456"], caption: "join with '-'" },
            { kind: "answer", label: "return", value: '"123-456"', sub: "6 digits → 3 + 3" },
          ],
        },
      ],
    },
    {
      id: "regex",
      name: "Regex cleanup",
      tagline: "Strip non-digits with one substitution, guard the lone-digit case, then let findall regroup.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        'digits = re.sub(r"\\D", "", number)      # keep digits only',
        "if len(digits) % 3 == 1:               # would leave a lone digit",
        '    digits = digits[:-4] + " " + digits[-4:-2] + " " + digits[-2:]',
        'groups = re.findall(r"\\d{3}|\\d{2}|\\d", digits)',
        'return "-".join(groups)',
      ],
      code: `import re
def reformat_number(number):
    digits = re.sub(r"\\D", "", number)
    if len(digits) % 3 == 1:
        digits = digits[:-4] + " " + digits[-4:-2] + " " + digits[-2:]
    return "-".join(re.findall(r"\\d{3}|\\d{2}|\\d", digits))`,
      steps: [
        {
          title: "One line to strip separators",
          body:
            '`\\D` matches any character that is **not** a digit, and `re.sub` replaces every match with the empty string.\n\nAll that remains of `"1-23-45 6"` is `123456`.',
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "number",
              chars: true,
              values: ["1", "-", "2", "3", "-", "4", "5", " ", "6"],
              states: { 0: "found", 1: "out", 2: "found", 3: "found", 4: "out", 5: "found", 6: "found", 7: "out", 8: "found" },
              caption: "found = kept by the digit filter",
            },
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6"],
            },
          ],
        },
        {
          title: "6 % 3 = 0 → no rewrite",
          body:
            "A remainder of 1 would leave a final single digit, which is never legal. Compute it first: `6 % 3 = 0`, so the guard is skipped and `digits` stays `123456`.",
          pseudoLine: 2,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why remainder 1 is special",
            text: 'Seven digits would be `123 45 6`-style with a lone 6: instead the last four are rewritten as two pairs. `"123 4-567"` → `123 45 67`.',
          },
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6"],
            },
            { kind: "calc", label: "len % 3", left: "6", op: "%", right: "3", result: "0", verdictText: "0 ≠ 1 → skip the rewrite" },
          ],
        },
        {
          title: "First match: 123",
          body:
            '`findall` scans left to right and tries the alternatives in order: `\\d{3}` first, then `\\d{2}`, then `\\d`. At index 0 the first alternative wins with three digits.',
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6"],
              states: { 0: "active", 1: "active", 2: "active" },
              window: { from: 0, to: 2 },
            },
          ],
        },
        {
          title: "Second match: 456",
          body:
            "Scanning resumes right after the previous match, at index 3. Three more digits are available, so `\\d{3}` matches again.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "active", 5: "active" },
              window: { from: 3, to: 5 },
            },
          ],
        },
        {
          title: "No digits left",
          body:
            "The scan reaches the end of the string, so `findall` stops. It returns the list `['123', '456']`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
            { kind: "vars", items: [{ name: "groups", value: "['123', '456']" }] },
          ],
        },
        {
          title: "Join the groups",
          body:
            '`"-".join(groups)` glues the blocks with dashes and returns `123-456`.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "groups", values: ["123", "456"], caption: "join with '-'" },
            { kind: "answer", label: "return", value: '"123-456"', sub: "regex regrouped the digits" },
          ],
        },
      ],
    },
    {
      id: "peel-from-the-end",
      name: "Peel pairs from the end",
      tagline: "Read backwards: peel 2-digit pairs until the length is a multiple of 3, then take threes.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "digits = keep only '0'-'9' from number",
        "blocks = []",
        "while len(digits) % 3 != 0:        # a 4-tail is really 2 + 2",
        "    blocks.append(digits[-2:])",
        "    digits = digits[:-2]",
        "while digits:                     # the rest splits into threes",
        "    blocks.append(digits[-3:])",
        "    digits = digits[:-3]",
        'return "-".join(reversed(blocks))',
      ],
      code: `def reformat_number(number):
    digits = "".join(ch for ch in number if ch.isdigit())
    blocks = []
    while len(digits) % 3 != 0:
        blocks.append(digits[-2:])
        digits = digits[:-2]
    while digits:
        blocks.append(digits[-3:])
        digits = digits[:-3]
    return "-".join(reversed(blocks))`,
      steps: [
        {
          title: "Digits first",
          body:
            'Collect the digits of `"1-23-45 6"` in order: `123456`. Everything else is dropped.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6"],
            },
          ],
        },
        {
          title: "blocks starts empty",
          body:
            "`blocks` will collect groups from the **back** of the string, so it is filled in reverse order and reversed again at the end.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [{ kind: "hash", label: "blocks", entries: [], emptyHint: "no groups yet" }],
        },
        {
          title: "6 % 3 = 0 → skip pairs",
          body:
            "The first loop peels 2-digit pairs until the length is a multiple of 3. Compute: `6 % 3 = 0`, so nothing is peeled.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why peel pairs?",
            text: "A 4-digit tail is illegal, but 2 + 2 is fine. Peeling two digits at a time turns 4 into 2 + 2, 7 into 3 + 2 + 2, and 10 into 3 + 3 + 2 + 2.",
          },
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6"],
            },
            { kind: "calc", label: "len % 3", left: "6", op: "%", right: "3", result: "0" },
          ],
        },
        {
          title: "Take the last three: 456",
          body:
            "The second loop takes 3 digits from the end each time. First slice: `digits[-3:] = 456`, stored in `blocks`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "2", "3", "4", "5", "6"],
              states: { 3: "active", 4: "active", 5: "active" },
              window: { from: 3, to: 5 },
            },
            { kind: "hash", label: "blocks", entries: [{ key: "[0]", value: "456", state: "new" }] },
          ],
        },
        {
          title: "Take the last three: 123",
          body:
            "Three digits remain: `digits[-3:] = 123`. `blocks` now holds `['456', '123']` - note the reversed order.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "digits",
              chars: true,
              values: ["1", "2", "3"],
              states: { 0: "active", 1: "active", 2: "active" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "blocks",
              entries: [
                { key: "[0]", value: "456" },
                { key: "[1]", value: "123", state: "new" },
              ],
            },
          ],
        },
        {
          title: "digits is empty → stop",
          body:
            "After slicing away `123`, `digits` is `\"\"`, which is falsy, so the loop ends. Every digit has been grouped.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "digits", value: '"" (empty → falsy)' },
                { name: "blocks", value: "['456', '123']" },
              ],
            },
            {
              kind: "hash",
              label: "blocks",
              entries: [
                { key: "[0]", value: "456" },
                { key: "[1]", value: "123" },
              ],
            },
          ],
        },
        {
          title: "Reverse and join",
          body:
            '`reversed(blocks)` gives `123`, `456`, and joining yields `123-456`.',
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "reversed(blocks)", values: ["123", "456"] },
            { kind: "answer", label: "return", value: '"123-456"', sub: "peeled from the end, joined front to back" },
          ],
        },
      ],
    },
  ],
};
