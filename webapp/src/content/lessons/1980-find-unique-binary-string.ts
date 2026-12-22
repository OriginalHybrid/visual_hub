import type { Lesson } from "../../lib/types";

export const findUniqueBinaryString: Lesson = {
  question: 1980,
  statement:
    "Given an array `nums` of `n` unique binary strings, each of length `n`, return a binary string of length `n` that does not appear in `nums`.",
  example: {
    input: 'nums = ["01", "10"]',
    output: '"00"',
    explanation: '`"00"` is not in nums - and neither is `"11"`, so any missing string is accepted.',
  },
  tags: ["Array", "String", "Backtracking"],
  approaches: [
    {
      id: "try-every-candidate",
      name: "Try every candidate",
      tagline: "Count from 0 upward in binary and return the first string that is not in nums.",
      time: "O(n · 2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "seen = set(nums)",
        "for i in 0 .. 2^n - 1:",
        "    cand = binary(i) padded to n bits",
        "    if cand not in seen:",
        "        return cand",
      ],
      code: `def find_different_binary_string(nums):
    n = len(nums)
    seen = set(nums)
    for i in range(2 ** n):
        cand = bin(i)[2:].zfill(n)
        if cand not in seen:
            return cand`,
      steps: [
        {
          title: "At least one string is missing",
          body:
            "There are `2^n` binary strings of length `n`, but `nums` only holds `n` of them. Since `2^n > n`, a missing string always exists - so we can simply count upward and test each candidate.\n\nPut `nums` into a set first: membership checks become O(1) instead of scanning the array.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              chars: true,
              values: ["01", "10"],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "01", value: "present" },
                { key: "10", value: "present" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "candidates", value: "2² = 4" },
              ],
            },
          ],
        },
        {
          title: "Candidate 0 → 00",
          body:
            "Start the count at `i = 0`. Its binary form is `0`, and padding it to `n = 2` bits gives `00`.\n\nThis padded string is the candidate we test next.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "cand",
              chars: true,
              values: ["0", "0"],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "cand", value: "00", state: "new" },
              ],
            },
          ],
        },
        {
          title: "00 is not in seen",
          body:
            "Look the candidate up in the set: `00` is absent - `seen` only contains `01` and `10`.\n\nA miss means we found a string that does not appear in `nums`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "01", value: "present", state: "muted" },
                { key: "10", value: "present", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "lookup", value: "00 → miss", state: "muted" }],
            },
          ],
        },
        {
          title: "Return 00",
          body:
            'Return the candidate immediately. Here we got lucky on the first try; for `nums = ["00", "01", "10"]` the loop would skip three present strings before returning `11`.\n\nWorst case that is up to `2^n` candidates, each built and compared in O(n).',
          pseudoLine: 5,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why this is the easy approach",
            text: "It ignores the structure of the input entirely - it just enumerates the whole universe of strings until one is missing.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              chars: true,
              values: ["01", "10"],
              states: { 0: "out", 1: "out" },
            },
            { kind: "answer", label: "return", value: '"00"', sub: "not present in nums" },
          ],
        },
      ],
    },
    {
      id: "sort-and-find-gap",
      name: "Sort + first gap",
      tagline: "Read the strings as numbers, sort them, and return the smallest non-negative integer that is missing.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "n = len(nums)",
        "values = sorted(int(s, 2) for s in nums)",
        "missing = 0",
        "for v in values:",
        "    if v != missing:",
        "        break",
        "    missing += 1",
        "return bin(missing)[2:].zfill(n)",
      ],
      code: `def find_different_binary_string(nums):
    n = len(nums)
    values = sorted(int(s, 2) for s in nums)
    missing = 0
    for v in values:
        if v != missing:
            break
        missing += 1
    return bin(missing)[2:].zfill(n)`,
      steps: [
        {
          title: "Convert and sort",
          body:
            "Read each binary string as an integer: `01` → 1 and `10` → 2. Sorting those numbers orders the strings from smallest to largest.\n\nNow the smallest missing number is easy to find by walking the sorted list.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2],
              indexLabels: ["01", "10"],
              caption: "small label under each cell: the original string",
            },
            {
              kind: "vars",
              items: [{ name: "n", value: "2" }],
            },
          ],
        },
        {
          title: "missing = 0, first v = 1",
          body:
            "`missing` is the smallest number we have not seen yet; start it at 0. The loop visits the sorted values one by one, beginning with `v = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2],
              states: { 0: "active" },
              pointers: [{ name: "v", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "missing", value: "0" },
                { name: "v", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Compare 1 with 0",
          body:
            "If `v` equals `missing`, the number is present and `missing` moves up by one. If not, there is a gap.\n\nCompute it first: `1 − 0 = 1`, not zero - so 0 was never seen.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2],
              states: { 0: "compare" },
              pointers: [{ name: "v", index: 0 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "0",
              result: "1",
              verdict: "too-big",
              verdictText: "v is ahead of missing → 0 is absent",
            },
          ],
        },
        {
          title: "Not equal → break",
          body:
            "Because `1 ≠ 0`, the code breaks out of the loop. The list is sorted, so nothing after 1 can bring 0 back - `missing = 0` is final.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "values",
              values: [1, 2],
              states: { 0: "compare", 1: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "missing", value: "0", state: "found" },
                { name: "status", value: "gap at 0" },
              ],
            },
          ],
        },
        {
          title: "Format 0 as two bits",
          body:
            "`bin(0)[2:]` gives `0`; padding with `zfill(2)` restores the length `n = 2`, producing `00`.\n\nEvery string in `nums` has length 2, so the answer must too.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "missing", value: "0" },
                { name: "bin(0)[2:]", value: '"0"' },
                { name: "zfill(2)", value: '"00"', state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: '"00"', sub: "0 is the smallest number not in nums" },
          ],
        },
      ],
    },
    {
      id: "diagonal-flip",
      name: "Diagonal flip",
      tagline: "Build a string that disagrees with nums[i] at position i - so it cannot equal any of them.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "result = []",
        "for i in 0 .. n-1:",
        "    bit = nums[i][i]",
        "    result.append('1' if bit == '0' else '0')",
        'return "".join(result)',
      ],
      code: `def find_different_binary_string(nums):
    n = len(nums)
    result = []
    for i in range(n):
        bit = nums[i][i]
        result.append('1' if bit == '0' else '0')
    return ''.join(result)`,
      steps: [
        {
          title: "The diagonal idea",
          body:
            "Write the strings as rows of a matrix. At row `i`, look at cell `(i, i)` - the diagonal.\n\nIf our answer differs from `nums[i]` at that one position, it cannot equal `nums[i]`. Doing that for every row rules out all `n` strings at once - no set, no counting.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                ["0", "1"],
                ["1", "0"],
              ],
              states: { "0,0": "active", "1,1": "active" },
              caption: "row i = nums[i]; the highlighted cells form the diagonal",
            },
          ],
        },
        {
          title: "i = 0: read nums[0][0]",
          body: "First row: the diagonal cell is `nums[0][0] = \"0\"`. Store it in `bit`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                ["0", "1"],
                ["1", "0"],
              ],
              states: { "0,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "bit", value: '"0"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "Flip 0 → 1",
          body:
            "Append the opposite bit: `0` becomes `1`. Our answer now starts with `1`, while `nums[0] = \"01\"` starts with `0` - they can never be equal.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                ["0", "1"],
                ["1", "0"],
              ],
              states: { "0,0": "visited" },
            },
            {
              kind: "vars",
              items: [{ name: "result", value: '["1"]', state: "new" }],
            },
          ],
        },
        {
          title: "i = 1: read nums[1][1]",
          body: "Second row: `nums[1] = \"10\"`, so the diagonal cell `nums[1][1]` is `0`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                ["0", "1"],
                ["1", "0"],
              ],
              states: { "0,0": "visited", "1,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "1" },
                { name: "bit", value: '"0"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "Flip → result 11",
          body: "Again `0` becomes `1`. The answer is now `11`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "nums",
              rows: [
                ["0", "1"],
                ["1", "0"],
              ],
              states: { "0,0": "visited", "1,1": "visited" },
            },
            {
              kind: "vars",
              items: [{ name: "result", value: '["1", "1"]', state: "found" }],
            },
          ],
        },
        {
          title: "11 is missing → return",
          body:
            "Check the guarantee: `11` differs from `01` at position 0 and from `10` at position 1, so it is in neither string.\n\nThe official sample output is `00`, but the judge accepts any string that is absent - `11` is equally correct.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              chars: true,
              values: ["01", "10"],
              states: { 0: "out", 1: "out" },
            },
            {
              kind: "answer",
              label: "return",
              value: '"11"',
              sub: "any missing string is accepted (official: 00)",
            },
          ],
        },
      ],
    },
  ],
};
