import type { Lesson } from "../../lib/types";

const S = ["d", "f", "a", "1", "2", "3", "2", "1", "a", "f", "d"];

export const secondLargestDigit: Lesson = {
  question: 1796,
  statement:
    "Given an alphanumeric string `s`, return the second largest numerical digit that appears in `s`, or `-1` if no such digit exists. Repeated occurrences count once: `\"111\"` has no second largest digit.",
  example: {
    input: 's = "dfa12321afd"',
    output: "2",
    explanation: "The digits that appear are 1, 2 and 3 - the largest is 3, so the second largest is 2.",
  },
  tags: ["Hash Table", "String"],
  approaches: [
    {
      id: "collect-sort",
      name: "Collect + sort",
      tagline: "Gather every digit, dedupe, sort descending, take the second one.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "digits = []                     # every digit, repeats kept",
        "for c in s:",
        "    if c.isdigit():",
        "        digits.append(int(c))",
        "unique = sorted(set(digits), reverse=True)",
        "if len(unique) < 2: return -1",
        "return unique[1]",
      ],
      code: `def second_highest(s):
    digits = []
    for c in s:
        if c.isdigit():
            digits.append(int(c))
    unique = sorted(set(digits), reverse=True)
    if len(unique) < 2:
        return -1
    return unique[1]`,
      steps: [
        {
          title: "Scan the string once",
          body:
            "The string mixes letters and digits. Walk it left to right and keep only the characters that pass `c.isdigit()`.\n\n`digits` starts empty - nothing has been collected yet.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              values: S,
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              caption: "letters and digits mixed - only digits matter",
            },
            { kind: "vars", items: [{ name: "digits", value: "[]" }] },
          ],
        },
        {
          title: "First digit: '1' at index 3",
          body:
            "Indexes 0-2 hold `d`, `f`, `a` - `isdigit()` is false for each, so they are skipped. At index 3 the test finally passes: `'1'.isdigit()` is true, so `int('1') = 1` is appended.\n\n`digits` is now `[1]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: S,
              chars: true,
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "array", label: "digits", values: [1], states: { 0: "active" } },
          ],
        },
        {
          title: "Collect the rest: 2, 3, 2, 1",
          body:
            "The remaining digits sit at indexes 4-7: `2`, `3`, `2`, `1`. Repeats are kept for now - the list does not care that 2 and 1 were already there.\n\nFinal list: `[1, 2, 3, 2, 1]` - five entries, but only three distinct values.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              values: S,
              chars: true,
              states: {
                0: "muted",
                1: "muted",
                2: "muted",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
                7: "visited",
                8: "muted",
                9: "muted",
                10: "muted",
              },
            },
            { kind: "array", label: "digits", values: [1, 2, 3, 2, 1] },
          ],
        },
        {
          title: "Dedupe: set → {1, 2, 3}",
          body:
            "`set(digits)` throws away the repeated 2 and 1. What remains is exactly the set of digit values that appear in the string.\n\nOrder is meaningless inside a set - which is why a sort comes next.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "set(digits)",
              entries: [
                { key: "1", value: "digit" },
                { key: "2", value: "digit" },
                { key: "3", value: "digit" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "distinct", value: "3" },
                { name: "duplicates dropped", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Sort descending: [3, 2, 1]",
          body:
            "`sorted(..., reverse=True)` puts the largest value first. Index 0 is the largest digit (3) and index 1 is the second largest (2).\n\nThe answer is already visible - the rest is just index bookkeeping.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "unique",
              values: [3, 2, 1],
              states: { 0: "active" },
              caption: "largest → smallest",
            },
          ],
        },
        {
          title: "Guard: len(unique) = 3 ≥ 2",
          body:
            "Before indexing, the code checks `len(unique) < 2`. With three distinct digits that is false, so we do **not** return -1.\n\nHad the string been `\"abc\"` or `\"1111\"`, the set would hold 0 or 1 values and the guard would fire.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "unique", values: [3, 2, 1] },
            {
              kind: "vars",
              items: [
                { name: "len(unique)", value: "3" },
                { name: "len < 2?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return unique[1] = 2",
          body:
            "Index 1 of the sorted array is 2 - the second largest distinct digit.\n\nThis approach is correct and short, but it sorts everything just to read two positions. The next approach avoids the sort entirely.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "unique",
              values: [3, 2, 1],
              states: { 0: "muted", 1: "found", 2: "muted" },
            },
            { kind: "answer", label: "return", value: "2", sub: "unique[1] - second largest distinct digit" },
          ],
        },
      ],
    },
    {
      id: "set-countdown",
      name: "Set + countdown",
      tagline: "Remember the digits once, then walk down from 9 until two distinct ones appear.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "seen = set()",
        "for c in s:",
        "    if c.isdigit():",
        "        seen.add(int(c))",
        "found = 0",
        "for d from 9 down to 0:",
        "    if d in seen:",
        "        found += 1",
        "        if found == 2: return d",
        "return -1",
      ],
      code: `def second_highest(s):
    seen = set()
    for c in s:
        if c.isdigit():
            seen.add(int(c))
    found = 0
    for d in range(9, -1, -1):
        if d in seen:
            found += 1
            if found == 2:
                return d
    return -1`,
      steps: [
        {
          title: "Build the set of digits",
          body:
            "First pass only: every digit character is converted and dropped into a set, so repeats collapse automatically.\n\n`seen` starts empty - we have not looked at any character yet.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              values: S,
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "no digits yet" },
          ],
        },
        {
          title: "Digits found: 1, 2 and 3",
          body:
            "After the full scan `seen = {1, 2, 3}`. The repeated 2 and 1 are stored once - a set keeps no duplicates.\n\nFrom here on the string itself is irrelevant; only membership in `seen` matters.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: S,
              chars: true,
              states: {
                0: "muted",
                1: "muted",
                2: "muted",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
                7: "visited",
                8: "muted",
                9: "muted",
                10: "muted",
              },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "digit", state: "new" },
                { key: "2", value: "digit", state: "new" },
                { key: "3", value: "digit", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Start the countdown: d = 9",
          body:
            "The largest digit is the first value we meet walking down from 9. Start the probe at `d = 9`.\n\n`found` counts how many distinct digits the countdown has hit so far - the second hit is the answer.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "d", value: "9" }, { name: "found", value: "0" }] },
          ],
        },
        {
          title: "9 down to 4: six misses",
          body:
            "Each check `d in seen` is one hash lookup. For `d = 9, 8, 7, 6, 5, 4` the answer is no - the set only holds 1, 2 and 3.\n\nNo hit, so `found` stays 0 and the countdown continues.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "digit" },
                { key: "2", value: "digit" },
                { key: "3", value: "digit" },
              ],
            },
            { kind: "vars", items: [{ name: "9..4 in seen?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: "d = 3: first hit",
          body:
            "`3 in seen` is true - 3 is the largest digit in the string.\n\nBecause it is the **first** hit, `found` is about to become 1, not 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "digit" },
                { key: "2", value: "digit" },
                { key: "3", value: "digit", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "d", value: "3" }, { name: "3 in seen?", value: "yes" }] },
          ],
        },
        {
          title: "found = 1, keep going",
          body:
            "`found += 1` makes 1. The check `found == 2` is false, so the loop continues to `d = 2`.\n\nThe largest digit was consumed; now we are waiting for the next hit.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "found", value: "1", state: "active" },
                { name: "found == 2?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "d = 2: second hit",
          body:
            "`2 in seen` is true as well. This is the next distinct digit below the maximum - exactly the value the problem asks for.\n\n`found` will become 2, which triggers the return.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "1", value: "digit" },
                { key: "2", value: "digit", state: "found" },
                { key: "3", value: "digit" },
              ],
            },
            { kind: "vars", items: [{ name: "d", value: "2" }, { name: "2 in seen?", value: "yes" }] },
          ],
        },
        {
          title: "found = 2",
          body:
            "`found += 1` makes 2. Now the inner check `found == 2` is true, so the very next line returns `d = 2`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "found", value: "2", state: "found" },
                { name: "found == 2?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return d = 2",
          body:
            "The second hit while counting down is returned: 2.\n\nIf fewer than two distinct digits existed, the countdown would fall off the bottom and the final `return -1` would answer instead.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "second distinct digit seen counting down from 9" },
          ],
        },
      ],
    },
    {
      id: "two-trackers",
      name: "One pass, two trackers",
      tagline: "Keep the best and the runner-up as you scan - each digit is compared once.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "first = second = -1",
        "for c in s:",
        "    if not c.isdigit():",
        "        continue",
        "    d = int(c)",
        "    if d > first:",
        "        first, second = d, first",
        "    elif first > d > second:",
        "        second = d",
        "return second",
      ],
      code: `def second_highest(s):
    first = second = -1
    for c in s:
        if not c.isdigit():
            continue
        d = int(c)
        if d > first:
            first, second = d, first
        elif first > d > second:
            second = d
    return second`,
      steps: [
        {
          title: "Two trackers: first and second",
          body:
            "Instead of storing digits and sorting later, keep only the two values that matter: `first` is the largest digit seen so far, `second` is the runner-up.\n\nBoth start at -1, which means \"no digit seen yet\". The invariant: `first > second` (strictly, because duplicates must not occupy both slots).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              values: S,
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [{ name: "first", value: "-1" }, { name: "second", value: "-1" }],
            },
          ],
        },
        {
          title: "Skip d, f, a: not digits",
          body:
            "The first three characters fail `c.isdigit()`, so `continue` jumps straight to the next iteration - no conversion, no comparison.\n\nBoth trackers stay at -1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: S,
              chars: true,
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [{ name: "first", value: "-1" }, { name: "second", value: "-1" }],
            },
          ],
        },
        {
          title: "Digit 1: is 1 > first(-1)?",
          body:
            "The first digit is 1. Before changing anything, compute the comparison: `1 > -1` is true.\n\nNothing has been updated yet - the next step acts on this result.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: S,
              chars: true,
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "1" },
                { name: "first", value: "-1" },
                { name: "1 > -1?", value: "yes", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Promote: first = 1, second = -1",
          body:
            "A new maximum: the old `first` (-1) slides into `second` and 1 becomes `first`.\n\n`first = 1`, `second = -1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: S,
              chars: true,
              states: { 3: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "1", state: "found" },
                { name: "second", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "Digit 2: is 2 > first(1)?",
          body:
            "Next digit is 2. Compute `2 > 1` - true again. It would beat the current maximum.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: S,
              chars: true,
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "2" },
                { name: "first", value: "1" },
                { name: "2 > 1?", value: "yes", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Promote: first = 2, second = 1",
          body:
            "The old maximum 1 is not lost - it becomes the runner-up: `first = 2`, `second = 1`.\n\nThis is why the second largest comes for free: every promotion demotes the previous best.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: S,
              chars: true,
              states: { 3: "visited", 4: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "2", state: "found" },
                { name: "second", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Digit 3: is 3 > first(2)?",
          body: "Next digit 3: `3 > 2` is true. One more promotion is coming.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: S,
              chars: true,
              states: { 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "vars",
              items: [
                { name: "d", value: "3" },
                { name: "first", value: "2" },
                { name: "3 > 2?", value: "yes", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Promote: first = 3, second = 2",
          body:
            "Old first 2 becomes second, 3 becomes first.\n\nWe have now seen the largest digit - everything left can only change `second`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: S,
              chars: true,
              states: { 3: "visited", 4: "visited", 5: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "3", state: "found" },
                { name: "second", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Digit 2 again: no promotion",
          body:
            "The next digit is 2 again. `2 > first(3)` is false, so the `elif` is evaluated: `first > d > second` means `3 > 2 > 2`.\n\nThe last part, `2 > 2`, is false - a digit equal to `second` must not be stored twice. Nothing changes.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: S,
              chars: true,
              states: { 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "vars",
              items: [
                { name: "2 > 3?", value: "no", state: "muted" },
                { name: "3 > 2 > 2?", value: "no", state: "muted" },
                { name: "second", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Digit 1: still nothing",
          body:
            "Same checks for 1: `1 > 3` is false, and `3 > 1 > 2` is false because `1 > 2` fails.\n\nBoth trackers are final: `first = 3`, `second = 2`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: S,
              chars: true,
              states: { 7: "active" },
              pointers: [{ name: "i", index: 7 }],
            },
            {
              kind: "vars",
              items: [
                { name: "1 > 3?", value: "no", state: "muted" },
                { name: "3 > 1 > 2?", value: "no", state: "muted" },
                { name: "second", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return second = 2",
          body:
            "One pass, no storage: return the runner-up, 2.\n\nEach digit caused a constant number of comparisons, so the whole scan is O(n) time and O(1) space - the expected interview answer.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              values: S,
              chars: true,
              states: {
                0: "muted",
                1: "muted",
                2: "muted",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
                7: "visited",
                8: "muted",
                9: "muted",
                10: "muted",
              },
            },
            { kind: "answer", label: "return", value: "2", sub: "second = the runner-up among distinct digits" },
          ],
        },
      ],
    },
  ],
};
