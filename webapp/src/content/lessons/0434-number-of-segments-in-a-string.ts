import type { Lesson } from "../../lib/types";

export const numberOfSegmentsInAString: Lesson = {
  question: 434,
  statement:
    'Given a string `s`, return the number of segments in it. A segment is a contiguous run of non-space characters, so `"Hello, my name is John"` contains 5 segments.',
  example: {
    input: 's = "Hello, my name is John"',
    output: "5",
    explanation: 'The segments are "Hello,", "my", "name", "is" and "John".',
  },
  tags: ["String"],
  approaches: [
    {
      id: "split",
      name: "split()",
      tagline: "Let Python split on whitespace and count the pieces.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "parts = s.split()      # any run of whitespace is one cut",
        "return len(parts)",
      ],
      code: `def count_segments(s):
    return len(s.split())`,
      steps: [
        {
          title: "One call: s.split()",
          body:
            "Python's `split()` with no argument scans the string and cuts at **every run of whitespace**, dropping empty pieces at the ends. It is the most literal translation of “count the words”.\n\nLook at the spaces first - they are the only separators in `s`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["H", "e", "l", "l", "o", ",", " ", "m", "y", " ", "n", "a", "m", "e", " ", "i", "s", " ", "J", "o", "h", "n"],
              states: { 6: "muted", 9: "muted", 14: "muted", 17: "muted" },
              caption: "spaces at 6, 9, 14, 17 - four cuts",
            },
          ],
        },
        {
          title: "Five pieces come out",
          body:
            "Four separators create five pieces: `[\"Hello,\", \"my\", \"name\", \"is\", \"John\"]`.\n\nLeading, trailing or doubled spaces would simply produce no empty pieces - `split()` hides all of that.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["Hello,", "my", "name", "is", "John"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "len(parts)", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Edge cases vanish for free",
          body:
            "Because empty pieces are skipped, `\"  a  b  \"` also splits into `[\"a\", \"b\"]` - two segments, not five. That is convenient.\n\nThe catch: `split()` treats tabs and newlines as separators too, while LeetCode only guarantees spaces. A different input could behave differently from the problem statement.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: '"  a  b  "',
              chars: true,
              values: [" ", " ", "a", " ", " ", "b", " ", " "],
              states: { 0: "muted", 1: "muted", 3: "muted", 4: "muted", 6: "muted", 7: "muted" },
            },
            { kind: "array", label: "parts", values: ["a", "b"], states: { 0: "found", 1: "found" } },
            { kind: "vars", items: [{ name: "segments", value: "2" }] },
          ],
        },
        {
          title: "Return len(parts) = 5",
          body:
            "`len` of the list is 5, so `count_segments` returns 5. One line of real work - the tradeoff is that `split()` builds the whole list of pieces in memory.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            { kind: "answer", label: "return", value: "5", sub: "len([...]) = 5 · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "split-filter",
      name: "split(' ') + filter",
      tagline: "Cut at literal spaces, then drop the empty pieces that runs of spaces create.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stripped = s.strip()            # drop outer spaces",
        "parts = stripped.split(' ')    # cut at every single space",
        "words = [p for p in parts if p]",
        "return len(words)",
      ],
      code: `def count_segments(s):
    parts = s.strip().split(' ')
    return len([p for p in parts if p])`,
      steps: [
        {
          title: "strip() removes outer spaces",
          body:
            "`strip()` trims spaces from both ends first. Here `s` starts with `H` and ends with `n`, so nothing is removed - but `\"  hi  \"` would become `\"hi\"`.\n\nEverything between the ends is left untouched.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["H", "e", "l", "l", "o", ",", " ", "m", "y", " ", "n", "a", "m", "e", " ", "i", "s", " ", "J", "o", "h", "n"],
              states: { 0: "active", 21: "active" },
              pointers: [
                { name: "first", index: 0 },
                { name: "last", index: 21, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "stripped", value: "unchanged" }] },
          ],
        },
        {
          title: "split(' ') cuts at every single space",
          body:
            "An explicit separator changes the rules: **each** space is a cut, even when two sit next to each other. Here the four spaces are isolated, so we get the same five pieces.\n\nConsecutive spaces would now leave empty strings between them.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["Hello,", "my", "name", "is", "John"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
            },
            { kind: "vars", items: [{ name: "pieces", value: "5" }] },
          ],
        },
        {
          title: "Filter: keep only non-empty pieces",
          body:
            "The list comprehension keeps a piece only when it is truthy - that is, not `\"\"`. Every piece here has at least one character, so all five survive.\n\n`len(words) = 5`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "pieces → kept?",
              entries: [
                { key: "Hello,", value: "kept", state: "found" },
                { key: "my", value: "kept", state: "found" },
                { key: "name", value: "kept", state: "found" },
                { key: "is", value: "kept", state: "found" },
                { key: "John", value: "kept", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "len(words)", value: "5" }] },
          ],
        },
        {
          title: "Why the filter? doubled spaces",
          body:
            "On `\"a  b\"`, `split(' ')` produces `[\"a\", \"\", \"b\"]` - three pieces for two words, because the double space creates an empty one.\n\nThe filter drops it: `3 pieces → 2 words`. This is the exact case `split()` handled for free.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "parts",
              values: ["a", "", "b"],
              states: { 0: "active", 1: "out", 2: "active" },
              caption: "the middle piece is empty",
            },
            {
              kind: "calc",
              label: "pieces kept",
              left: "3",
              op: "−",
              right: "1 empty",
              result: "2",
            },
          ],
        },
        {
          title: "Return 5",
          body:
            "Same answer as `split()`, with the separator rules made explicit. For the canonical example the extra machinery changes nothing - it only matters on messy whitespace.",
          pseudoLine: 4,
          codeLine: 3,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "five non-empty pieces" }],
        },
      ],
    },
    {
      id: "boundary-count",
      name: "Single pass boundary count",
      tagline: "Count where segments end instead of collecting them: a space after a non-space, plus the string end.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count = 1 if s and s[-1] != ' ' else 0    # last segment ends at the end",
        "for i in 1..len(s)-1:",
        "    if s[i] == ' ' and s[i-1] != ' ':",
        "        count += 1                     # a segment just ended",
        "return count",
      ],
      code: `def count_segments(s):
    count = int(len(s) > 0 and s[-1] != ' ')
    for i in range(1, len(s)):
        if s[i] == ' ' and s[i-1] != ' ':
            count += 1
    return count`,
      steps: [
        {
          title: "A segment ends at a space or the end",
          body:
            "Every segment is followed by either a space or the end of the string. So instead of finding starts, we can count **ends**.\n\nThe last character is `n`, not a space, so the final segment `John` ends at the string end and `count` starts at `int(True) = 1`. An empty string or one ending in a space would start at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["H", "e", "l", "l", "o", ",", " ", "m", "y", " ", "n", "a", "m", "e", " ", "i", "s", " ", "J", "o", "h", "n"],
              states: { 21: "found" },
              pointers: [{ name: "last", index: 21, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "s[-1]", value: "'n'" },
                { name: "s[-1] != ' '", value: "True", state: "found" },
                { name: "count", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 6: ',' then ' ' → boundary",
          body:
            "The loop checks every adjacent pair. First compute both halves: `s[6] == ' '` is True, and `s[5] = ','` is not a space, so `s[i-1] != ' '` is True too.\n\nOnly when both hold does a segment end - `Hello,` just finished. Then `count` grows: `1 + 1 = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["H", "e", "l", "l", "o", ",", " ", "m", "y", " ", "n", "a", "m", "e", " ", "i", "s", " ", "J", "o", "h", "n"],
              states: { 5: "compare", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "vars",
              items: [
                { name: "s[i]", value: "' '" },
                { name: "s[i-1]", value: "','" },
                { name: "s[i] == ' ' and s[i-1] != ' '", value: "True", state: "found" },
              ],
            },
            { kind: "calc", label: "count", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "i = 9: 'y' then ' ' → count 3",
          body:
            "Same computation at the next space: `s[9] == ' '` is True and `s[8] = 'y'` is not a space, so `my` just ended.\n\n`count = 2 + 1 = 3`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["H", "e", "l", "l", "o", ",", " ", "m", "y", " ", "n", "a", "m", "e", " ", "i", "s", " ", "J", "o", "h", "n"],
              states: { 8: "compare", 9: "active" },
              pointers: [{ name: "i", index: 9 }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdictText: "s[9] == ' ' and s[8] != ' '",
            },
          ],
        },
        {
          title: "i = 14: 'e' then ' ' → count 4",
          body:
            "At index 14 the space follows `e`, the last letter of `name`, so the pair is (`' '`, `'e'`) - a boundary again.\n\n`count = 3 + 1 = 4`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["H", "e", "l", "l", "o", ",", " ", "m", "y", " ", "n", "a", "m", "e", " ", "i", "s", " ", "J", "o", "h", "n"],
              states: { 13: "compare", 14: "active" },
              pointers: [{ name: "i", index: 14 }],
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdictText: "s[14] == ' ' and s[13] != ' '",
            },
          ],
        },
        {
          title: "i = 17: 's' then ' ' → count 5",
          body:
            "One more boundary: the space at 17 follows the `s` of `is`.\n\n`count = 4 + 1 = 5`. Every other index fails one half of the test: inside a word `s[i]` is not a space, and right after a space `s[i-1]` is one.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["H", "e", "l", "l", "o", ",", " ", "m", "y", " ", "n", "a", "m", "e", " ", "i", "s", " ", "J", "o", "h", "n"],
              states: { 16: "compare", 17: "active" },
              pointers: [{ name: "i", index: 17 }],
            },
            {
              kind: "calc",
              left: "4",
              op: "+",
              right: "1",
              result: "5",
              verdictText: "s[17] == ' ' and s[16] != ' '",
            },
          ],
        },
        {
          title: "Return count = 5",
          body:
            "The loop ends and `count = 5` - four spaces that follow letters, plus the end of the string.\n\nOne pass, one integer of state: this is the O(1)-space answer.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["H", "e", "l", "l", "o", ",", " ", "m", "y", " ", "n", "a", "m", "e", " ", "i", "s", " ", "J", "o", "h", "n"],
              states: { 6: "found", 9: "found", 14: "found", 17: "found" },
              caption: "four boundaries inside + the string end",
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
