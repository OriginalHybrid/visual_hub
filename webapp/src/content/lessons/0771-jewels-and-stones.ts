import type { Lesson } from "../../lib/types";

const JEWELS = ["a", "A"];
const STONES = ["a", "A", "A", "b", "b", "b", "b"];

export const jewelsAndStones: Lesson = {
  question: 771,
  statement:
    "You are given a string `jewels` - each character is a type of stone that counts as a jewel - and a string `stones` with the stones you own. Return how many of your stones are jewels. Letters are case sensitive, so `a` and `A` are different stone types.",
  example: {
    input: 'jewels = "aA", stones = "aAAbbbb"',
    output: "3",
    explanation: 'The stones "a", "A" and "A" are jewels; the four "b"s are not.',
  },
  tags: ["Hash Table", "String"],
  approaches: [
    {
      id: "nested-loops",
      name: "Nested loops",
      tagline: "For every stone, compare it with every jewel. Count each stone at most once.",
      time: "O(m · n)",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for stone in stones:",
        "    for jewel in jewels:",
        "        if stone == jewel:",
        "            count += 1",
        "            break",
        "return count",
      ],
      code: `def num_jewels_in_stones(jewels, stones):
    count = 0
    for stone in stones:
        for jewel in jewels:
            if stone == jewel:
                count += 1
                break
    return count`,
      steps: [
        {
          title: "Two loops over two strings",
          body:
            "The most literal reading of the problem: for every stone, compare it with every jewel. If a comparison succeeds, the stone counts once and the inner loop breaks.\n\nStart with `count = 0`. Here that is 2 jewels × 7 stones = 14 comparisons at most.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "jewels", values: JEWELS, chars: true },
            { kind: "array", label: "stones", values: STONES, chars: true },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "stone 'a' vs jewel 'a'",
          body:
            "The first stone is `'a'` and the first jewel is `'a'`. Compare exactly those two characters: `'a' == 'a'` gives `True`.\n\nThe comparison is computed first - only then can the code decide to count.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "jewels",
              values: JEWELS,
              chars: true,
              states: { 0: "compare" },
              pointers: [{ name: "jewel", index: 0 }],
            },
            {
              kind: "array",
              label: "stones",
              values: STONES,
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "stone", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "stone", value: "'a'" },
                { name: "jewel", value: "'a'" },
                { name: "equal?", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Match → count 0 + 1 = 1",
          body:
            "The comparison was `True`, so `count += 1` runs: `0 + 1 = 1`. Then `break` leaves the inner loop - no need to compare `'a'` with `'A'`.\n\nOnly the matching pair is marked as found.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "jewels", values: JEWELS, chars: true, states: { 0: "found" } },
            {
              kind: "array",
              label: "stones",
              values: STONES,
              chars: true,
              states: { 0: "found" },
              pointers: [{ name: "stone", index: 0 }],
            },
            { kind: "calc", label: "count = count + 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "stone 'A': miss 'a', hit 'A'",
          body:
            "The next stone is `'A'`. Against `'a'`: different - case matters. Against `'A'`: equal.\n\nTwo comparisons, and only the second one matches.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "jewels",
              values: JEWELS,
              chars: true,
              states: { 0: "out", 1: "compare" },
              pointers: [{ name: "jewel", index: 1 }],
            },
            {
              kind: "array",
              label: "stones",
              values: STONES,
              chars: true,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "stone", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "'A' == 'a'", value: "False", state: "muted" },
                { name: "'A' == 'A'", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "count 1 + 1 = 2",
          body:
            "A match again, so the counter grows: `1 + 1 = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: STONES,
              chars: true,
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "stone", index: 1 }],
            },
            { kind: "calc", label: "count = count + 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Third 'A' → count 3",
          body:
            "The third stone is `'A'` again. The scan hits `'A'` in the jewels, so the counter goes `2 + 1 = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "jewels", values: JEWELS, chars: true, states: { 0: "out", 1: "compare" } },
            {
              kind: "array",
              label: "stones",
              values: STONES,
              chars: true,
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "stone", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "'A' == 'A'", value: "True", state: "found" },
                { name: "count", value: "2" },
              ],
            },
            { kind: "calc", label: "count = count + 1", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "'b': both comparisons False",
          body:
            "`'b'` is compared with `'a'` and `'A'` - both give `False` - so the `if` never fires and `count` stays 3.\n\nThe remaining three stones are also `'b'`, so they fail in exactly the same way.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "jewels", values: JEWELS, chars: true, states: { 0: "out", 1: "out" } },
            {
              kind: "array",
              label: "stones",
              values: STONES,
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              pointers: [{ name: "stone", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "'b' == 'a'", value: "False", state: "muted" },
                { name: "'b' == 'A'", value: "False", state: "muted" },
                { name: "count", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Return count = 3",
          body:
            "Every stone has been checked against every jewel, so the outer loop ends and `return count` gives 3.\n\nCorrect - but each of the 7 stones rescanned the jewels. With long strings that product is the cost.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "The cost",
            text: "m stones × n jewels comparisons: for 100,000 stones and 50 jewels that is 5 million character comparisons for one easy question.",
          },
          visual: [
            {
              kind: "array",
              label: "stones",
              values: STONES,
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "out", 5: "out", 6: "out" },
            },
            { kind: "answer", label: "return", value: "3", sub: "'a', 'A', 'A' are jewels" },
          ],
        },
      ],
    },
    {
      id: "count-stones",
      name: "Count the stones",
      tagline: "Tally how many of each stone exist, then let each jewel read its own count.",
      time: "O(m + n)",
      space: "O(n)",
      pseudocode: [
        "counts = {}",
        "for stone in stones:",
        "    counts[stone] = counts.get(stone, 0) + 1",
        "total = 0",
        "for jewel in jewels:",
        "    total += counts.get(jewel, 0)",
        "return total",
      ],
      code: `def num_jewels_in_stones(jewels, stones):
    counts = {}
    for stone in stones:
        counts[stone] = counts.get(stone, 0) + 1
    total = 0
    for jewel in jewels:
        total += counts.get(jewel, 0)
    return total`,
      steps: [
        {
          title: "Tally the stones first",
          body:
            "Flip the work around: instead of asking each stone about every jewel, count how many of each stone exists - one pass - then let each jewel read its own count.\n\n`counts` starts empty; the stones are `aAAbbbb`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "stones", values: STONES, chars: true },
            { kind: "hash", label: "counts", entries: [], emptyHint: "nothing tallied yet" },
          ],
        },
        {
          title: "First stone: 0 + 1 = 1",
          body:
            "`counts.get('a', 0)` is 0 because `'a'` was never seen. Add one and store it back: `counts['a'] = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: STONES,
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "stone", index: 0 }],
            },
            { kind: "hash", label: "counts", entries: [{ key: "a", value: "1", state: "new" }] },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "One pass tallies everything",
          body:
            "The same line runs for every stone: `'A'` twice and `'b'` four times. Final tally: `a → 1`, `A → 2`, `b → 4` - and 1 + 2 + 4 = 7 stones in total.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: STONES,
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1" },
                { key: "A", value: "2" },
                { key: "b", value: "4" },
              ],
            },
            { kind: "vars", items: [{ name: "stones tallied", value: "7" }] },
          ],
        },
        {
          title: "jewel 'a': 0 + 1 = 1",
          body:
            "Now walk the jewels. For `'a'`, look up `counts.get('a', 0)` - it is 1 - and add it: `total = 0 + 1 = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "jewels",
              values: JEWELS,
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "jewel", index: 0 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1", state: "found" },
                { key: "A", value: "2" },
                { key: "b", value: "4" },
              ],
            },
            { kind: "calc", label: "total = total + counts[jewel]", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "jewel 'A': 1 + 2 = 3",
          body:
            "`'A'` appears twice among the stones, so the total grows by 2: `1 + 2 = 3`.\n\nNotice `'b' → 4` is never touched - only jewel types are asked for.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "jewels",
              values: JEWELS,
              chars: true,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "jewel", index: 1 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1" },
                { key: "A", value: "2", state: "found" },
                { key: "b", value: "4", state: "muted" },
              ],
            },
            { kind: "calc", label: "total = total + counts[jewel]", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "Return 3",
          body:
            "Both jewels have been added and the loop ends: `return total` gives 3.\n\nTwo linear passes and a dictionary - but the dictionary remembers all 7 stones even though only 2 jewel types are ever looked up.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why not stop here",
            text: "The tally is O(n) space for the stones. The next approach stores only the jewels - smaller and just as fast.",
          },
          visual: [
            {
              kind: "hash",
              label: "counts (final)",
              entries: [
                { key: "a", value: "1" },
                { key: "A", value: "2" },
                { key: "b", value: "4" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(m + n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "set-membership",
      name: "Set membership",
      tagline: "Put the jewels in a set, then ask it about each stone - one O(1) probe per stone.",
      time: "O(m + n)",
      space: "O(m)",
      pseudocode: [
        "lookup = set(jewels)",
        "total = 0",
        "for stone in stones:",
        "    total += 1 if stone in lookup",
        "return total",
      ],
      code: `def num_jewels_in_stones(jewels, stones):
    lookup = set(jewels)
    return sum(stone in lookup for stone in stones)`,
      steps: [
        {
          title: "Turn the jewels into a set",
          body:
            "A set answers “is X in here?” in O(1) on average - no scanning. `set('aA')` keeps `'a'` and `'A'` as separate entries because case matters; duplicates would simply collapse.\n\nThis is the only preparation needed.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "jewels", values: JEWELS, chars: true, states: { 0: "visited", 1: "visited" } },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "a", value: "jewel", state: "new" },
                { key: "A", value: "jewel", state: "new" },
              ],
            },
          ],
        },
        {
          title: "stone 'a' → in the set → 0 + 1 = 1",
          body:
            "Check the stone against the set: `'a' in lookup` is `True`, which counts as 1: `total = 0 + 1 = 1`.\n\nThe probe happened before the addition - the set row lights up first.",
          pseudoLine: 4,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: STONES,
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "stone", index: 0 }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "a", value: "jewel", state: "found" },
                { key: "A", value: "jewel" },
              ],
            },
            { kind: "calc", label: "total = total + (stone in lookup)", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "stone 'A' → 1 + 1 = 2",
          body:
            "`'A'` is a different entry from `'a'`, and it is in the set too: `total = 1 + 1 = 2`.",
          pseudoLine: 4,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: STONES,
              chars: true,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "stone", index: 1 }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "a", value: "jewel" },
                { key: "A", value: "jewel", state: "found" },
              ],
            },
            { kind: "calc", label: "total = total + (stone in lookup)", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "stone 'A' again → 2 + 1 = 3",
          body:
            "The third stone is `'A'` once more, so it adds another 1: `2 + 1 = 3`.",
          pseudoLine: 4,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: STONES,
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "stone", index: 2 }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "a", value: "jewel" },
                { key: "A", value: "jewel", state: "found" },
              ],
            },
            { kind: "calc", label: "total = total + (stone in lookup)", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "stone 'b' → not in the set → +0",
          body:
            "`'b'` is not a jewel: the membership test is `False`, which counts as 0, so `total` stays `3 + 0 = 3`.",
          pseudoLine: 4,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "stones",
              values: STONES,
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "stone", index: 3 }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "a", value: "jewel", state: "muted" },
                { key: "A", value: "jewel", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "'b' in lookup", value: "False", state: "muted" },
                { name: "total", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "The last three `'b'`s miss as well, the generator is exhausted and `sum` returns 3.\n\nEvery stone costs one set probe instead of a scan over the jewels - O(m + n) time and only the jewels are stored.",
          pseudoLine: 5,
          codeLine: 3,
          note: {
            kind: "tip",
            title: "Why a set beats the string",
            text: "`stone in jewels` rescans the string every time; `stone in lookup` is a single hash probe. Same loop, different data structure.",
          },
          visual: [
            {
              kind: "array",
              label: "stones",
              values: STONES,
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "out", 5: "out", 6: "out" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(m + n) time · O(m) space" },
          ],
        },
      ],
    },
  ],
};
