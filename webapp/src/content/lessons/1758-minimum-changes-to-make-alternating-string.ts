import type { Lesson } from "../../lib/types";

export const minimumChangesToMakeAlternatingString: Lesson = {
  question: 1758,
  statement:
    "You are given a binary string `s`. In one operation you can choose any index and flip its character (`0` ↔ `1`). Return the minimum number of operations needed to make `s` alternating - no two adjacent characters equal.",
  example: {
    input: "s = \"0100\"",
    output: "1",
    explanation: "Flip the last character: \"0100\" -> \"0101\".",
  },
  tags: ["String", "Counting"],
  approaches: [
    {
      id: "both-patterns",
      name: "Try both patterns",
      tagline: "An alternating string can only start with 0 or 1 - build both and count the differences.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "even = pattern starting with 0:  0101...",
        "odd  = pattern starting with 1:  1010...",
        "diff_even = positions where s[i] != even[i]",
        "diff_odd  = positions where s[i] != odd[i]",
        "return min(diff_even, diff_odd)",
      ],
      code: `def min_operations(s):
    n = len(s)
    even = "".join("0" if i % 2 == 0 else "1" for i in range(n))
    odd = "".join("1" if i % 2 == 0 else "0" for i in range(n))
    diff_even = sum(s[i] != even[i] for i in range(n))
    diff_odd = sum(s[i] != odd[i] for i in range(n))
    return min(diff_even, diff_odd)`,
      steps: [
        {
          title: "Two possible targets",
          body:
            "An alternating string is fully determined by its first character: it is either `0101...` or `1010...`. For `n = 4` the only candidates are `0101` and `1010`.\n\nSo the most literal plan is: measure how far `s` is from each candidate, then keep the smaller distance.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "0", "0"],
              chars: true,
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "candidates", value: "2", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Build target 0101",
          body:
            "The first target places `0` on even indexes and `1` on odd indexes. For `s = 0100` it is `0101`.\n\nEvery position where `s` and this target differ will need exactly one flip.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "0", "0"],
              chars: true,
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "array",
              label: "target even (starts with 0)",
              values: ["0", "1", "0", "1"],
              chars: true,
            },
          ],
        },
        {
          title: "Build target 1010",
          body:
            "The second target is the exact opposite: `1` on even indexes, `0` on odd ones.\n\nAny alternating string is one of these two, so checking both leaves nothing out.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "target even",
              values: ["0", "1", "0", "1"],
              chars: true,
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "array",
              label: "target odd (starts with 1)",
              values: ["1", "0", "1", "0"],
              chars: true,
            },
          ],
        },
        {
          title: "Compare with 0101",
          body:
            "Walk index by index: `0 = 0`, `1 = 1`, `0 = 0`, but `0 ≠ 1` at the last position. Three positions already agree and one does not.\n\n`diff_even = 1`, so a single flip turns `s` into `0101`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "0", "0"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "compare" },
            },
            {
              kind: "array",
              label: "target even",
              values: ["0", "1", "0", "1"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "diff_even", value: "1", state: "found" },
                { name: "flips needed", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Compare with 1010",
          body:
            "Now against the other target: `0 ≠ 1`, `1 ≠ 0`, `0 ≠ 1`, and only `0 = 0` at the end.\n\n`diff_odd = 3` flips would be needed for `1010` - clearly the worse option.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "0", "0"],
              chars: true,
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "found" },
            },
            {
              kind: "array",
              label: "target odd",
              values: ["1", "0", "1", "0"],
              chars: true,
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "diff_odd", value: "3", state: "active" },
                { name: "flips needed", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Keep the smaller count",
          body:
            "`min(1, 3) = 1`: aim for `0101` and flip only the last character.\n\nThis is correct, but it builds two full strings just to discard them - the next approaches avoid that waste.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s → target",
              values: ["0", "1", "0", "0→1"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              caption: "only index 3 changes",
            },
            { kind: "answer", label: "return", value: "1", sub: "min(1, 3)" },
          ],
        },
      ],
    },
    {
      id: "two-state-dp",
      name: "Two-state DP",
      tagline: "Track the cheapest way for the prefix to end in 0 or in 1, and update both states per character.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "dp0 = dp1 = 0        # flips if prefix ends in 0 / 1",
        "for ch in s:",
        "    dp0, dp1 = dp1 + (ch != '0'), dp0 + (ch != '1')",
        "return min(dp0, dp1)",
      ],
      code: `def min_operations(s):
    dp0 = dp1 = 0
    for ch in s:
        dp0, dp1 = dp1 + (ch != "0"), dp0 + (ch != "1")
    return min(dp0, dp1)`,
      steps: [
        {
          title: "State = cost to end in 0 or 1",
          body:
            "`dp0` is the minimum flips so the prefix is alternating and ends in `0`; `dp1` is the same ending in `1`. Before reading anything the prefix is empty, so both cost `0`.\n\nWhen a new character arrives, a prefix ending in `0` can only be extended by `1`, and vice versa.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "0", "0"],
              chars: true,
              caption: "nothing read yet",
            },
            {
              kind: "vars",
              items: [
                { name: "dp0", value: "0" },
                { name: "dp1", value: "0" },
              ],
            },
          ],
        },
        {
          title: "ch = '0' · extend both states",
          body:
            "To end in `0` we extend `dp1`, and the character already is `0`, so `new dp0 = 0 + 0 = 0`. To end in `1` we extend `dp0` and must flip: `new dp1 = 0 + 1 = 1`.\n\nAfter index 0: `dp0 = 0`, `dp1 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "0", "0"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "calc",
              label: "new dp0 = dp1 + (ch ≠ '0')",
              left: "0",
              op: "+",
              right: "0",
              result: "0",
            },
            {
              kind: "calc",
              label: "new dp1 = dp0 + (ch ≠ '1')",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
            { kind: "vars", items: [{ name: "dp0", value: "0" }, { name: "dp1", value: "1" }] },
          ],
        },
        {
          title: "ch = '1' · states swap roles",
          body:
            "Now `ch = '1'`: `new dp0 = dp1 + 1 = 1 + 1 = 2`, while `new dp1 = dp0 + 0 = 0 + 0 = 0`.\n\nEnding in `1` is free so far - the prefix `01` is already alternating.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "0", "0"],
              chars: true,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
            {
              kind: "calc",
              label: "new dp0 = dp1 + (ch ≠ '0')",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
            {
              kind: "calc",
              label: "new dp1 = dp0 + (ch ≠ '1')",
              left: "0",
              op: "+",
              right: "0",
              result: "0",
            },
            { kind: "vars", items: [{ name: "dp0", value: "2" }, { name: "dp1", value: "0" }] },
          ],
        },
        {
          title: "ch = '0' · dp0 drops back to 0",
          body:
            "`new dp0 = dp1 + 0 = 0 + 0 = 0` and `new dp1 = dp0 + 1 = 2 + 1 = 3`.\n\nThe prefix `010` is alternating and ends in `0` for free.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "0", "0"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            {
              kind: "calc",
              label: "new dp0 = dp1 + (ch ≠ '0')",
              left: "0",
              op: "+",
              right: "0",
              result: "0",
            },
            {
              kind: "calc",
              label: "new dp1 = dp0 + (ch ≠ '1')",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
            },
            { kind: "vars", items: [{ name: "dp0", value: "0" }, { name: "dp1", value: "3" }] },
          ],
        },
        {
          title: "ch = '0' · the last character",
          body:
            "`new dp0 = dp1 + 0 = 3 + 0 = 3` and `new dp1 = dp0 + 1 = 0 + 1 = 1`.\n\nEnding in `1` costs 1 - that is exactly the last flip `0 → 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "0", "0"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "ch", index: 3 }],
            },
            {
              kind: "calc",
              label: "new dp0 = dp1 + (ch ≠ '0')",
              left: "3",
              op: "+",
              right: "0",
              result: "3",
            },
            {
              kind: "calc",
              label: "new dp1 = dp0 + (ch ≠ '1')",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
            { kind: "vars", items: [{ name: "dp0", value: "3" }, { name: "dp1", value: "1" }] },
          ],
        },
        {
          title: "Return the cheaper state",
          body:
            "`min(dp0, dp1) = min(3, 1) = 1`.\n\nOne pass, two counters - the same answer as before without building any target string.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "dp0", value: "3", state: "muted" },
                { name: "dp1", value: "1", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "1", sub: "min(3, 1) · O(n) time, O(1) space" },
          ],
        },
      ],
    },
    {
      id: "match-count",
      name: "Count matches once",
      tagline: "Compare s with 0101 only - the flips for 1010 are exactly the positions that matched.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "n = len(s)",
        "matches = count of i where s[i] == str(i % 2)",
        "return min(matches, n - matches)",
      ],
      code: `def min_operations(s):
    n = len(s)
    matches = sum(ch == str(i % 2) for i, ch in enumerate(s))
    return min(matches, n - matches)`,
      steps: [
        {
          title: "One pattern is enough",
          body:
            "Compare `s` with `0101...`: at even indexes the pattern has `0`, at odd indexes `1` - exactly `str(i % 2)`.\n\nEvery position that agrees needs no flip for `0101`. And since `1010` is the opposite pattern, those same positions are exactly the ones that *disagree* with `1010`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "0", "0"],
              chars: true,
            },
            {
              kind: "array",
              label: "pattern str(i % 2)",
              values: ["0", "1", "0", "1"],
              chars: true,
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "matches", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0 · '0' vs '0'",
          body:
            "`i % 2 = 0`, so the pattern character is `'0'`. `s[0] = '0'` equals it - a match, so `matches = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "0", "0"],
              chars: true,
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "pattern",
              values: ["0", "1", "0", "1"],
              chars: true,
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "matches", value: "1", state: "found" }] },
          ],
        },
        {
          title: "i = 1 · '1' vs '1'",
          body:
            "`i % 2 = 1` → pattern `'1'`, and `s[1] = '1'`. Another match: `matches = 2`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "0", "0"],
              chars: true,
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "pattern",
              values: ["0", "1", "0", "1"],
              chars: true,
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "matches", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 2 · '0' vs '0'",
          body:
            "`i % 2 = 0` → `'0'`, matching `s[2] = '0'`. `matches = 3`.\n\nThree positions already agree with `0101`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "0", "0"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "pattern",
              values: ["0", "1", "0", "1"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "matches", value: "3", state: "found" }] },
          ],
        },
        {
          title: "i = 3 · '0' vs '1'",
          body:
            "`i % 2 = 1` → `'1'`, but `s[3] = '0'`. This one disagrees, so `matches` stays `3`.\n\nThat mismatch is exactly the single flip `0100 → 0101`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["0", "1", "0", "0"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "pattern",
              values: ["0", "1", "0", "1"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "matches", value: "3", state: "active" }] },
          ],
        },
        {
          title: "Matches → flips for each target",
          body:
            "For target `0101`: `n - matches = 4 - 3 = 1` flip. For target `1010`: `matches = 3` positions already agree with it, so it needs `3` flips.\n\n`min(3, 1) = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "flips for 0101 = n − matches",
              left: "4",
              op: "−",
              right: "3",
              result: "1",
              verdict: "match",
              verdictText: "the cheaper target",
            },
            {
              kind: "vars",
              items: [
                { name: "flips for 0101", value: "1", state: "found" },
                { name: "flips for 1010", value: "3", state: "muted" },
                { name: "min", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "The answer is `1`: flip the last character and `0100` becomes the alternating string `0101`.\n\nOne pass, constant extra space - optimal, since every character must be read at least once.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["0", "1", "0", "1"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              caption: "alternating - no two neighbours equal",
            },
            { kind: "answer", label: "return", value: "1", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
