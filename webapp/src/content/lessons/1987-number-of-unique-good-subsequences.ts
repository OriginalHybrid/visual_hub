import type { Lesson } from "../../lib/types";

export const numberOfUniqueGoodSubsequences: Lesson = {
  question: 1987,
  statement:
    'A subsequence of `binary` is **good** if it is non-empty and has no leading zeros - except for the single-character subsequence `"0"`, which counts as good. Return the number of **unique** good subsequences of `binary`, modulo `10^9 + 7`.',
  example: {
    input: 'binary = "101"',
    output: "5",
    explanation: 'The unique good subsequences are "0", "1", "10", "11" and "101".',
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force + set",
      tagline: "Enumerate every mask, keep the good subsequences in a set, count at the end.",
      time: "O(2^n · n)",
      space: "O(2^n · n)",
      pseudocode: [
        "n = len(binary)",
        "seen = empty set",
        "for mask from 1 to 2^n - 1:",
        "    sub = characters selected by mask, in order",
        '    if sub == "0" or sub starts with "1":',
        "        seen.add(sub)",
        "return len(seen)",
      ],
      code: `def count_good(binary):
    n = len(binary)
    seen = set()
    for mask in range(1, 1 << n):
        sub = "".join(binary[i] for i in range(n) if mask >> i & 1)
        if sub == "0" or sub[0] == "1":
            seen.add(sub)
    return len(seen)`,
      steps: [
        {
          title: "One mask per subsequence",
          body:
            'A subsequence is just a choice of positions, so it fits in a bitmask from `1` to `2^n − 1`. For `binary = "101"` that is `2^3 − 1 = 7` non-empty masks.\n\nBit `i` means “keep `binary[i]`”, and the join walks `i` from left to right, so the original order is always preserved.',
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "binary",
              values: ["1", "0", "1"],
              chars: true,
              caption: "bit i of the mask selects index i",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "masks", value: "2^3 − 1 = 7" },
              ],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "empty - nothing collected yet" },
          ],
        },
        {
          title: 'mask 001 → sub = "1"',
          body:
            'Only bit 0 is set, so only index 0 survives: `sub = "1"`.\n\nThe next line decides whether it is good - nothing is stored yet.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "binary",
              values: ["1", "0", "1"],
              chars: true,
              states: { 0: "active", 1: "muted", 2: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "001" },
                { name: "sub", value: '"1"' },
              ],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "waiting for the check" },
          ],
        },
        {
          title: 'Check "1" → add',
          body:
            'The first character is `1`, so the condition is true and `"1"` enters the set.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "binary",
              values: ["1", "0", "1"],
              chars: true,
              states: { 0: "active", 1: "muted", 2: "muted" },
            },
            { kind: "hash", label: "seen", entries: [{ key: '"1"', value: "added", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "sub[0]", value: '"1"' },
                { name: "good?", value: "yes" },
              ],
            },
          ],
        },
        {
          title: 'mask 010 → sub = "0"',
          body:
            'Bit 1 only: `sub = "0"`. A leading zero normally disqualifies a subsequence, but `"0"` is the explicit exception in `sub == "0" or sub[0] == "1"`.\n\nSo it is added too.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "binary",
              values: ["1", "0", "1"],
              chars: true,
              states: { 0: "muted", 1: "active", 2: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "sub", value: '"0"' },
                { name: "special case", value: "yes" },
              ],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: '"1"', value: "kept" },
                { key: '"0"', value: "added", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'mask 011 → sub = "10"',
          body:
            'Bits 0 and 1: `binary[0] + binary[1] = "10"`. It starts with `1` and has not been seen before, so it is added.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "binary",
              values: ["1", "0", "1"],
              chars: true,
              states: { 0: "active", 1: "active", 2: "muted" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: '"1"', value: "kept" },
                { key: '"0"', value: "kept" },
                { key: '"10"', value: "added", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'mask 100 → duplicate "1"',
          body:
            'Bit 2 only: `sub = "1"` again - the same string mask `001` already produced. The set keeps one copy, so the count does not change.\n\nThis is exactly why we need a set: different masks can build the same subsequence.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "binary",
              values: ["1", "0", "1"],
              chars: true,
              states: { 0: "muted", 1: "muted", 2: "active" },
              connectors: [{ from: 0, to: 2, label: 'both give "1"', tone: "muted" }],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: '"1"', value: "kept once", state: "found" },
                { key: '"0"', value: "kept" },
                { key: '"10"', value: "kept" },
              ],
            },
          ],
        },
        {
          title: 'mask 101 → sub = "11"',
          body:
            'Bits 0 and 2: `binary[0] + binary[2] = "1" + "1" = "11"`. New and good - added.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "binary",
              values: ["1", "0", "1"],
              chars: true,
              states: { 0: "active", 1: "muted", 2: "active" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: '"1"', value: "kept" },
                { key: '"0"', value: "kept" },
                { key: '"10"', value: "kept" },
                { key: '"11"', value: "added", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'mask 110 → sub = "01" rejected',
          body:
            'Bits 1 and 2 give `"01"`. It does not start with `1` and it is not the string `"0"`, so the condition is false and nothing is added.\n\nAppending more characters could never fix a leading zero - `"01"` can never become good.',
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "Leading zeros are permanent",
            text: 'Once a subsequence starts with 0 (and is longer than "0"), every extension keeps that leading zero. That is why only "0" is allowed to start with 0.',
          },
          visual: [
            {
              kind: "array",
              label: "binary",
              values: ["1", "0", "1"],
              chars: true,
              states: { 0: "muted", 1: "compare", 2: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "sub", value: '"01"' },
                { name: "leading zero", value: "yes", state: "active" },
                { name: "result", value: "skip", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "seen (unchanged)",
              entries: [
                { key: '"1"', value: "kept" },
                { key: '"0"', value: "kept" },
                { key: '"10"', value: "kept" },
                { key: '"11"', value: "kept" },
              ],
            },
          ],
        },
        {
          title: 'mask 111 → sub = "101"',
          body:
            'All three bits: `"101"`. It is good and new, so the set grows to five entries.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "binary",
              values: ["1", "0", "1"],
              chars: true,
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: '"1"', value: "kept" },
                { key: '"0"', value: "kept" },
                { key: '"10"', value: "kept" },
                { key: '"11"', value: "kept" },
                { key: '"101"', value: "added", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return len(seen) = 5",
          body:
            'The seven masks produced only **5** distinct good subsequences: `"0"`, `"1"`, `"10"`, `"11"`, `"101"`.\n\nThe mask space doubles with every extra character, so this approach only works for small inputs - the next approaches avoid enumerating it.',
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: '"1"', value: "kept" },
                { key: '"0"', value: "kept" },
                { key: '"10"', value: "kept" },
                { key: '"11"', value: "kept" },
                { key: '"101"', value: "kept" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "5",
              sub: "2^3 − 1 masks collapsed to 5 distinct strings",
            },
          ],
        },
      ],
    },
    {
      id: "set-dp",
      name: "Extend distinct sets",
      tagline: "Never create duplicates: extend only the distinct subsequences, one set per ending digit.",
      time: "O(n · A)",
      space: "O(A)",
      pseudocode: [
        "end0, end1 = empty sets",
        'has_zero = "0" in binary',
        "for b in binary:",
        '    if b == "1":',
        '        end1 = {s + "1" for s in end0 ∪ end1} ∪ {"1"}',
        "    else:",
        '        end0 = {s + "0" for s in end0 ∪ end1}',
        "return |end0| + |end1| + has_zero",
      ],
      code: `def count_good(binary):
    end0, end1 = set(), set()
    has_zero = "0" in binary
    for b in binary:
        if b == "1":
            end1 = {s + "1" for s in end0 | end1} | {"1"}
        else:
            end0 = {s + "0" for s in end0 | end1}
    return len(end0) + len(end1) + int(has_zero)`,
      steps: [
        {
          title: "Grow distinct subsequences directly",
          body:
            'Instead of deduplicating at the end, keep only distinct strings while building. `end0` holds every distinct subsequence that starts with `1` and ends in `0`; `end1` holds the ones ending in `1`.\n\nAppending a character to distinct strings gives distinct strings, so these sets never contain duplicates.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "binary", values: ["1", "0", "1"], chars: true },
            { kind: "hash", label: "end0", entries: [], emptyHint: "no subsequence yet" },
            { kind: "hash", label: "end1", entries: [], emptyHint: "no subsequence yet" },
          ],
        },
        {
          title: 'has_zero remembers the lone "0"',
          body:
            'The single character `"0"` is the one good subsequence that starts with `0`, so it can never be extended without becoming bad. We keep it out of the sets: `has_zero` just remembers that a `0` exists anywhere, and adds exactly `1` at the end.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "binary",
              values: ["1", "0", "1"],
              chars: true,
              states: { 1: "active" },
            },
            { kind: "vars", items: [{ name: "has_zero", value: "true", state: "new" }] },
          ],
        },
        {
          title: 'b = "1": extend and add',
          body:
            'The union `end0 ∪ end1` is empty, so there is nothing to extend. The trailing `∪ {"1"}` adds the singleton instead.\n\n`end1` becomes `{"1"}`.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "binary",
              values: ["1", "0", "1"],
              chars: true,
              states: { 0: "active" },
            },
            { kind: "hash", label: "end0", entries: [], emptyHint: "still empty" },
            { kind: "hash", label: "end1", entries: [{ key: '"1"', value: "new", state: "new" }] },
            { kind: "vars", items: [{ name: "end0 ∪ end1", value: "∅" }] },
          ],
        },
        {
          title: 'b = "0": extend only',
          body:
            'The union is `{"1"}`, so append `0` to it: `end0 = {"10"}`. No singleton `"0"` is added here - `has_zero` owns it.\n\n`end1` is untouched: `"1"` still ends in `1`.',
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "tip",
            title: 'Why no + "0"?',
            text: 'Adding "0" here would count it twice (once in end0, once via has_zero), and extending it later would create leading-zero strings.',
          },
          visual: [
            {
              kind: "array",
              label: "binary",
              values: ["1", "0", "1"],
              chars: true,
              states: { 1: "active" },
            },
            { kind: "hash", label: "end0", entries: [{ key: '"10"', value: "new", state: "new" }] },
            { kind: "hash", label: "end1", entries: [{ key: '"1"', value: "kept" }] },
            { kind: "vars", items: [{ name: "end0 ∪ end1 before", value: '{"1"}' }] },
          ],
        },
        {
          title: 'b = "1": extend and add',
          body:
            'The union is now `{"1", "10"}`. Appending `1` gives `"11"` and `"101"`, and the trailing `∪ {"1"}` regenerates the singleton.\n\n`end1` is replaced by `{"1", "11", "101"}` - three distinct strings, no duplicates.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "binary",
              values: ["1", "0", "1"],
              chars: true,
              states: { 2: "active" },
            },
            { kind: "hash", label: "end0", entries: [{ key: '"10"', value: "kept" }] },
            {
              kind: "hash",
              label: "end1",
              entries: [
                { key: '"1"', value: "regenerated", state: "found" },
                { key: '"11"', value: "new", state: "new" },
                { key: '"101"', value: "new", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "end0 ∪ end1 before", value: '{"1", "10"}' }] },
          ],
        },
        {
          title: "Count: 1 + 3 + 1 = 5",
          body:
            '`|end0| = 1`, `|end1| = 3`, and `has_zero` contributes the lone `"0"`: `1 + 3 + 1 = 5`.\n\nEvery distinct subsequence was produced by extending a shorter distinct one - no mask was ever re-scanned.',
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              label: "|end0| + |end1| + has_zero",
              left: "1 + 3",
              op: "+",
              right: "1",
              result: "5",
            },
            { kind: "answer", label: "return", value: "5", sub: "1 + 3 + 1" },
          ],
        },
      ],
    },
    {
      id: "ending-digit-dp",
      name: "Ending-digit DP",
      tagline: "The same recurrence on counts: two integers and a flag, one pass, constant memory.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "MOD = 10^9 + 7",
        "ends0 = ends1 = 0",
        "has_zero = false",
        "for b in binary:",
        '    if b == "1":',
        "        ends1 = (ends0 + ends1 + 1) mod MOD",
        "    else:",
        "        ends0 = (ends0 + ends1) mod MOD",
        "        has_zero = true",
        "return (ends0 + ends1 + has_zero) mod MOD",
      ],
      code: `def count_good(binary):
    MOD = 10**9 + 7
    ends0, ends1 = 0, 0
    has_zero = False
    for b in binary:
        if b == "1":
            ends1 = (ends0 + ends1 + 1) % MOD
        else:
            ends0 = (ends0 + ends1) % MOD
            has_zero = True
    return (ends0 + ends1 + int(has_zero)) % MOD`,
      steps: [
        {
          title: "Keep only the sizes",
          body:
            'The two sets were only ever measured by size, so store the sizes: `ends0` and `ends1`. `MOD = 10^9 + 7` keeps every value small, and `has_zero` stays the flag for the lone `"0"`.\n\nThe recurrence is identical - only the representation shrinks from sets to integers.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "binary", values: ["1", "0", "1"], chars: true },
            {
              kind: "vars",
              items: [
                { name: "ends0", value: "0" },
                { name: "ends1", value: "0" },
                { name: "has_zero", value: "false" },
              ],
            },
          ],
        },
        {
          title: 'b = "1": 0 + 0 + 1 = 1',
          body:
            'Every known subsequence extended by `1` gives `ends0 + ends1` new ones, and the singleton `"1"` adds one more: `ends1 = (0 + 0 + 1) % MOD = 1`.\n\n`ends0` does not change - appending `1` can only produce strings ending in `1`.',
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "binary",
              values: ["1", "0", "1"],
              chars: true,
              states: { 0: "active" },
            },
            {
              kind: "calc",
              label: "ends1 = ends0 + ends1 + 1",
              left: "0 + 0",
              op: "+",
              right: "1",
              result: "1",
            },
            {
              kind: "vars",
              items: [
                { name: "ends0", value: "0" },
                { name: "ends1", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'b = "0": 0 + 1 = 1',
          body:
            'Appending `0` gives `ends0 = (ends0 + ends1) % MOD = 0 + 1 = 1`.\n\nNo `+1` here: the singleton `"0"` is not extendable, so it is added once through `has_zero` at the very end.',
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "binary",
              values: ["1", "0", "1"],
              chars: true,
              states: { 1: "active" },
            },
            {
              kind: "calc",
              label: "ends0 = ends0 + ends1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
            {
              kind: "vars",
              items: [
                { name: "ends0", value: "1", state: "new" },
                { name: "ends1", value: "1" },
              ],
            },
          ],
        },
        {
          title: "has_zero = true",
          body:
            'The `0` branch also flips the flag. However many zeros appear, it contributes exactly `1` to the answer - the subsequence `"0"`.',
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "binary",
              values: ["1", "0", "1"],
              chars: true,
              states: { 1: "found" },
            },
            { kind: "vars", items: [{ name: "has_zero", value: "true", state: "new" }] },
          ],
        },
        {
          title: 'b = "1": 1 + 1 + 1 = 3',
          body:
            'Now both counters are positive: `ends1 = (1 + 1 + 1) % MOD = 3` - two extensions plus the singleton.\n\nThose three strings are exactly `"1"`, `"11"` and `"101"`.',
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "binary",
              values: ["1", "0", "1"],
              chars: true,
              states: { 2: "active" },
            },
            {
              kind: "calc",
              label: "ends1 = ends0 + ends1 + 1",
              left: "1 + 1",
              op: "+",
              right: "1",
              result: "3",
            },
            {
              kind: "vars",
              items: [
                { name: "ends0", value: "1" },
                { name: "ends1", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Answer: 1 + 3 + 1 = 5",
          body:
            'Return `(ends0 + ends1 + has_zero) % MOD = (1 + 3 + 1) % MOD = 5`, with no wrap since `5 < MOD`.\n\nCross-check with the other official examples: `"001"` → `ends0 = 0`, `ends1 = 1`, plus the zero = **2**; `"11"` → `ends1 = 2`, no zero = **2**.',
          pseudoLine: 10,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "One pass, constant memory",
            text: "Each character updates a single counter, so the whole answer is one scan of `binary` with three integers.",
          },
          visual: [
            {
              kind: "calc",
              label: "(ends0 + ends1 + has_zero) % MOD",
              left: "1 + 3",
              op: "+",
              right: "1",
              result: "5",
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
