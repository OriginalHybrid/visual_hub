import type { Lesson } from "../../lib/types";

export const binaryStringWithSubstrings: Lesson = {
  question: 1016,
  statement:
    "Given a binary string `s` and a positive integer `n`, return `true` if the binary representation of every integer from `1` to `n` is a substring of `s`, and `false` otherwise.",
  example: {
    input: 's = "0110", n = 3',
    output: "true",
    explanation: 'The binaries "1", "10" and "11" all occur inside "0110".',
  },
  tags: ["String", "Bit Manipulation"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force scan",
      tagline: "Convert every number to binary and search s window by window.",
      time: "O(n · m · log n)",
      space: "O(log n)",
      pseudocode: [
        "for x from 1 to n:",
        "    t = bin(x)[2:]",
        "    found = False",
        "    for i from 0 to len(s) - len(t):",
        "        if s[i:i+len(t)] == t:",
        "            found = True; break",
        "    if not found: return False",
        "return True",
      ],
      code: `def query_string(s, n):
    for x in range(1, n + 1):
        t = bin(x)[2:]
        found = False
        for i in range(len(s) - len(t) + 1):
            if s[i:i + len(t)] == t:
                found = True
                break
        if not found:
            return False
    return True`,
      steps: [
        {
          title: 'x = 1 → t = "1"',
          body:
            "Every number from `1` to `n` must appear in `s`, so we start with `x = 1`. `bin(1)` is `'0b1'` - the `0b` prefix is not part of the number, so `t = '1'`.\n\nNow we search for `t` inside `s`, trying every start index.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0"],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "x", value: "1" },
                { name: "t", value: '"1"' },
              ],
            },
          ],
        },
        {
          title: 'Window [0..0] = "0" ≠ "1"',
          body:
            "The first possible window of length 1 starts at `i = 0`: slice it out as `s[0:1] = '0'`.\n\nCompare with `t = '1'` - not equal, so `i` moves one step right.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0"],
              states: { 0: "compare" },
              window: { from: 0, to: 0 },
              caption: 'window = "0"',
            },
            {
              kind: "vars",
              items: [
                { name: "s[0:1]", value: '"0"' },
                { name: "t", value: '"1"' },
                { name: "match?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Window [1..1] = "1" → found',
          body:
            "`s[1:2] = '1'` equals `t`. Set `found = True` and `break` out of the inner loop - there is no reason to keep scanning.\n\n`x = 1` is covered.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0"],
              states: { 0: "out", 1: "found" },
              window: { from: 1, to: 1 },
              caption: 'window = "1"',
            },
            {
              kind: "vars",
              items: [
                { name: "s[1:2]", value: '"1"' },
                { name: "t", value: '"1"' },
                { name: "match?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'x = 2 → t = "10"',
          body:
            "`bin(2)` is `'0b10'`, so `t = '10'`. The target now has 2 characters, so windows have length 2 and there are `4 - 2 + 1 = 3` possible starts: 0, 1 and 2.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0"],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "2" },
                { name: "t", value: '"10"' },
                { name: "starts", value: "3" },
              ],
            },
          ],
        },
        {
          title: 'Window [0..1] = "01" ≠ "10"',
          body:
            "`s[0:2] = '01'`. Compared with `t = '10'` the two characters are swapped - not equal.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0"],
              states: { 0: "compare", 1: "compare" },
              window: { from: 0, to: 1 },
              caption: 'window = "01"',
            },
            {
              kind: "vars",
              items: [
                { name: "s[0:2]", value: '"01"' },
                { name: "t", value: '"10"' },
                { name: "match?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Window [1..2] = "11" ≠ "10"',
          body:
            "`s[1:3] = '11'` - both characters are 1, but the target ends in 0. Still no match.\n\nOne start left.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0"],
              states: { 0: "out", 1: "compare", 2: "compare" },
              window: { from: 1, to: 2 },
              caption: 'window = "11"',
            },
            {
              kind: "vars",
              items: [
                { name: "s[1:3]", value: '"11"' },
                { name: "t", value: '"10"' },
                { name: "match?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Window [2..3] = "10" → found',
          body:
            "`s[2:4] = '10'` equals `t`. `x = 2` is covered as well.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0"],
              states: { 0: "out", 1: "out", 2: "found", 3: "found" },
              window: { from: 2, to: 3 },
              caption: 'window = "10"',
            },
          ],
        },
        {
          title: 'x = 3 → t = "11"',
          body: "`bin(3)` is `'0b11'`, so `t = '11'`. Last number to check.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0"],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "t", value: '"11"' },
              ],
            },
          ],
        },
        {
          title: 'Window [0..1] = "01" ≠ "11"',
          body:
            "`s[0:2] = '01'` starts with 0, so it can never equal `'11'`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0"],
              states: { 0: "compare", 1: "compare" },
              window: { from: 0, to: 1 },
              caption: 'window = "01"',
            },
            {
              kind: "vars",
              items: [
                { name: "s[0:2]", value: '"01"' },
                { name: "t", value: '"11"' },
                { name: "match?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Window [1..2] = "11" → found',
          body:
            "`s[1:3] = '11'` equals `t`. That was the last number - the loop ends without ever hitting `return False`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0"],
              states: { 0: "out", 1: "found", 2: "found", 3: "out" },
              window: { from: 1, to: 2 },
              caption: 'window = "11"',
            },
          ],
        },
        {
          title: "Every number 1..3 covered → True",
          body:
            "All three numbers `1`, `2`, `3` appear in `s`, so we return `True`.\n\nWith `n = 4` the binary `'100'` never appears in `'0110'` - the answer would be `False`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "x → binary found in s",
              entries: [
                { key: "1", value: '"1" ✓', state: "found" },
                { key: "2", value: '"10" ✓', state: "found" },
                { key: "3", value: '"11" ✓', state: "found" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: 's = "0110", n = 3',
            },
          ],
        },
      ],
    },
    {
      id: "substring-set",
      name: "Substring set",
      tagline: "Slice s into a set once, then answer every number with one lookup.",
      time: "O(m · L² + n · L)",
      space: "O(m · L)",
      pseudocode: [
        "L = bit_length(n)",
        "seen = set()",
        "for length from 1 to L:",
        "    for i from 0 to len(s) - length:",
        "        seen.add(s[i:i+length])",
        "for x from 1 to n:",
        "    if bin(x)[2:] not in seen: return False",
        "return True",
      ],
      code: `def query_string(s, n):
    L = n.bit_length()
    seen = set()
    for length in range(1, L + 1):
        for i in range(len(s) - length + 1):
            seen.add(s[i:i + length])
    for x in range(1, n + 1):
        if bin(x)[2:] not in seen:
            return False
    return True`,
      steps: [
        {
          title: "How long can a needed binary be? L = 2",
          body:
            "`n = 3` is `'11'`, so no number up to 3 needs more than `L = 3.bit_length() = 2` bits. Longer substrings of `s` are useless.\n\nPlan: put every substring of length 1 and 2 into a set, then look numbers up in it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0"],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "L", value: "2", state: "new" },
              ],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "empty set" },
          ],
        },
        {
          title: "length = 1: add every character",
          body:
            "The length-1 window slides over `s`: `'0'`, `'1'`, `'1'`, `'0'`. Duplicates collapse in the set, so it ends up holding `{'0', '1'}` - the repeated characters are stored once.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              caption: "all length-1 windows",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "s[0:1], s[3:4]", state: "new" },
                { key: "1", value: "s[1:2], s[2:3]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "length = 2: add every pair",
          body:
            "Now length 2: `s[0:2] = '01'`, `s[1:3] = '11'`, `s[2:4] = '10'`.\n\nThe set now contains every binary string that `s` can supply: `{'0', '1', '01', '11', '10'}`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
              caption: "all length-2 windows",
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "s[0:1], s[3:4]" },
                { key: "1", value: "s[1:2], s[2:3]" },
                { key: "01", value: "s[0:2]", state: "new" },
                { key: "11", value: "s[1:3]", state: "new" },
                { key: "10", value: "s[2:4]", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'x = 1: is "1" in seen?',
          body:
            "`bin(1)[2:] = '1'`. Look it up in the set - it is there (from `s[1]`).\n\nOne O(1) probe instead of scanning `s` again.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "s[0:1], s[3:4]", state: "muted" },
                { key: "1", value: "hit", state: "found" },
                { key: "01", value: "s[0:2]", state: "muted" },
                { key: "11", value: "s[1:3]", state: "muted" },
                { key: "10", value: "s[2:4]", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "t", value: '"1"' },
                { name: "in seen?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'x = 2: is "10" in seen?',
          body: "`bin(2)[2:] = '10'`, which came from `s[2:4]`. Present.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "s[0:1], s[3:4]", state: "muted" },
                { key: "1", value: "s[1:2], s[2:3]", state: "muted" },
                { key: "01", value: "s[0:2]", state: "muted" },
                { key: "11", value: "s[1:3]", state: "muted" },
                { key: "10", value: "hit", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "2" },
                { name: "t", value: '"10"' },
                { name: "in seen?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'x = 3: is "11" in seen?',
          body:
            "`bin(3)[2:] = '11'`, which came from `s[1:3]`. Present - that was the last number.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "s[0:1], s[3:4]", state: "muted" },
                { key: "1", value: "s[1:2], s[2:3]", state: "muted" },
                { key: "01", value: "s[0:2]", state: "muted" },
                { key: "11", value: "hit", state: "found" },
                { key: "10", value: "s[2:4]", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "t", value: '"11"' },
                { name: "in seen?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "All found → return True",
          body:
            "Every number 1..3 was in the set, so the answer is `True`.\n\nWith `n = 4`, `L = 3` and the set would also hold `'011'` and `'110'` - but `'100'` is missing, so the lookup fails and it returns `False`.",
          pseudoLine: 8,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why this is faster",
            text: "Slicing s happens once per window instead of once per (number, window) pair. The expensive part is shared by every lookup.",
          },
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "0", value: "s[0:1], s[3:4]" },
                { key: "1", value: "s[1:2], s[2:3]" },
                { key: "01", value: "s[0:2]" },
                { key: "11", value: "s[1:3]" },
                { key: "10", value: "s[2:4]" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "every bin(x) is in seen",
            },
          ],
        },
      ],
    },
    {
      id: "upper-half",
      name: "Check only the upper half",
      tagline: "bin(2x) starts with bin(x), so covering (n/2, n] covers everything below it too.",
      time: "O(n · (m + log n))",
      space: "O(1)",
      pseudocode: [
        "for x from n//2 + 1 to n:",
        "    t = bin(x)[2:]",
        "    if t not in s: return False",
        "return True",
      ],
      code: `def query_string(s, n):
    for x in range(n // 2 + 1, n + 1):
        t = bin(x)[2:]
        if t not in s:
            return False
    return True`,
      steps: [
        {
          title: "Start at n//2 + 1 = 2",
          body:
            "We never need to check `x ≤ n // 2`. Compute the range first: `3 // 2 = 1`, so the loop runs over `x = 2` and `x = 3` only.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "calc",
              label: "start of the range",
              left: "3",
              op: "//",
              right: "2",
              result: "1",
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "1 + 1 = 2", state: "new" },
                { name: "end", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Why the bottom half is free",
          body:
            "`bin(2x) = bin(x) + '0'` and `bin(2x+1) = bin(x) + '1'` - doubling only appends a bit, so `bin(x)` is a **prefix** of the binary of `2x`.\n\nAny `x ≤ n//2` can be doubled until it lands in `(n//2, n]`. If that number's binary sits inside `s`, `bin(x)` sits inside it too. Here `'1'` is a prefix of both `'10'` and `'11'`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "x → bin(x)",
              entries: [
                { key: "1", value: '"1"', state: "active" },
                { key: "2", value: '"10"', state: "new" },
                { key: "3", value: '"11"', state: "new" },
              ],
            },
          ],
        },
        {
          title: 'x = 2 → t = "10"',
          body: "`bin(2)[2:] = '10'`. Compute the target before searching for it.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0"],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "2" },
                { name: "t", value: '"10"' },
              ],
            },
          ],
        },
        {
          title: 'Check "10" at [0..1] → miss',
          body:
            "Try each start: `s[0:2] = '01'`, which is not `'10'`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0"],
              states: { 0: "compare", 1: "compare" },
              window: { from: 0, to: 1 },
              caption: 'window = "01"',
            },
            {
              kind: "vars",
              items: [
                { name: "t", value: '"10"' },
                { name: "s[0:2]", value: '"01"' },
                { name: "match?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Check "10" at [1..2] → miss',
          body: "`s[1:3] = '11'`, still not `'10'`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0"],
              states: { 0: "out", 1: "compare", 2: "compare" },
              window: { from: 1, to: 2 },
              caption: 'window = "11"',
            },
            {
              kind: "vars",
              items: [
                { name: "t", value: '"10"' },
                { name: "s[1:3]", value: '"11"' },
                { name: "match?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Check "10" at [2..3] → hit',
          body:
            "`s[2:4] = '10'` - found, so the `if` does not return and `x = 2` passes.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0"],
              states: { 0: "out", 1: "out", 2: "found", 3: "found" },
              window: { from: 2, to: 3 },
              caption: 'window = "10"',
            },
            {
              kind: "vars",
              items: [
                { name: "t", value: '"10"' },
                { name: "s[2:4]", value: '"10"' },
                { name: "match?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'x = 3 → t = "11"',
          body: "`bin(3)[2:] = '11'`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0"],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "3" },
                { name: "t", value: '"11"' },
              ],
            },
          ],
        },
        {
          title: 'Check "11" at [0..1] → miss',
          body: "`s[0:2] = '01'` starts with 0, so it cannot be `'11'`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0"],
              states: { 0: "compare", 1: "compare" },
              window: { from: 0, to: 1 },
              caption: 'window = "01"',
            },
          ],
        },
        {
          title: 'Check "11" at [1..2] → hit',
          body: "`s[1:3] = '11'` - the last number is covered too.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["0", "1", "1", "0"],
              states: { 0: "out", 1: "found", 2: "found", 3: "out" },
              window: { from: 1, to: 2 },
              caption: 'window = "11"',
            },
          ],
        },
        {
          title: "Upper half covered → return True",
          body:
            "Both `2` and `3` were found, so `1` is covered for free and the answer is `True`.\n\nFor `n = 4` we would check 3 and 4: `'100'` is missing from `'0110'`, so it would return `False`.",
          pseudoLine: 4,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Half the searches",
            text: "Same searching as the brute force, but only n/2 numbers are ever checked - and no real work is lost, since the skipped ones are prefixes of the checked ones.",
          },
          visual: [
            {
              kind: "hash",
              label: "checked",
              entries: [
                { key: "2", value: '"10" ✓', state: "found" },
                { key: "3", value: '"11" ✓', state: "found" },
                { key: "1", value: "covered by prefix", state: "muted" },
              ],
            },
            {
              kind: "answer",
              label: "return",
              value: "true",
              sub: "n = 3 · only 2 values checked",
            },
          ],
        },
      ],
    },
  ],
};
