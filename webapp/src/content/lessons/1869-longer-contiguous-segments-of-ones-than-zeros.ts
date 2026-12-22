import type { Lesson } from "../../lib/types";

export const longerContiguousSegmentsOfOnesThanZeros: Lesson = {
  question: 1869,
  statement:
    "Given a binary string `s`, return `true` if the longest contiguous block of `1`s is strictly longer than the longest contiguous block of `0`s, and `false` otherwise.",
  example: {
    input: 's = "1101"',
    output: "true",
    explanation:
      'The longest block of 1s is "11" (length 2), the longest block of 0s is "0" (length 1), and 2 > 1.',
  },
  tags: ["String"],
  approaches: [
    {
      id: "expand-every-index",
      name: "Expand from every index",
      tagline: "For each start, walk forward while the character stays the same and keep the longest run per digit.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = [0, 0]",
        "for i in range(len(s)):",
        "    j = i",
        "    while j < len(s) and s[j] == s[i]: j += 1",
        "    run = j - i",
        "    best[int(s[i])] = max(best[int(s[i])], run)",
        "return best[1] > best[0]",
      ],
      code: `def check_zero_ones(s):
    best = [0, 0]          # best[0]: longest 0-run, best[1]: longest 1-run
    for i in range(len(s)):
        j = i
        while j < len(s) and s[j] == s[i]:
            j += 1
        best[int(s[i])] = max(best[int(s[i])], j - i)
    return best[1] > best[0]`,
      steps: [
        {
          title: "Best run per digit",
          body:
            "`best` is a two-slot list: `best[0]` is the longest block of 0s seen so far, `best[1]` the longest block of 1s.\n\nFor `s = \"1101\"` both start at 0 - nothing has been scanned yet.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["1", "1", "0", "1"] },
            {
              kind: "vars",
              items: [
                { name: "best[0] (0s)", value: "0" },
                { name: "best[1] (1s)", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: the scan starts here",
          body:
            "For every index we measure the block that starts there. `i = 0` points at the first character, `s[0] = '1'`, and `j` is placed on the same cell.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "0", "1"],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "j walks the 1-block",
          body:
            "`j` moves right as long as the character equals `s[i]`: indices 0 and 1 are 1s, index 2 is a 0 and stops the walk.\n\nSo `j = 2`, and the block is `j - i = 2 - 0 = 2` long.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "0", "1"],
              states: { 0: "active", 1: "active", 2: "out" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "run = j − i", left: "2", op: "−", right: "0", result: "2" },
          ],
        },
        {
          title: "Record best[1] = 2",
          body:
            "`s[0]` is `'1'`, so `int(s[0]) = 1` and the run is stored in `best[1]`: `max(0, 2) = 2`.\n\nThe index trick works because `int('0') == 0` and `int('1') == 1` - the digit itself chooses the slot.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "0", "1"],
              states: { 0: "found", 1: "found", 2: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "best[0] (0s)", value: "0" },
                { name: "best[1] (1s)", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 1 rescans the same 1s",
          body:
            "Starting at index 1 the walk stops at the 0 again: `j = 2`, run `2 - 1 = 1`, so `best[1] = max(2, 1) = 2` - no improvement.\n\nNotice the waste: index 1 was already visited during the previous scan. Starting inside a block re-walks its tail, which is what makes this O(n²).",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Where the quadratic cost comes from",
            text: "For a string of n equal characters, the scan from index i walks n - i cells, so the total is n + (n-1) + ... + 1 ≈ n²/2.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "0", "1"],
              states: { 0: "muted", 1: "active", 2: "out" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", label: "run = j − i", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "best[1] (1s)", value: "max(2, 1) = 2" }] },
          ],
        },
        {
          title: "i = 2: the first 0-block",
          body:
            "`s[2] = '0'`, and the walk covers just that cell (`j` goes 2 → 3). Run length 1 lands in `best[0]`: `max(0, 1) = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "0", "1"],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "out" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "best[0] (0s)", value: "1", state: "found" },
                { name: "best[1] (1s)", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 3: last 1, no change",
          body:
            "The final scan runs to the end of the string (`j = 4`), length 1, and `best[1] = max(2, 1) = 2` stays put.\n\nEvery index has now been a start exactly once.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "0", "1"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "best[1] (1s)", value: "max(2, 1) = 2" }] },
          ],
        },
        {
          title: "2 > 1 → return True",
          body:
            "The final comparison is `best[1] > best[0]`, i.e. `2 > 1` → `True`: the 1-block wins.\n\nCorrect, but the same blocks were measured over and over.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "0", "1"],
              states: { 0: "found", 1: "found", 2: "active", 3: "found" },
            },
            { kind: "calc", left: "2", op: ">", right: "1", result: "True", verdict: "match", verdictText: "longest 1-block wins" },
            { kind: "answer", label: "return", value: "true", sub: "longest 1-run = 2 · longest 0-run = 1" },
          ],
        },
      ],
    },
    {
      id: "split-on-other-digit",
      name: "Split on the other digit",
      tagline: "Cutting the string at every 0 leaves exactly the 1-blocks - take the longest piece for each digit.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "ones = max length of the pieces of s.split('0')",
        "zeros = max length of the pieces of s.split('1')",
        "return ones > zeros",
      ],
      code: `def check_zero_ones(s):
    ones = max(map(len, s.split("0")), default=0)
    zeros = max(map(len, s.split("1")), default=0)
    return ones > zeros`,
      steps: [
        {
          title: "A cut at every 0",
          body:
            "Splitting a string on `'0'` breaks it wherever a zero appears. Every surviving piece is then a maximal block of 1s.\n\nFor `s = \"1101\"` the only 0 sits at index 2 - that cell is the cut.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "0", "1"],
              states: { 0: "muted", 1: "muted", 2: "out", 3: "muted" },
              caption: "index 2 is the cut",
            },
          ],
        },
        {
          title: "The 1-blocks: ['11', '1']",
          body:
            "`'1101'.split('0')` gives `['11', '1']` - lengths 2 and 1. The longest 1-block is their maximum: `ones = 2`.\n\nNo scanning of the original string is needed; the split already did all the work.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "pieces",
              values: ["11", "1"],
              indexLabels: [2, 1],
              caption: "label = piece length",
            },
            { kind: "vars", items: [{ name: "ones", value: "max(2, 1) = 2", state: "found" }] },
          ],
        },
        {
          title: "The 0-blocks: ['', '', '0', '']",
          body:
            "`'1101'.split('1')` cuts at all three 1s, so it returns `['', '', '0', '']`: one piece per gap, and empty pieces are simply length 0.\n\nThe only non-empty piece is `'0'`, so `zeros = max(0, 0, 1, 0) = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "pieces",
              values: ["", "", "0", ""],
              indexLabels: [0, 0, 1, 0],
              caption: "label = piece length",
            },
            { kind: "vars", items: [{ name: "zeros", value: "max(0, 0, 1, 0) = 1", state: "found" }] },
          ],
        },
        {
          title: "2 > 1 → return True",
          body:
            "Compare the two maxima: `2 > 1` → `True`.\n\nThe same one-liner handles the other official examples: for `\"111000\"` both maxima are 3, so `3 > 3` is `False`; for `\"110100010\"` it is `2 > 3`, also `False`.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Empty pieces are harmless",
            text: "Splitting '1101' on '1' starts and ends with empty pieces - they simply have length 0 and can never be the maximum unless every piece is empty.",
          },
          visual: [
            { kind: "calc", left: "2", op: ">", right: "1", result: "True", verdict: "match", verdictText: "1-block is longer" },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(n) space for the pieces" },
          ],
        },
      ],
    },
    {
      id: "one-pass-run-counter",
      name: "One pass run counter",
      tagline: "Keep the length of the current block and the best per digit - reset the counter only when the character changes.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = [0, 0], run = 0",
        "for i, ch in enumerate(s):",
        "    if i > 0 and ch != s[i-1]: run = 0",
        "    run += 1",
        "    best[int(ch)] = max(best[int(ch)], run)",
        "return best[1] > best[0]",
      ],
      code: `def check_zero_ones(s):
    best = [0, 0]          # best[0]: longest 0-run, best[1]: longest 1-run
    run = 0
    for i, ch in enumerate(s):
        if i > 0 and ch != s[i - 1]:
            run = 0
        run += 1
        best[int(ch)] = max(best[int(ch)], run)
    return best[1] > best[0]`,
      steps: [
        {
          title: "One counter for the current block",
          body:
            "`run` is the length of the block we are inside right now; `best[d]` keeps the longest block of digit `d` ever seen.\n\nBoth start empty - the first character will open the first block.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["1", "1", "0", "1"] },
            {
              kind: "vars",
              items: [
                { name: "run", value: "0" },
                { name: "best[0] (0s)", value: "0" },
                { name: "best[1] (1s)", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: no previous character",
          body:
            "The reset condition is `i > 0 and ch != s[i-1]`. At the first character `i > 0` is already False, so nothing resets - a block can only end if one existed before.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["1", "1", "0", "1"], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "i > 0", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Count it: run = 1, best[1] = 1",
          body:
            "`run += 1` makes `run = 1`, and the character `'1'` records it in slot 1: `best[1] = max(0, 1) = 1`.\n\nThe digit chooses its slot, so one line handles both digits.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["1", "1", "0", "1"], states: { 0: "active" } },
            { kind: "calc", label: "run", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "run", value: "1" },
                { name: "best[1] (1s)", value: "max(0, 1) = 1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 1: same digit → block grows",
          body:
            "`s[1] = '1'` equals `s[0]`, so the reset is skipped. `run` becomes `1 + 1 = 2`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "0", "1"],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", label: "run", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "best[1] = max(1, 2) = 2",
          body:
            "Record the new length: the 1-block is now 2 long, so `best[1]` grows from 1 to 2.\n\nNo rescanning happened - index 1 was read once, unlike the brute force.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["1", "1", "0", "1"], states: { 0: "visited", 1: "active" } },
            { kind: "vars", items: [{ name: "best[1] (1s)", value: "2", state: "found" }, { name: "run", value: "2" }] },
          ],
        },
        {
          title: "i = 2: digit changes → reset",
          body:
            "`s[2] = '0'` differs from `s[1] = '1'`, so the 1-block is over: `run = 0` before counting the new character.\n\nThis is the only moment a block can end.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "0", "1"],
              states: { 0: "muted", 1: "muted", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "0" },
                { name: "s[i-1]", value: "1" },
                { name: "run", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Count the 0: run = 1, best[0] = 1",
          body:
            "`run = 0 + 1 = 1` and `'0'` records it: `best[0] = max(0, 1) = 1`.\n\nSo far: longest 1-block 2, longest 0-block 1.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["1", "1", "0", "1"], states: { 2: "active" } },
            { kind: "calc", label: "run", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "best[0] (0s)", value: "1", state: "found" },
                { name: "best[1] (1s)", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 3: reset again, last 1",
          body:
            "The last character is a 1, so `run` resets to 0 and becomes 1. `best[1] = max(2, 1) = 2` is unchanged - the earlier block stays the record.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "0", "1"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
            },
            { kind: "vars", items: [{ name: "run", value: "1" }, { name: "best[1] (1s)", value: "max(2, 1) = 2" }] },
          ],
        },
        {
          title: "2 > 1 → return True",
          body:
            "The string is fully scanned; compare the records: `best[1] = 2 > best[0] = 1` → `True`.\n\nEach character was read once and only two counters were kept - O(n) time, O(1) space, the optimal shape.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["1", "1", "0", "1"],
              states: { 0: "found", 1: "found", 2: "active", 3: "found" },
            },
            { kind: "calc", left: "2", op: ">", right: "1", result: "True", verdict: "match", verdictText: "1-block is longer" },
            { kind: "answer", label: "return", value: "true", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
