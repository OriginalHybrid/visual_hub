import type { Lesson } from "../../lib/types";

export const licenseKeyFormatting: Lesson = {
  question: 482,
  statement:
    "You are given a license key `s` made of letters, digits and dashes, plus an integer `k`. Reformat it so every group has exactly `k` characters - except the first group, which may be shorter but must not be empty - separated by single dashes, with all letters uppercased. Return the reformatted key.",
  example: {
    input: 's = "5F3Z-2e-9-w", k = 4',
    output: '"5F3Z-2E9W"',
    explanation:
      'Removing the dashes and uppercasing gives "5F3Z2E9W" (8 characters). 8 is a multiple of 4, so both groups hold 4: "5F3Z" and "2E9W".',
  },
  tags: ["String"],
  approaches: [
    {
      id: "insert-into-string",
      name: "Insert dashes into the string",
      tagline: "Clean it once, then splice a dash into the string at every group boundary.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        'key = s.replace("-", "").upper()',
        "i = len(key) % k or k      # first group size",
        "while i < len(key):",
        '    key = key[:i] + "-" + key[i:]',
        "    i += k + 1",
        "return key",
      ],
      code: `def license_key_formatting(s, k):
    key = s.replace("-", "").upper()
    i = len(key) % k or k
    while i < len(key):
        key = key[:i] + "-" + key[i:]
        i += k + 1
    return key`,
      steps: [
        {
          title: "Strip the dashes, uppercase",
          body:
            "The dashes in `s` carry no information - they only separate groups, and we are about to rebuild those. `replace` removes them and `upper()` normalizes the letters.\n\nThe result `5F3Z2E9W` has 8 real characters.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["5", "F", "3", "Z", "-", "2", "e", "9", "-", "w"],
              states: { 4: "muted", 8: "muted", 6: "compare" },
              caption: "dashes dropped, e → E",
            },
            {
              kind: "vars",
              items: [
                { name: "key", value: "5F3Z2E9W", state: "new" },
                { name: "len(key)", value: "8" },
              ],
            },
          ],
        },
        {
          title: "First group: 8 mod 4 = 0 → k",
          body:
            "Groups are filled from the right, so the first group gets the leftovers: `len(key) % k = 8 % 4 = 0`.\n\nA remainder of 0 is falsy in Python, so `or k` turns it into 4 - the first group is a full group. With 8 characters we get exactly two groups of 4.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "first group", left: "8", op: "mod", right: "4", result: "0" },
            { kind: "vars", items: [{ name: "i", value: "0 or 4 = 4", state: "new" }] },
          ],
        },
        {
          title: "Insert a dash at index 4",
          body:
            "The first group occupies indices 0-3, so a dash belongs right after it: `key[:4] + \"-\" + key[4:]`.\n\nSlicing builds a brand-new string every time - that is the cost of this approach.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "key",
              chars: true,
              values: ["5", "F", "3", "Z", "-", "2", "E", "9", "W"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "active" },
              window: { from: 0, to: 3 },
              caption: 'key[:4] + "-" + key[4:]',
            },
            { kind: "vars", items: [{ name: "first group", value: "5F3Z" }] },
          ],
        },
        {
          title: "Jump past the new dash: i = 4 + 5 = 9",
          body:
            "After inserting one character, the next boundary moved right by `k + 1` (4 characters plus the dash): `i = 4 + 5 = 9`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "i = i + (k + 1)", left: "4", op: "+", right: "5", result: "9" },
          ],
        },
        {
          title: "9 < 9 is false → stop",
          body:
            "The while condition compares `i` with the current length: `9 < 9` is false, so no more dashes are needed.\n\nEvery iteration inserts one dash and re-copies the whole tail - that is where the quadratic cost comes from.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "9" },
                { name: "len(key)", value: "9" },
                { name: "9 < 9", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return the key",
          body: "The reformatted key is complete: two groups of 4, one dash between them.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "key",
              chars: true,
              values: ["5", "F", "3", "Z", "-", "2", "E", "9", "W"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 5: "found", 6: "found", 7: "found", 8: "found" },
            },
            { kind: "answer", label: "return", value: '"5F3Z-2E9W"' },
          ],
        },
      ],
    },
    {
      id: "clean-then-regroup",
      name: "Clean, then regroup",
      tagline: "Compute the first group size once, then cut the clean string into k-sized slices.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        'key = "".join(s.split("-")).upper()',
        "first = len(key) % k or k",
        "groups = [key[:first]]",
        "for i in range(first, len(key), k):",
        "    groups.append(key[i : i + k])",
        'return "-".join(groups)',
      ],
      code: `def license_key_formatting(s, k):
    key = "".join(s.split("-")).upper()
    first = len(key) % k or k
    groups = [key[:first]]
    for i in range(first, len(key), k):
        groups.append(key[i : i + k])
    return "-".join(groups)`,
      steps: [
        {
          title: "Split on dashes, join, uppercase",
          body:
            "`s.split(\"-\")` gives the raw groups `5F3Z`, `2e`, `9w`; joining and uppercasing produces one clean string.\n\nFrom here on we only slice - no repeated copying of the whole tail.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s.split(\"-\")",
              values: ["5F3Z", "2e", "9w"],
              states: { 1: "compare", 2: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "key", value: "5F3Z2E9W", state: "new" },
                { name: "len(key)", value: "8" },
              ],
            },
          ],
        },
        {
          title: "First group: 8 mod 4 = 0 → 4",
          body:
            "Compute the leftover before cutting anything: `8 % 4 = 0`, and `0 or k` picks `k`.\n\nIf the length were, say, 5 with `k = 2`, the first group would be just 1 character.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "first group", left: "8", op: "mod", right: "4", result: "0" },
            { kind: "vars", items: [{ name: "first", value: "0 or 4 = 4", state: "new" }] },
          ],
        },
        {
          title: "Start with groups = [\"5F3Z\"]",
          body:
            "The first slice is `key[:4]`: exactly the first group. It goes into the list alone.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "key",
              chars: true,
              values: ["5", "F", "3", "Z", "2", "E", "9", "W"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              window: { from: 0, to: 3 },
            },
            { kind: "array", label: "groups", values: ["5F3Z"] },
          ],
        },
        {
          title: "i = 4: append key[4:8] = \"2E9W\"",
          body:
            "`range(4, 8, 4)` yields 4, so one more slice is taken: `key[4:8]` covers the last four characters.\n\nNo boundary arithmetic is needed - the slice always has length `k` except possibly at the end of the string.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "key",
              chars: true,
              values: ["5", "F", "3", "Z", "2", "E", "9", "W"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found", 5: "found", 6: "found", 7: "found" },
              window: { from: 4, to: 7 },
            },
            {
              kind: "array",
              label: "groups",
              values: ["5F3Z", "2E9W"],
              states: { 1: "found" },
            },
          ],
        },
        {
          title: "i = 8: range is exhausted",
          body:
            "The next `i` would be 8, which is not less than `len(key) = 8`, so the loop ends with two groups.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "8" },
                { name: "len(key)", value: "8" },
                { name: "8 < 8", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Join with dashes",
          body: "`\"-\".join([\"5F3Z\", \"2E9W\"])` puts exactly one dash between the groups.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "groups",
              values: ["5F3Z", "2E9W"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "return", value: '"5F3Z-2E9W"' },
          ],
        },
        {
          title: "A shorter first group: 5 mod 2 = 1",
          body:
            'Second official example: `s = "2-5g-3-J"`, `k = 2`. The clean key is `25G3J` (5 characters), so `5 % 2 = 1` - the first group has just one character.\n\nGroups become `2`, `5G`, `3J`.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "key",
              chars: true,
              values: ["2", "5", "G", "3", "J"],
              states: { 0: "found", 1: "active", 2: "active", 3: "active", 4: "active" },
            },
            { kind: "calc", left: "5", op: "mod", right: "2", result: "1" },
            { kind: "answer", label: "return", value: '"2-5G-3J"', sub: 'groups: "2", "5G", "3J"' },
          ],
        },
      ],
    },
    {
      id: "right-to-left",
      name: "Right-to-left counter",
      tagline: "Walk backwards, skip dashes, and drop a dash every k characters - then reverse.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "out, count = [], 0",
        "for ch in reversed(s):",
        '    if ch == "-":',
        "        continue",
        "    if count == k:",
        '        out.append("-")',
        "        count = 0",
        "    out.append(ch.upper())",
        "    count += 1",
        'return "".join(reversed(out))',
      ],
      code: `def license_key_formatting(s, k):
    out = []
    count = 0
    for ch in reversed(s):
        if ch == "-":
            continue
        if count == k:
            out.append("-")
            count = 0
        out.append(ch.upper())
        count += 1
    return "".join(reversed(out))`,
      steps: [
        {
          title: "Scan from the right",
          body:
            "Grouping from the left needs to know the first group size up front. Going right to left avoids that entirely: after every `k` real characters a dash is due, and the leftmost group is simply whatever is left over.\n\n`out` collects characters backwards; `count` counts since the last dash.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["5", "F", "3", "Z", "-", "2", "e", "9", "-", "w"],
              pointers: [{ name: "ch", index: 9 }],
            },
            { kind: "stack", label: "out", items: [], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "count", value: "0" },
                { name: "k", value: "4" },
              ],
            },
          ],
        },
        {
          title: "ch = w: append W, count = 1",
          body:
            "`w` is not a dash and `count = 0` is not yet `k = 4`, so no dash is due. Append its uppercase and bump the counter.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["5", "F", "3", "Z", "-", "2", "e", "9", "-", "w"],
              states: { 9: "visited" },
              pointers: [{ name: "ch", index: 9 }],
            },
            { kind: "stack", label: "out", items: [{ value: "W", state: "found" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "count", value: "1", state: "active" }] },
          ],
        },
        {
          title: "ch = - → skip it",
          body:
            "A dash carries no character: `continue` jumps to the next iteration and `count` does not change.\n\nThis is why the old dashes can be anywhere - they are simply ignored.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["5", "F", "3", "Z", "-", "2", "e", "9", "-", "w"],
              states: { 8: "muted", 9: "visited" },
              pointers: [{ name: "ch", index: 8 }],
            },
            { kind: "stack", label: "out", items: [{ value: "W" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "Take 9, e, 2 → count reaches 4",
          body:
            "Three more real characters: `9`, `e`, `2` become `9`, `E`, `2`. After the last one `count = 4`, exactly `k`.\n\nThe next real character will therefore need a dash before it.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["5", "F", "3", "Z", "-", "2", "e", "9", "-", "w"],
              states: { 5: "visited", 6: "visited", 7: "visited", 8: "muted", 9: "visited" },
              pointers: [{ name: "ch", index: 5 }],
            },
            {
              kind: "stack",
              label: "out",
              items: [{ value: "W" }, { value: "9" }, { value: "E" }, { value: "2", state: "found" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "count", value: "4", state: "found" }] },
          ],
        },
        {
          title: "ch = Z: count == 4 → dash first",
          body:
            "The dash at index 4 is skipped, then comes `Z`. Before appending, check: `count == k` → `4 == 4` is true.\n\nSo a dash is pushed first and the counter resets to 0. The dash is placed *before* Z in `out`, which after reversing becomes *after* the 2E9W group.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["5", "F", "3", "Z", "-", "2", "e", "9", "-", "w"],
              states: { 3: "active", 4: "muted", 5: "visited", 6: "visited", 7: "visited" },
              pointers: [{ name: "ch", index: 3 }],
            },
            {
              kind: "stack",
              label: "out",
              items: [{ value: "W" }, { value: "9" }, { value: "E" }, { value: "2" }, { value: "-", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "count", value: "4 → 0", state: "active" }] },
          ],
        },
        {
          title: "Append Z → count = 1",
          body: "After the dash, `Z` itself is appended and the counter restarts: `count = 1`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["5", "F", "3", "Z", "-", "2", "e", "9", "-", "w"],
              states: { 3: "visited" },
              pointers: [{ name: "ch", index: 3 }],
            },
            {
              kind: "stack",
              label: "out",
              items: [{ value: "W" }, { value: "9" }, { value: "E" }, { value: "2" }, { value: "-" }, { value: "Z", state: "found" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "Finish 3, F, 5 → count = 4",
          body:
            "The remaining three characters are appended without any dash: the leftmost group has no dash before it. `count` ends at 4 again, but the input is exhausted.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["5", "F", "3", "Z", "-", "2", "e", "9", "-", "w"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "stack",
              label: "out (backwards)",
              items: [
                { value: "W" },
                { value: "9" },
                { value: "E" },
                { value: "2" },
                { value: "-" },
                { value: "Z" },
                { value: "3" },
                { value: "F" },
                { value: "5", state: "found" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Reverse and return",
          body:
            "`\"\".join(reversed(out))` reads the stack top-down: `5F3Z-2E9W`.\n\nEvery character was visited once and no group-size formula was needed - the first group took care of itself.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "final key",
              chars: true,
              values: ["5", "F", "3", "Z", "-", "2", "E", "9", "W"],
              states: { 4: "muted" },
              caption: "groups of k = 4, separated by single dashes",
            },
            { kind: "answer", label: "return", value: '"5F3Z-2E9W"', sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
