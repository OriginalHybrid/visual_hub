import type { Lesson } from "../../lib/types";

export const checkIfStringContainsAllBinaryCodes: Lesson = {
  question: 1461,
  statement:
    "Given a binary string `s` and an integer `k`, return `true` if every binary code of length `k` appears as a substring of `s`, otherwise `false`. There are `2^k` such codes, from `00...0` to `11...1`.",
  example: {
    input: 's = "00110110", k = 2',
    output: "true",
    explanation: "The 4 codes of length 2 are 00, 01, 10 and 11 - each one occurs in s.",
  },
  tags: ["String", "Hash Table", "Bit Manipulation", "Sliding Window"],
  approaches: [
    {
      id: "generate-all-codes",
      name: "Generate every code",
      tagline: "List all 2^k binary strings and search each one inside s.",
      time: "O(2^k · n)",
      space: "O(k)",
      pseudocode: [
        "for value in range(2 ** k):",
        "    code = binary(value) padded to k bits",
        "    if code not in s: return False",
        "return True",
      ],
      code: `def has_all_codes(s, k):
    for value in range(2 ** k):
        code = format(value, "0" + str(k) + "b")
        if code not in s:
            return False
    return True`,
      steps: [
        {
          title: "2^k = 4 codes to check",
          body:
            "Every code of length `k = 2` is one of `00`, `01`, `10`, `11` - exactly `2^k = 4` strings.\n\nThe brute force simply lists them all and searches each one in `s`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0", "1", "1", "0"],
            },
            {
              kind: "array",
              label: "codes to check",
              values: ["00", "01", "10", "11"],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "2^k", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Check 00 → found",
          body:
            "`'00' in s` is `True` - the window at index 0 matches.\n\nSo we do not return `False`; move on to the next code.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0", "1", "1", "0"],
              states: { 0: "found", 1: "found" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "array",
              label: "codes to check",
              values: ["00", "01", "10", "11"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "code", value: "00" },
                { name: "in s?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Check 01 → found",
          body:
            "`'01'` occurs at index 1 (and again at index 4). Still found, still no early return.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0", "1", "1", "0"],
              states: { 0: "visited", 1: "found", 2: "found" },
              window: { from: 1, to: 2 },
            },
            {
              kind: "array",
              label: "codes to check",
              values: ["00", "01", "10", "11"],
              states: { 0: "found", 1: "found", 2: "muted", 3: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "code", value: "01" },
                { name: "in s?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Check 10 → found",
          body:
            "The next code is `10` - it appears at index 3. Three down, one to go.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0", "1", "1", "0"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found", 4: "found" },
              window: { from: 3, to: 4 },
            },
            {
              kind: "array",
              label: "codes to check",
              values: ["00", "01", "10", "11"],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "code", value: "10" },
                { name: "in s?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Check 11 → found",
          body:
            "`11` appears at index 2. All four codes exist in `s`, so the loop finishes without ever returning `False`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0", "1", "1", "0"],
              states: { 0: "visited", 1: "visited", 2: "found", 3: "found" },
              window: { from: 2, to: 3 },
            },
            {
              kind: "array",
              label: "codes to check",
              values: ["00", "01", "10", "11"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "code", value: "11" },
                { name: "in s?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "All codes found → True",
          body:
            "Every code passed the check, so the final `return True` runs.\n\nCost: for each of the `2^k` codes we scan `s` - O(2^k · n), which explodes as `k` grows.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "codes to check",
              values: ["00", "01", "10", "11"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "all 2^k codes appear in s" },
          ],
        },
      ],
    },
    {
      id: "window-set",
      name: "Sliding window set",
      tagline: "Collect every length-k substring in a set; all codes exist iff the set reaches 2^k.",
      time: "O(n · k)",
      space: "O(2^k)",
      pseudocode: [
        "seen = set()",
        "for i in range(len(s) - k + 1):",
        "    seen.add(s[i:i+k])",
        "return len(seen) == 2 ** k",
      ],
      code: `def has_all_codes(s, k):
    seen = set()
    for i in range(len(s) - k + 1):
        seen.add(s[i:i+k])
    return len(seen) == 2 ** k`,
      steps: [
        {
          title: "Set up: window of 2",
          body:
            "Slide a window of length `k` across `s` and drop every window into a set - duplicates collapse automatically.\n\nAt `i = 0` the window covers indices 0-1: `s[0:2] = '00'`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0", "1", "1", "0"],
              states: { 0: "compare", 1: "compare" },
              window: { from: 0, to: 1 },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "nothing collected yet" },
          ],
        },
        {
          title: "Add '00' → seen = {00}",
          body:
            "`s[0:2]` is `'00'` - not in the set yet, so it is inserted. The set now holds one code.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0", "1", "1", "0"],
              states: { 0: "visited", 1: "visited" },
              window: { from: 0, to: 1 },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [{ key: "00", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "i = 1: add '01'",
          body:
            "Move the window one step right: `s[1:3] = '01'`. A new code, so the set grows to 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0", "1", "1", "0"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              window: { from: 1, to: 2 },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "00", value: "✓" },
                { key: "01", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: add '11'",
          body: "`s[2:4] = '11'` - another new code. The set grows to 3.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0", "1", "1", "0"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              window: { from: 2, to: 3 },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "00", value: "✓" },
                { key: "01", value: "✓" },
                { key: "11", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 3: add '10' → all 4 codes",
          body:
            "`s[3:5] = '10'` - the fourth distinct code. Now `len(seen) = 4 = 2^2`, which already proves the answer, but the loop still finishes the scan.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0", "1", "1", "0"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              window: { from: 3, to: 4 },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "00", value: "✓" },
                { key: "01", value: "✓" },
                { key: "11", value: "✓" },
                { key: "10", value: "✓", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "len(seen)", value: "4 = 2^2", state: "found" }],
            },
          ],
        },
        {
          title: "i = 4..6: three duplicates",
          body:
            "The remaining windows are `01`, `11` and `10` - all already in the set, and a set ignores repeats. `seen` stays at 4.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0", "1", "1", "0"],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "compare",
                7: "compare",
              },
              window: { from: 6, to: 7 },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "00", value: "✓" },
                { key: "01", value: "✓" },
                { key: "11", value: "✓" },
                { key: "10", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "len(seen) = 4 = 2² → True",
          body:
            "The scan is done and all 4 possible 2-bit codes were collected, so return `True`.\n\nSlicing costs O(k) per window, so this is O(n · k) time with O(2^k) space.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "answer", label: "return", value: "True", sub: "4 distinct windows = 2^2" },
          ],
        },
      ],
    },
    {
      id: "rolling-bitmask",
      name: "Rolling bitmask",
      tagline: "Keep the window as an integer: shift left, OR the new bit, mask off the old one.",
      time: "O(n)",
      space: "O(2^k)",
      pseudocode: [
        "seen = set()",
        "value = 0",
        "mask = (1 << k) - 1",
        "for i, ch in enumerate(s):",
        "    value = ((value << 1) | int(ch)) & mask",
        "    if i >= k - 1:",
        "        seen.add(value)",
        "return len(seen) == 2 ** k",
      ],
      code: `def has_all_codes(s, k):
    seen = set()
    value = 0
    mask = (1 << k) - 1
    for i, ch in enumerate(s):
        value = ((value << 1) | int(ch)) & mask
        if i >= k - 1:
            seen.add(value)
    return len(seen) == 2 ** k`,
      steps: [
        {
          title: "i = 0: value = ((0 << 1) | 0) & 3",
          body:
            "Instead of slicing strings, keep the window as an integer: shift left to make room, OR in the new bit, then mask to the low `k` bits.\n\nAt `i = 0`, `ch = '0'`: the value is still 0 and the window is not complete yet (`i < k - 1`), so nothing is stored.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0", "1", "1", "0"],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              label: "value = ((value << 1) | bit) & mask",
              left: "(0 << 1) | 0",
              op: "&",
              right: "3",
              result: "0",
            },
            {
              kind: "vars",
              items: [
                { name: "value", value: "0" },
                { name: "mask", value: "3 (binary 11)" },
              ],
            },
          ],
        },
        {
          title: "i = 1: window '00' is complete",
          body:
            "`ch = '0'` again: `value = ((0 << 1) | 0) & 3 = 0`. Now `i = 1 >= k - 1`, so the window is full and ready to store.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0", "1", "1", "0"],
              states: { 0: "visited", 1: "active" },
              window: { from: 0, to: 1 },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              label: "value = ((value << 1) | bit) & mask",
              left: "(0 << 1) | 0",
              op: "&",
              right: "3",
              result: "0",
              verdictText: "the window '00' is the integer 0",
            },
          ],
        },
        {
          title: "Store 0 → seen = {0}",
          body:
            "Add the integer 0 to the set. It represents the code `00` - the hash value column shows the binary form so both views stay connected.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0", "1", "1", "0"],
              states: { 0: "visited", 1: "visited" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "seen (value → code)",
              entries: [{ key: "0", value: "00", state: "new" }],
            },
          ],
        },
        {
          title: "i = 2: value = 1",
          body: "Shift 0 left, OR in the new bit 1, mask: `((0 << 1) | 1) & 3 = 1`. The window is `01`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0", "1", "1", "0"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              window: { from: 1, to: 2 },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              label: "value = ((value << 1) | bit) & mask",
              left: "(0 << 1) | 1",
              op: "&",
              right: "3",
              result: "1",
              verdictText: "the window '01' is the integer 1",
            },
          ],
        },
        {
          title: "Store 1 → seen = {0, 1}",
          body: "`01` was new, so the set grows to two codes.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0", "1", "1", "0"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              window: { from: 1, to: 2 },
            },
            {
              kind: "hash",
              label: "seen (value → code)",
              entries: [
                { key: "0", value: "00" },
                { key: "1", value: "01", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 3: value = 3",
          body: "`((1 << 1) | 1) & 3 = 3` - the window `11`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0", "1", "1", "0"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              window: { from: 2, to: 3 },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              label: "value = ((value << 1) | bit) & mask",
              left: "(1 << 1) | 1",
              op: "&",
              right: "3",
              result: "3",
              verdictText: "the window '11' is the integer 3",
            },
          ],
        },
        {
          title: "Store 3 → seen = {0, 1, 3}",
          body: "Three of the four possible values are collected.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0", "1", "1", "0"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              window: { from: 2, to: 3 },
            },
            {
              kind: "hash",
              label: "seen (value → code)",
              entries: [
                { key: "0", value: "00" },
                { key: "1", value: "01" },
                { key: "3", value: "11", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 4: value = 2",
          body:
            "`((3 << 1) | 0) & 3 = 6 & 3 = 2` - the window `10`. The mask is what drops the bit that just left the window.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0", "1", "1", "0"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              window: { from: 3, to: 4 },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "calc",
              label: "value = ((value << 1) | bit) & mask",
              left: "(3 << 1) | 0",
              op: "&",
              right: "3",
              result: "2",
              verdictText: "the window '10' is the integer 2",
            },
          ],
        },
        {
          title: "Store 2 → all 4 codes",
          body:
            "`seen` now holds 0, 1, 2 and 3: every 2-bit code. The remaining windows cannot add anything new.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0", "1", "1", "0"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
              window: { from: 3, to: 4 },
            },
            {
              kind: "hash",
              label: "seen (value → code)",
              entries: [
                { key: "0", value: "00" },
                { key: "1", value: "01" },
                { key: "3", value: "11" },
                { key: "2", value: "10", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "len(seen)", value: "4 = 2^2", state: "found" }],
            },
          ],
        },
        {
          title: "i = 5..7: duplicate values",
          body:
            "The last three windows evaluate to 1, 3 and 2 - all already in the set. `seen` stays at 4, so the scan can end.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "1", "1", "0", "1", "1", "0"],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
                7: "compare",
              },
              window: { from: 6, to: 7 },
              pointers: [{ name: "i", index: 7 }],
            },
            {
              kind: "hash",
              label: "seen (value → code)",
              entries: [
                { key: "0", value: "00" },
                { key: "1", value: "01" },
                { key: "3", value: "11" },
                { key: "2", value: "10" },
              ],
            },
          ],
        },
        {
          title: "len(seen) = 4 = 2² → True",
          body:
            "All `2^k` integer values were collected, so return `True`.\n\nEach character is processed once: O(n) time (for k within a machine word) and O(2^k) space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "True", sub: "seen = {0, 1, 2, 3}" },
          ],
        },
      ],
    },
  ],
};
