import type { Lesson } from "../../lib/types";

export const checkIfAllCharactersHaveEqualOccurrences: Lesson = {
  question: 1941,
  statement:
    "A string is good if every character that appears in it appears the same number of times. Given a string `s`, return `true` if `s` is good, otherwise return `false`.",
  example: {
    input: 's = "abacbc"',
    output: "true",
    explanation: "a, b and c each appear exactly 2 times.",
  },
  tags: ["Hash Table", "String", "Counting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every index, recount its character and compare with the first character's count.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for i from 0 to n-1:",
        "    count = occurrences of s[i] in s",
        "    if count != occurrences of s[0] in s:",
        "        return False",
        "return True",
      ],
      code: `def are_occurrences_equal(s):
    for i in range(len(s)):
        count = s.count(s[i])
        if count != s.count(s[0]):
            return False
    return True`,
      steps: [
        {
          title: "Check every index",
          body:
            "A string is good when every character appears the same number of times. The most literal test: walk every index `i`, count how often `s[i]` appears, and compare it with the count of `s[0]`.\n\nIf any count differs, stop and return `False`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "c", "b", "c"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "n", value: "6" }, { name: "i", value: "0" }] },
          ],
        },
        {
          title: "i = 0: count 'a'",
          body:
            "`s[0] = 'a'` appears at indexes 0 and 2, so `count = 2`.\n\nBoth `a` cells light up - that is the whole recount, done by `s.count`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "c", "b", "c"],
              chars: true,
              states: { 0: "found", 2: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "Compare: 2 − 2 = 0",
          body:
            "The baseline is `s.count(s[0]) = 2` as well. Subtracting gives 0, so the counts agree.\n\nA non-zero difference would return `False` immediately.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "c", "b", "c"],
              chars: true,
              states: { 0: "found", 2: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              label: "count − baseline",
              left: "2",
              op: "−",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "same count as s[0]",
            },
          ],
        },
        {
          title: "i = 1: count 'b'",
          body: "`b` appears at indexes 1 and 4 - again `count = 2`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "c", "b", "c"],
              chars: true,
              states: { 1: "found", 4: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "2 − 2 = 0 again",
          body: "The baseline is still 2, so the difference is 0 - nothing to stop for.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "c", "b", "c"],
              chars: true,
              states: { 1: "found", 4: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              label: "count − baseline",
              left: "2",
              op: "−",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "same count as s[0]",
            },
          ],
        },
        {
          title: "i = 3: count 'c'",
          body:
            "Index 2 is `a` again (already 2), so jump to the first `c` at index 3. `c` appears at 3 and 5: `count = 2`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "c", "b", "c"],
              chars: true,
              states: { 2: "muted", 3: "found", 5: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "2 − 2 = 0 for 'c'",
          body: "Every character has the same count, so the loop keeps passing its check.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "c", "b", "c"],
              chars: true,
              states: { 3: "found", 5: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "calc",
              label: "count − baseline",
              left: "2",
              op: "−",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "same count as s[0]",
            },
          ],
        },
        {
          title: "No mismatch → return True",
          body:
            "The loop finishes without ever returning `False`, so `s` is good: return `True`.\n\nFor contrast, `s = \"aaabb\"` has counts `a = 3` and `b = 2` - the difference 1 would return `False`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "c", "b", "c"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "every character appears 2 times" },
          ],
        },
      ],
    },
    {
      id: "count-map",
      name: "Count map",
      tagline: "Count each character once in a dict, then check that every stored count is the same.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "counts = {}",
        "for ch in s:",
        "    counts[ch] = counts.get(ch, 0) + 1",
        "expected = counts[s[0]]",
        "for count in counts.values():",
        "    if count != expected:",
        "        return False",
        "return True",
      ],
      code: `def are_occurrences_equal(s):
    counts = {}
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1
    expected = counts[s[0]]
    for count in counts.values():
        if count != expected:
            return False
    return True`,
      steps: [
        {
          title: "Start an empty count map",
          body:
            "One pass over `s` is enough to learn every frequency: `counts[ch]` stores how often `ch` has been seen so far.\n\nStart with an empty dict and the first character in focus.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "c", "b", "c"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "hash", label: "counts", entries: [], emptyHint: "no counts yet" },
          ],
        },
        {
          title: "ch = 'a' → a: 1",
          body:
            "`counts.get('a', 0)` finds nothing, so it returns the default 0. Add 1 and store `a: 1`.\n\nThe first row of the map appears.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "c", "b", "c"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "hash", label: "counts", entries: [{ key: "a", value: "1", state: "new" }] },
            {
              kind: "calc",
              label: "counts.get('a', 0) + 1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "ch = 'b' → b: 1",
          body: "`b` is new too: `0 + 1 = 1`. The map now has two rows.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "c", "b", "c"],
              chars: true,
              states: { 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "counts.get('b', 0) + 1",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "ch = 'a' again → a: 2",
          body:
            "This time `counts.get('a', 0)` returns the stored 1. Increment it: `1 + 1 = 2`.\n\nThe `a` row updates in place - no new row.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "c", "b", "c"],
              chars: true,
              states: { 0: "visited", 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "2", state: "new" },
                { key: "b", value: "1" },
              ],
            },
            {
              kind: "calc",
              label: "counts.get('a', 0) + 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
            },
          ],
        },
        {
          title: "ch = 'c' → c: 1",
          body: "A brand-new character: `0 + 1 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "c", "b", "c"],
              chars: true,
              states: { 3: "active" },
              pointers: [{ name: "ch", index: 3 }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "2" },
                { key: "b", value: "1" },
                { key: "c", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Finish the string",
          body:
            "The last two characters are `b` at index 4 and `c` at index 5 - each goes from 1 to 2.\n\nEvery character now has count 2: `a: 2, b: 2, c: 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "c", "b", "c"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "2" },
                { key: "b", value: "2" },
                { key: "c", value: "2" },
              ],
            },
          ],
        },
        {
          title: "expected = counts['a'] = 2",
          body:
            "Pick the first stored count as the reference: `expected = 2`.\n\nNow every value in the map will be compared against it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "2", state: "active" },
                { key: "b", value: "2" },
                { key: "c", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "expected", value: "2" }] },
          ],
        },
        {
          title: "Compare every value: 2 − 2 = 0",
          body: "Each count equals the reference, so each difference is 0 and the check never returns `False`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "2", state: "found" },
                { key: "b", value: "2", state: "found" },
                { key: "c", value: "2", state: "found" },
              ],
            },
            {
              kind: "calc",
              label: "count − expected",
              left: "2",
              op: "−",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "every value matches",
            },
          ],
        },
        {
          title: "All counts equal → True",
          body:
            "The loop over `counts.values()` ends without a mismatch, so return `True`.\n\nOnly one pass over the string and one pass over the map: O(n) time.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "2", state: "found" },
                { key: "b", value: "2", state: "found" },
                { key: "c", value: "2", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "all counts are 2" },
          ],
        },
      ],
    },
    {
      id: "counter",
      name: "Counter one-liner",
      tagline: "Counter tallies the string, then a set collapses the counts - one distinct value means good.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "counts = Counter(s)          # char -> frequency",
        "distinct = set(counts.values())",
        "return len(distinct) == 1",
      ],
      code: `from collections import Counter

def are_occurrences_equal(s):
    counts = Counter(s)
    return len(set(counts.values())) == 1`,
      steps: [
        {
          title: "Counter counts in one pass",
          body:
            "`Counter(s)` is a dict subclass that tallies each character as it walks the string: `{'a': 2, 'b': 2, 'c': 2}`.\n\nThat is the whole counting phase, with no manual `get`/increment.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "b", "a", "c", "b", "c"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "2" },
                { key: "b", value: "2" },
                { key: "c", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Read the values: 2, 2, 2",
          body: "`counts.values()` gives one number per distinct character: `2, 2, 2`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "2", state: "active" },
                { key: "b", value: "2", state: "active" },
                { key: "c", value: "2", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "counts.values()", value: "2, 2, 2" }] },
          ],
        },
        {
          title: "set(...) keeps distinct counts",
          body:
            "A set drops duplicates, so `set(counts.values())` collapses `2, 2, 2` into `{2}` - the distinct frequencies.\n\nIf the string were `\"aaabb\"`, the counts `3, 2` would give `{2, 3}`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "distinct counts",
              entries: [{ key: "2", value: "only value", state: "found" }],
            },
            { kind: "vars", items: [{ name: "distinct", value: "{2}" }, { name: "len", value: "1" }] },
          ],
        },
        {
          title: "len(distinct) = 1 → compare",
          body:
            "Exactly one distinct frequency is left. Compare it with 1: `1 − 1 = 0`, so the condition holds.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "len(distinct) vs 1",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "exactly one distinct count",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "All characters share the same frequency, so `s` is good: return `True`.\n\nTime O(n) to count, space O(1) because the alphabet is fixed at 26 letters.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "2", state: "found" },
                { key: "b", value: "2", state: "found" },
                { key: "c", value: "2", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "one distinct count" },
          ],
        },
      ],
    },
  ],
};
