import type { Lesson } from "../../lib/types";

export const checkIfStringIsDecomposable: Lesson = {
  question: 1933,
  statement:
    "A value-equal string is one where every character is the same. Given a digit string `s`, return `true` if `s` can be decomposed into consecutive value-equal substrings where exactly one substring has length 2 and all the remaining substrings have length 3.",
  example: {
    input: 's = "000111000"',
    output: "false",
    explanation: 'The only valid split is ["000", "111", "000"] - it contains no substring of length 2.',
  },
  tags: ["String", "Greedy", "Counting"],
  approaches: [
    {
      id: "try-every-split",
      name: "Try every split",
      tagline: "Recursively cut the string into chunks of 2 or 3, remembering whether the single 2 has been used.",
      time: "O(2^(n/3))",
      space: "O(n)",
      pseudocode: [
        "dfs(i, used_two):",
        "    if i == len(s): return used_two",
        "    for size in (2, 3):",
        "        if s[i:i+size] is value-equal:",
        "            if size == 2 and used_two: skip",
        "            if dfs(i + size, used_two or size == 2): return True",
        "    return False",
        "return dfs(0, False)",
      ],
      code: `def is_decomposable(s):
    def dfs(i, used_two):
        if i == len(s):
            return used_two
        for size in (2, 3):
            chunk = s[i:i + size]
            if len(chunk) < size or len(set(chunk)) > 1:
                continue
            if size == 2 and used_two:
                continue
            if dfs(i + size, used_two or size == 2):
                return True
        return False
    return dfs(0, False)`,
      steps: [
        {
          title: "Start: dfs(0, used_two=False)",
          body:
            "A decomposition is just a choice, at every position, between a chunk of 2 and a chunk of 3. The DFS tries both, but only when the chunk is value-equal.\n\n`used_two` tracks the mandatory single length-2 chunk: once it is spent, no second one is allowed.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "0", "1", "1", "1", "0", "0", "0"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "i=0 · used_two=False", state: "active" }],
            },
            { kind: "vars", items: [{ name: "used_two", value: "False" }] },
          ],
        },
        {
          title: "Try size 2: '00' is value-equal",
          body:
            "At `i = 0` the first candidate is `s[0:2] = '00'`. Both characters are `'0'`, and no length-2 chunk has been used yet, so this branch is legal.\n\nRecurse to `dfs(2, True)` - the 2 is now spent.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "0", "1", "1", "1", "0", "0", "0"],
              states: { 0: "active", 1: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "calc",
              left: "'00'",
              op: "=",
              right: "value-equal",
              result: "yes",
              verdict: "match",
              verdictText: "size 2 · used_two False → recurse",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=2 · used_two=True", state: "active" },
                { name: "dfs", args: "i=0 · used_two=False", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(2, True): no chunk fits",
          body:
            "At `i = 2` the next characters are `'01'` for size 2 and `'011'` for size 3 - both mix two different digits, so neither is value-equal. The loop ends and this call returns `False`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "0", "1", "1", "1", "0", "0", "0"],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "compare", 4: "compare" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 2, to: 4 },
            },
            {
              kind: "calc",
              left: "'01'",
              op: "≠",
              right: "value-equal",
              result: "skip",
            },
            {
              kind: "calc",
              left: "'011'",
              op: "≠",
              right: "value-equal",
              result: "skip",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=2 · used_two=True", state: "returning" },
                { name: "dfs", args: "i=0 · used_two=False", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Backtrack: take '000' instead",
          body:
            "The size-2 branch died, so the loop at `i = 0` tries size 3. `s[0:3] = '000'` is value-equal, and a 3 never touches `used_two`.\n\nRecurse to `dfs(3, False)`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "0", "1", "1", "1", "0", "0", "0"],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "'000'",
              op: "=",
              right: "value-equal",
              result: "yes",
              verdict: "match",
              verdictText: "size 3 · used_two untouched",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=3 · used_two=False", state: "active" },
                { name: "dfs", args: "i=0 · used_two=False", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(3): '11' is taken",
          body:
            "The next block is `'111'`. Size 2 comes first, so `'11'` is taken and the 2 gets spent: `dfs(5, True)`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "0", "1", "1", "1", "0", "0", "0"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 3, to: 4 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=5 · used_two=True", state: "active" },
                { name: "dfs", args: "i=3 · used_two=False", state: "waiting" },
                { name: "dfs", args: "i=0 · used_two=False", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(5, True): '10' / '100' fail",
          body:
            "At `i = 5` the remaining string is `'1000'`: `'10'` and `'100'` both change digit mid-chunk, so this branch returns `False` too. The `'11'` choice is undone.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "0", "1", "1", "1", "0", "0", "0"],
              states: { 3: "visited", 4: "visited", 5: "active", 6: "compare", 7: "compare" },
              pointers: [{ name: "i", index: 5 }],
              window: { from: 5, to: 7 },
            },
            {
              kind: "calc",
              left: "'10'",
              op: "≠",
              right: "value-equal",
              result: "skip",
            },
            {
              kind: "calc",
              left: "'100'",
              op: "≠",
              right: "value-equal",
              result: "skip",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=5 · used_two=True", state: "returning" },
                { name: "dfs", args: "i=3 · used_two=False", state: "waiting" },
                { name: "dfs", args: "i=0 · used_two=False", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(3) retries with '111'",
          body:
            "Size 3 at `i = 3` is `'111'` - value-equal, no 2 involved. Recurse to `dfs(6, False)`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "0", "1", "1", "1", "0", "0", "0"],
              states: { 3: "active", 4: "active", 5: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 3, to: 5 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=6 · used_two=False", state: "active" },
                { name: "dfs", args: "i=3 · used_two=False", state: "waiting" },
                { name: "dfs", args: "i=0 · used_two=False", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dfs(6): '00' → dead end at the tail",
          body:
            "At `i = 6` the last block is `'000'`. Taking `'00'` first leads to `dfs(8, True)`, where only one character is left - neither `s[8:10]` nor `s[8:11]` has the requested size, so that call returns `False`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "0", "1", "1", "1", "0", "0", "0"],
              states: { 6: "active", 7: "active", 8: "compare" },
              pointers: [{ name: "i", index: 6 }],
              window: { from: 6, to: 7 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=8 · used_two=True", state: "returning" },
                { name: "dfs", args: "i=6 · used_two=False", state: "waiting" },
                { name: "dfs", args: "i=3 · used_two=False", state: "waiting" },
                { name: "dfs", args: "i=0 · used_two=False", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "left", value: "'0' · too short", state: "muted" }] },
          ],
        },
        {
          title: "The final branch ends with no 2",
          body:
            "Back at `i = 6`, size 3 gives `'000'` → `dfs(9, False)`. Now `i == len(s)`, so the call returns `used_two` - which is `False`: the string was fully consumed but no length-2 chunk was ever used.\n\nEvery other branch has already failed, so the whole search returns `False`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "0", "1", "1", "1", "0", "0", "0"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited" },
              window: { from: 6, to: 8 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "i=9 · used_two=False", state: "returning" },
                { name: "dfs", args: "i=6 · used_two=False", state: "returning" },
                { name: "dfs", args: "i=3 · used_two=False", state: "returning" },
                { name: "dfs", args: "i=0 · used_two=False", state: "returning" },
              ],
            },
            { kind: "calc", left: "used_two", op: "==", right: "True", result: "False" },
          ],
        },
        {
          title: "Return false",
          body:
            "No split produces exactly one length-2 chunk, so the answer is `false`.\n\nThis search is exponential - it can revisit the same suffix many times - which is why the next approaches compress the string into runs first.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "false",
              sub: "no decomposition with exactly one length-2 piece",
            },
          ],
        },
      ],
    },
    {
      id: "runs-mod",
      name: "Group runs, check remainders",
      tagline: "Compress into maximal equal blocks. A block of length L works iff L % 3 is 0 or 2 - and exactly one block may need a 2.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "runs = [(char, length) for each maximal block]",
        "twos = 0",
        "for char, length in runs:",
        "    if length % 3 == 1: return False",
        "    if length % 3 == 2: twos += 1",
        "return twos == 1",
      ],
      code: `from itertools import groupby
def is_decomposable(s):
    runs = [(ch, len(list(g))) for ch, g in groupby(s)]
    twos = 0
    for ch, length in runs:
        if length % 3 == 1:
            return False
        if length % 3 == 2:
            twos += 1
    return twos == 1`,
      steps: [
        {
          title: "Compress into maximal runs",
          body:
            "A value-equal chunk can never cross a boundary between different digits, so every run has to be split on its own. `groupby` yields one `(char, length)` pair per maximal block.\n\nFor `'000111000'` there are three runs: `('0',3)`, `('1',3)`, `('0',3)` - note the two `'0'` blocks stay separate because the `'1'` block sits between them.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "0", "1", "1", "1", "0", "0", "0"],
            },
            {
              kind: "array",
              label: "runs",
              values: ["0×3", "1×3", "0×3"],
              caption: "one entry per maximal block, in order",
            },
            { kind: "vars", items: [{ name: "runs", value: "3" }, { name: "twos", value: "0" }] },
          ],
        },
        {
          title: "Run 1: 3 % 3 = 0",
          body:
            "A run of length `L` is cut into 3s, plus at most one 2. `3 = 3` - one chunk of 3, no 2 needed.\n\nThe remainder is 0, so neither `== 1` nor `== 2` fires and `twos` stays 0.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "0", "1", "1", "1", "0", "0", "0"],
              states: { 0: "active", 1: "active", 2: "active" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "array",
              label: "runs",
              values: ["0×3", "1×3", "0×3"],
              states: { 0: "active" },
            },
            { kind: "calc", label: "length % 3", left: "3", op: "%", right: "3", result: "0", verdictText: "0 → all 3s, no 2" },
          ],
        },
        {
          title: "Run 2: 3 % 3 = 0 as well",
          body:
            "Same arithmetic for `('1',3)`: remainder 0, so `twos` is untouched. So far every run can be cut entirely into 3s.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "0", "1", "1", "1", "0", "0", "0"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "active", 5: "active" },
              window: { from: 3, to: 5 },
            },
            {
              kind: "array",
              label: "runs",
              values: ["0×3", "1×3", "0×3"],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", label: "length % 3", left: "3", op: "%", right: "3", result: "0", verdictText: "no remainder 2 → twos stays 0" },
            { kind: "vars", items: [{ name: "twos", value: "0" }] },
          ],
        },
        {
          title: "Run 3: still 3 % 3 = 0",
          body:
            "The last block is also length 3. Even though it is the digit `'0'` again, it is a new run - `groupby` only merges neighbours.\n\nAll three runs have remainder 0.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "0", "1", "1", "1", "0", "0", "0"],
              states: { 3: "visited", 4: "visited", 5: "visited", 6: "active", 7: "active", 8: "active" },
              window: { from: 6, to: 8 },
            },
            {
              kind: "array",
              label: "runs",
              values: ["0×3", "1×3", "0×3"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "calc", label: "length % 3", left: "3", op: "%", right: "3", result: "0", verdictText: "no remainder 2 → twos stays 0" },
          ],
        },
        {
          title: "Final check: twos == 1?",
          body:
            "After the loop, `twos = 0`. The rules demand **exactly one** length-2 substring, and `0 == 1` is false.\n\nThis is the interesting failure: every run divides perfectly by 3, yet the answer is false because the mandatory single 2 is missing.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "runs",
              values: ["0×3", "1×3", "0×3"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "calc", left: "twos = 0", op: "==", right: "1", result: "False", verdict: "too-small", verdictText: "need exactly one length-2 group" },
          ],
        },
        {
          title: "Return false",
          body:
            "So `'000111000'` is not decomposable.\n\nEach run is visited once, so the work is linear - the previous exponential search collapses into three modulo checks.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "false",
              sub: "three runs of 3 · zero runs of 2",
            },
          ],
        },
      ],
    },
    {
      id: "one-pass",
      name: "One pass over runs",
      tagline: "Walk the string once, measuring each run with two indexes - no run list stored at all.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "twos = 0",
        "i = 0",
        "while i < len(s):",
        "    j = i",
        "    while j < len(s) and s[j] == s[i]: j += 1",
        "    length = j - i",
        "    if length % 3 == 1: return False",
        "    if length % 3 == 2: twos += 1",
        "    i = j",
        "return twos == 1",
      ],
      code: `def is_decomposable(s):
    twos = 0
    i = 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i]:
            j += 1
        length = j - i
        if length % 3 == 1:
            return False
        if length % 3 == 2:
            twos += 1
        i = j
    return twos == 1`,
      steps: [
        {
          title: "First run: j walks over the 0s",
          body:
            "Instead of building a list of runs, measure each one in place. `i` marks the start of the run and `j` slides right while the character stays the same.\n\nFrom `i = 0`, `j` stops at 3 - the first `'1'` - so the run is `s[0:3]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "0", "1", "1", "1", "0", "0", "0"],
              states: { 0: "active", 1: "active", 2: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 3, tone: "mint" }],
              window: { from: 0, to: 2 },
              caption: "j is the first index with a different digit",
            },
            { kind: "calc", label: "length = j - i", left: "3", op: "−", right: "0", result: "3" },
          ],
        },
        {
          title: "3 % 3 = 0 → nothing to count",
          body:
            "The remainder is 0: this run is purely 3s. `length % 3 == 1` is false and `length % 3 == 2` is false, so neither branch fires.\n\nThen `i = j` moves to the next run.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "0", "1", "1", "1", "0", "0", "0"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "length % 3", left: "3", op: "%", right: "3", result: "0", verdictText: "not 1, not 2 → twos unchanged" },
            { kind: "vars", items: [{ name: "twos", value: "0" }, { name: "i", value: "3" }] },
          ],
        },
        {
          title: "Second run: length 3 again",
          body:
            "From `i = 3`, `j` runs to 6. Length 3, remainder 0 - the same story, nothing counted.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "0", "1", "1", "1", "0", "0", "0"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "active", 5: "active" },
              pointers: [{ name: "i", index: 3 }, { name: "j", index: 6, tone: "mint" }],
              window: { from: 3, to: 5 },
            },
            { kind: "calc", label: "length % 3", left: "3", op: "%", right: "3", result: "0", verdictText: "twos stays 0" },
          ],
        },
        {
          title: "Third run: j hits the end",
          body:
            "From `i = 6`, `j` keeps matching `'0'` until it reaches `len(s) = 9`. Length 3, remainder 0 again.\n\n`i = j = 9`, so the outer loop is finished.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "0", "0", "1", "1", "1", "0", "0", "0"],
              states: { 6: "active", 7: "active", 8: "active" },
              pointers: [{ name: "i", index: 6 }],
              window: { from: 6, to: 8 },
              caption: "j = 9 - one past the last cell",
            },
            { kind: "calc", label: "length % 3", left: "3", op: "%", right: "3", result: "0", verdictText: "twos stays 0" },
            { kind: "vars", items: [{ name: "twos", value: "0" }, { name: "i", value: "9" }] },
          ],
        },
        {
          title: "Final check: twos == 1?",
          body:
            "`twos = 0`, but exactly one length-2 chunk is required. `0 == 1` is false.\n\nContrast with `'00011111222'`: its middle run has length 5, `5 % 3 = 2`, so `twos` would become 1 and the answer would be true.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              left: "twos = 0",
              op: "==",
              right: "1",
              result: "False",
              verdict: "too-small",
              verdictText: "need exactly one length-2 group",
            },
            {
              kind: "answer",
              label: "return",
              value: "false",
              sub: "O(n) time · O(1) extra space",
            },
          ],
        },
      ],
    },
  ],
};
