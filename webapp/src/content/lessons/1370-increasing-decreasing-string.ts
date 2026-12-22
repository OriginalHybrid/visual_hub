import type { Lesson } from "../../lib/types";

const ALPHABET = [..."abcdefghijklmnopqrstuvwxyz"];
/** A 26-slot count array whose first entries are given and the rest are zero. */
const buckets = (head: number[]): number[] => [...head, ...Array(26 - head.length).fill(0)];

export const increasingDecreasingString: Lesson = {
  question: 1370,
  statement:
    "Given a string `s`, reorder it by sweeping: append the smallest unused character, then the smallest unused character greater than the last appended one, and so on; when no larger character remains, do the same walk downward starting from the largest. Repeat the two sweeps until every character is used, and return the reordered string.",
  example: {
    input: 's = "aaaabbbbcccc"',
    output: '"abccbaabccba"',
    explanation:
      "The first upward sweep emits a, b, c; the downward sweep emits c, b, a; two more sweeps consume the remaining copies.",
  },
  tags: ["Hash Table", "String", "Counting Sort", "Sorting"],
  approaches: [
    {
      id: "sorted-list-sweeps",
      name: "Sorted list sweeps",
      tagline: "Keep the unused letters in a sorted list and alternate one-of-each sweeps until it is empty.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "remaining = sorted(s)",
        "result = []",
        "up = True",
        "while remaining:",
        "    chars = one of each distinct char, in up or down order",
        "    for c in chars:",
        "        result.append(c)",
        "        remaining.remove(c)",
        "    up = not up",
        'return "".join(result)',
      ],
      code: `def sort_string(s):
    remaining = sorted(s)
    result = []
    up = True
    while remaining:
        chars = sorted(set(remaining), reverse=not up)
        for c in chars:
            result.append(c)
            remaining.remove(c)
        up = not up
    return "".join(result)`,
      steps: [
        {
          title: "A sorted bag of letters",
          body:
            "All twelve letters of `s` go into `remaining`, sorted: four `a`, four `b`, four `c`. `up = True` means the first sweep climbs from the smallest letter to the largest.\n\nA sweep never picks two copies of the same letter - it walks the distinct letters in the current direction, one copy each.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "remaining",
              chars: true,
              values: ["a", "a", "a", "a", "b", "b", "b", "b", "c", "c", "c", "c"],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "4" },
                { key: "b", value: "4" },
                { key: "c", value: "4" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "up", value: "True" },
                { name: "result", value: '""' },
              ],
            },
          ],
        },
        {
          title: "Up sweep: a, b, c",
          body:
            "Before touching anything, compute the sweep: `sorted(set(remaining))` with `reverse=False` gives `['a', 'b', 'c']`.\n\nThose are the only distinct letters in the bag, and each will be emitted exactly once this sweep.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "remaining",
              chars: true,
              values: ["a", "a", "a", "a", "b", "b", "b", "b", "c", "c", "c", "c"],
              states: { 0: "active", 4: "active", 8: "active" },
            },
            {
              kind: "hash",
              label: "distinct, ascending",
              entries: [
                { key: "a", value: "4", state: "active" },
                { key: "b", value: "4", state: "active" },
                { key: "c", value: "4", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "direction", value: "up" },
                { name: "sweep", value: "a → b → c" },
              ],
            },
          ],
        },
        {
          title: "Emit one of each",
          body:
            "For each letter of the sweep: append it to `result` and remove one copy from `remaining`. After `a`, `b`, `c` the result is `\"abc\"` and every count is `4 − 1 = 3`.\n\nNine letters remain, so the outer loop runs again.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "remaining",
              chars: true,
              values: ["a", "a", "a", "b", "b", "b", "c", "c", "c"],
              states: { 0: "found", 3: "found", 6: "found" },
            },
            { kind: "calc", label: "count['a']", left: "4", op: "−", right: "1", result: "3" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "3", state: "new" },
                { key: "b", value: "3", state: "new" },
                { key: "c", value: "3", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: '"abc"' }] },
          ],
        },
        {
          title: "Nothing above c → flip",
          body:
            "The upward walk stopped on `c`: no unused letter is greater. So `up` becomes `False` and the next sweep starts from the largest letter instead.\n\nThe direction flips at the end of every sweep - that alternation is what makes the output zig-zag.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "3" },
                { key: "b", value: "3" },
                { key: "c", value: "3" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "up", value: "False", state: "active" },
                { name: "result", value: '"abc"' },
              ],
            },
          ],
        },
        {
          title: "Down sweep: c, b, a",
          body:
            "Same computation, now with `reverse=True`: `sorted(set(remaining), reverse=True)` is `['c', 'b', 'a']`.\n\nThe bag holds three of each, so the descending walk visits every distinct letter again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "remaining",
              chars: true,
              values: ["a", "a", "a", "b", "b", "b", "c", "c", "c"],
              states: { 0: "compare", 3: "compare", 8: "active" },
            },
            {
              kind: "hash",
              label: "distinct, descending",
              entries: [
                { key: "c", value: "3", state: "active" },
                { key: "b", value: "3", state: "active" },
                { key: "a", value: "3", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "direction", value: "down" },
                { name: "sweep", value: "c → b → a" },
              ],
            },
          ],
        },
        {
          title: "Emit c, b, a",
          body:
            "Append and remove again: `result` becomes `\"abccba\"` and every count drops by `3 − 1 = 2`.\n\nSix letters left - exactly two of each.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "remaining",
              chars: true,
              values: ["a", "a", "b", "b", "c", "c"],
              states: { 0: "found", 2: "found", 4: "found" },
            },
            { kind: "calc", label: "count['c']", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "2", state: "new" },
                { key: "b", value: "2", state: "new" },
                { key: "c", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: '"abccba"' }] },
          ],
        },
        {
          title: "Up again: a, b, c",
          body:
            "The down sweep is exhausted too, so `up` flips back to `True`. The distinct letters are still `a`, `b`, `c` - now two copies of each remain.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "remaining",
              chars: true,
              values: ["a", "a", "b", "b", "c", "c"],
              states: { 0: "active", 2: "active", 4: "active" },
            },
            {
              kind: "hash",
              label: "distinct, ascending",
              entries: [
                { key: "a", value: "2", state: "active" },
                { key: "b", value: "2", state: "active" },
                { key: "c", value: "2", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "up", value: "True" },
                { name: "sweep", value: "a → b → c" },
              ],
            },
          ],
        },
        {
          title: "Emit again → one of each",
          body:
            "One more `a`, `b`, `c` appended: `result = \"abccbaabc\"` and every count is `2 − 1 = 1`.\n\nOnly `a`, `b`, `c` remain, one copy each.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "remaining",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "calc", label: "count['a']", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "1", state: "new" },
                { key: "b", value: "1", state: "new" },
                { key: "c", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: '"abccbaabc"' }] },
          ],
        },
        {
          title: "Final down sweep: c, b, a",
          body:
            "Flip to descending one last time: the distinct letters in reverse are `c`, `b`, `a`.\n\nExactly one copy of each is left, so this sweep will empty the bag.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "remaining",
              chars: true,
              values: ["a", "b", "c"],
              states: { 2: "active" },
            },
            {
              kind: "hash",
              label: "distinct, descending",
              entries: [
                { key: "c", value: "1", state: "active" },
                { key: "b", value: "1", state: "active" },
                { key: "a", value: "1", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "up", value: "False" },
                { name: "sweep", value: "c → b → a" },
              ],
            },
          ],
        },
        {
          title: "The bag empties",
          body:
            "Emit `c`, `b`, `a`: every count goes `1 − 1 = 0` and `remaining` becomes `[]`.\n\nThe `while remaining:` condition now fails, so no further sweep starts.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "b", "c", "c", "b", "a", "a", "b", "c", "c", "b", "a"],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
                10: "found",
                11: "found",
              },
            },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "0", state: "muted" },
                { key: "b", value: "0", state: "muted" },
                { key: "c", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return the joined result",
          body:
            '`"".join(result)` is `"abccbaabccba"` - the string read up, down, up, down in blocks of three.\n\nCorrect, but every sweep re-sorts the bag and removes letters one by one: with n letters that is quadratic work.',
          pseudoLine: 10,
          codeLine: 11,
          note: {
            kind: "warn",
            title: "Why this is the easy version",
            text: "About n sweeps each sort and scan the remaining letters, so the work grows like n². Counting the letters once removes all of that repetition.",
          },
          visual: [{ kind: "answer", label: "return", value: '"abccbaabccba"', sub: "12 characters · 4 sweeps" }],
        },
      ],
    },
    {
      id: "counter-sorted-keys",
      name: "Counter + sorted keys",
      tagline: "Count each letter once, then alternate ascending and descending walks over the remaining keys.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "count = Counter(s)",
        "result = []",
        "desc = False",
        "while count:",
        "    for c in sorted(count, reverse=desc):",
        "        result.append(c)",
        "        count[c] -= 1",
        "        if count[c] == 0: del count[c]",
        "    desc = not desc",
        'return "".join(result)',
      ],
      code: `from collections import Counter
def sort_string(s):
    count = Counter(s)
    result = []
    desc = False
    while count:
        for c in sorted(count, reverse=desc):
            result.append(c)
            count[c] -= 1
            if count[c] == 0:
                del count[c]
        desc = not desc
    return "".join(result)`,
      steps: [
        {
          title: "Count the letters once",
          body:
            "`Counter(s)` reads the string in one pass and tallies it: `{a: 4, b: 4, c: 4}`. Three keys instead of twelve letters.\n\nFrom now on every sweep works on the keys of this dictionary - the duplicates are already summed up.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "a", "b", "b", "b", "b", "c", "c", "c", "c"],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
                7: "visited",
                8: "visited",
                9: "visited",
                10: "visited",
                11: "visited",
              },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "4" },
                { key: "b", value: "4" },
                { key: "c", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Pass 1 · keys ascending",
          body:
            "`desc = False`, so `sorted(count)` orders the keys `a, b, c`. This is the upward sweep - computed from the keys before emitting anything.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "4", state: "active" },
                { key: "b", value: "4", state: "active" },
                { key: "c", value: "4", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "desc", value: "False" },
                { name: "order", value: "a → b → c" },
              ],
            },
          ],
        },
        {
          title: "Pass 1 · emit and decrement",
          body:
            "Each key is appended once and its count is reduced: `a: 4 − 1 = 3`, then `b` and `c` the same. The result is `\"abc\"`.\n\nNo key reached 0, so nothing is deleted yet.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "count['a']", left: "4", op: "−", right: "1", result: "3" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "3", state: "new" },
                { key: "b", value: "3", state: "new" },
                { key: "c", value: "3", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: '"abc"' }] },
          ],
        },
        {
          title: "Flip: desc = True",
          body:
            "The upward pass is done, so `desc` flips. The next `sorted(count, reverse=desc)` will walk the keys from `c` down to `a`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "desc", value: "True", state: "active" },
                { name: "result", value: '"abc"' },
              ],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "3" },
                { key: "b", value: "3" },
                { key: "c", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Pass 2 · keys descending",
          body:
            "With `desc = True` the order is `c, b, a` - the downward sweep. Same keys, same counts, opposite direction.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "c", value: "3", state: "active" },
                { key: "b", value: "3", state: "active" },
                { key: "a", value: "3", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "desc", value: "True" },
                { name: "order", value: "c → b → a" },
              ],
            },
          ],
        },
        {
          title: "Pass 2 · emit and decrement",
          body:
            "Append `c`, `b`, `a` and decrement each: `3 − 1 = 2`. The result grows to `\"abccba\"`.\n\nStill no key at 0 - the dictionary keeps all three.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "count['c']", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "2", state: "new" },
                { key: "b", value: "2", state: "new" },
                { key: "c", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: '"abccba"' }] },
          ],
        },
        {
          title: "Pass 3 · ascending again",
          body:
            "`desc` flips back to `False`, so the keys are read `a, b, c` once more. The counts are down to 2, but every key is still present.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "2", state: "active" },
                { key: "b", value: "2", state: "active" },
                { key: "c", value: "2", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "desc", value: "False" },
                { name: "order", value: "a → b → c" },
              ],
            },
          ],
        },
        {
          title: "Pass 3 · emit and decrement",
          body:
            "One more of each: `2 − 1 = 1`, so `result = \"abccbaabc\"`. Every key is one step away from being deleted.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "count['a']", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "a", value: "1", state: "new" },
                { key: "b", value: "1", state: "new" },
                { key: "c", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "result", value: '"abccbaabc"' }] },
          ],
        },
        {
          title: "Final pass deletes every key",
          body:
            "The last descending pass emits `c`, `b`, `a` and each count hits `1 − 1 = 0`. The `if count[c] == 0` check fires for every key, so all three are deleted.\n\nWith `count` empty, `while count:` is false and the loop ends. `result` is complete: `\"abccbaabccba\"`.",
          pseudoLine: 8,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why deletion matters",
            text: "Removing empty keys keeps sorted(count) short: each pass only iterates letters that still have copies left.",
          },
          visual: [
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdictText: "0 → del count[c]" },
            {
              kind: "hash",
              label: "count (the moment before deletion)",
              entries: [
                { key: "a", value: "0", state: "muted" },
                { key: "b", value: "0", state: "muted" },
                { key: "c", value: "0", state: "muted" },
              ],
            },
            { kind: "hash", label: "count (after)", entries: [], emptyHint: "all keys deleted → loop ends" },
          ],
        },
        {
          title: "Return the joined result",
          body:
            "`\"\".join(result)` is `\"abccbaabccba\"`. Each pass touched only the keys still alive, and each key is deleted the moment it runs out - that is what makes this O(n) in the length of the string.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [{ kind: "answer", label: "return", value: '"abccbaabccba"', sub: "O(n) time · O(k) space, k = distinct letters" }],
        },
      ],
    },
    {
      id: "count-array-26",
      name: "26-slot count array",
      tagline: "Fixed alphabet, fixed array: two index scans per round, no sorting and no dictionary.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count = [0] * 26",
        "for c in s:",
        "    count[ord(c) - 97] += 1",
        "result = []",
        "while len(result) < len(s):",
        "    for i in range(26):",
        "        if count[i]:",
        "            result.append(chr(97 + i))",
        "            count[i] -= 1",
        "    for i in range(25, -1, -1):",
        "        if count[i]:",
        "            result.append(chr(97 + i))",
        "            count[i] -= 1",
        'return "".join(result)',
      ],
      code: `def sort_string(s):
    count = [0] * 26
    for c in s:
        count[ord(c) - 97] += 1
    result = []
    while len(result) < len(s):
        for i in range(26):
            if count[i]:
                result.append(chr(97 + i))
                count[i] -= 1
        for i in range(25, -1, -1):
            if count[i]:
                result.append(chr(97 + i))
                count[i] -= 1
    return "".join(result)`,
      steps: [
        {
          title: "26 fixed buckets",
          body:
            "The alphabet is fixed, so a plain array of 26 counters replaces the dictionary: `count[ord(c) - 97]` is the bucket of a letter - `a` is 0, `b` is 1, ... `z` is 25.\n\nEvery bucket starts at 0, and the array never grows or shrinks.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "count",
              values: buckets([]),
              indexLabels: ALPHABET,
              caption: "index = ord(c) − 97",
            },
          ],
        },
        {
          title: "Tally s into the buckets",
          body:
            "One pass over `s` increments the bucket of every letter: four `a` → `count[0] = 4`, four `b` → `count[1] = 4`, four `c` → `count[2] = 4`.\n\nFor `c`, the index is computed as `ord('c') - 97 = 99 - 97 = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "a", "b", "b", "b", "b", "c", "c", "c", "c"],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
                7: "visited",
                8: "visited",
                9: "visited",
                10: "visited",
                11: "visited",
              },
            },
            { kind: "calc", label: "bucket of 'c'", left: "99", op: "−", right: "97", result: "2" },
            {
              kind: "array",
              label: "count",
              values: buckets([4, 4, 4]),
              indexLabels: ALPHABET,
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Up scan: i = 0 fires first",
          body:
            "The first loop checks `if count[i]` for `i = 0, 1, 2, … 25`. At `i = 0` the bucket holds 4 - non-zero - so this index will emit `chr(97 + 0) = 'a'`.\n\nThe check is the decision; nothing is emitted until it passes.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "count",
              values: buckets([4, 4, 4]),
              indexLabels: ALPHABET,
              states: { 0: "active", 1: "compare", 2: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "count[0]", value: "4" },
                { name: "check", value: "≠ 0 → emit", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Up emit: a, b, c",
          body:
            "Indexes 0, 1, 2 each emit once and decrement: `4 − 1 = 3`. Indexes 3 to 25 hold 0, so the scan skips them.\n\nResult so far: `\"abc\"`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "count",
              values: buckets([3, 3, 3]),
              indexLabels: ALPHABET,
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "calc", label: "count[0]", left: "4", op: "−", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "result", value: '"abc"' }] },
          ],
        },
        {
          title: "Down scan: i = 25 → 0",
          body:
            "The second loop walks the same array backwards. Indexes 25 down to 3 are all 0 and fail the check; `i = 2` holds 3, so it emits `'c'` next.\n\nThe fixed range is the whole trick - no keys to sort, the order is built into the indexes.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "count",
              values: buckets([3, 3, 3]),
              indexLabels: ALPHABET,
              states: { 2: "active", 1: "compare", 0: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "count[2]", value: "3" },
                { name: "check", value: "≠ 0 → emit", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Down emit: c, b, a",
          body:
            "Indexes 2, 1, 0 emit and decrement: `3 − 1 = 2`. Result: `\"abccba\"`.\n\nOne full round is done, and the while condition `len(result) < len(s)` - 6 < 12 - is still true.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "count",
              values: buckets([2, 2, 2]),
              indexLabels: ALPHABET,
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "calc", label: "count[2]", left: "3", op: "−", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "result", value: '"abccba"' }] },
          ],
        },
        {
          title: "Round 2 · up again",
          body:
            "Indexes 0, 1, 2 still hold 2, so the ascending scan emits `a`, `b`, `c` once more: `2 − 1 = 1` each. Result: `\"abccbaabc\"`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "count",
              values: buckets([1, 1, 1]),
              indexLabels: ALPHABET,
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "calc", label: "count[1]", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "result", value: '"abccbaabc"' }] },
          ],
        },
        {
          title: "Round 2 · down empties it",
          body:
            "The descending scan finds `i = 2` first: `1 − 1 = 0`, then 1 and 0 the same. All buckets are back to zero and the result reaches 12 characters.\n\n`len(result) < len(s)` is now `12 < 12` - false - so the loop stops.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "count",
              values: buckets([]),
              indexLabels: ALPHABET,
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "result", value: '"abccbaabccba"' }] },
          ],
        },
        {
          title: "Return the joined result",
          body:
            "`\"\".join(result)` is `\"abccbaabccba\"`. Counting is O(n), and both scans run over exactly 26 slots per round - constant work per round, so the total is O(n) time and O(1) space.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "len(result)", value: "12" },
                { name: "len(s)", value: "12", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: '"abccbaabccba"', sub: "O(n) time · O(1) space (26 buckets)" },
          ],
        },
      ],
    },
  ],
};
