import type { Lesson } from "../../lib/types";

export const reversePrefixOfWord: Lesson = {
  question: 2000,
  statement:
    "Given a 0-indexed string `word` and a character `ch`, reverse the segment of `word` that starts at index 0 and ends at the index of the first occurrence of `ch` (inclusive). If `ch` does not exist in `word`, nothing is reversed. Return the resulting string.",
  example: {
    input: 'word = "abcdefd", ch = "d"',
    output: '"dcbaefd"',
    explanation: 'The first "d" is at index 3, so "abcd" becomes "dcba" while the suffix "efd" stays in place.',
  },
  tags: ["String", "Two Pointers"],
  approaches: [
    {
      id: "scan-rebuild",
      name: "Scan + rebuild backwards",
      tagline: "Find ch, then copy the prefix into a new string one character at a time, walking right to left.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "i = 0",
        "while i < len(word) and word[i] != ch:",
        "    i += 1",
        "if i == len(word):",
        "    return word",
        'prefix = ""',
        "for j from i down to 0:",
        "    prefix += word[j]",
        "return prefix + word[i+1:]",
      ],
      code: `def reverse_prefix(word, ch):
    i = 0
    while i < len(word) and word[i] != ch:
        i += 1
    if i == len(word):
        return word
    prefix = ""
    for j in range(i, -1, -1):
        prefix += word[j]
    return prefix + word[i + 1:]`,
      steps: [
        {
          title: "Scan for the first d",
          body:
            "We need the first index where `word[i] == ch`. Start `i` at 0 and compare `word[0] = a` with `d`.\n\nThey differ, so the while loop body will advance the pointer - nothing is reversed yet.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "d"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "ch", value: '"d"' },
              ],
            },
          ],
        },
        {
          title: "b and c also miss",
          body:
            "`i += 1` runs for a: i = 1, and `b ≠ d`. It runs again: i = 2, and `c ≠ d`.\n\nAfter two more misses the pointer rests on index 2, still hunting for the first d.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "d"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "i", value: "2" }] },
          ],
        },
        {
          title: "word[3] = d → stop",
          body:
            "At `i = 3` the cell holds `d`, exactly `ch`. The condition `word[i] != ch` is now false, so the while loop exits with `i = 3`.\n\nThe prefix to reverse is `word[0..3]` = abcd.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "d"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 0, to: 3 },
              caption: "prefix = abcd",
            },
            { kind: "vars", items: [{ name: "i", value: "3" }] },
          ],
        },
        {
          title: "d exists → no early return",
          body:
            "If no `d` had been found, `i` would equal `len(word) = 7` and the function would return the word unchanged. Here `3 ≠ 7`, so we fall through.\n\nNow we build the reversed prefix.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "d"],
              states: { 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "3" },
                { name: "len(word)", value: "7" },
                { name: "i == len(word)", value: "false" },
              ],
            },
          ],
        },
        {
          title: "Walk the prefix backwards",
          body:
            "`j` starts at `i = 3` and counts down to 0, while `prefix` starts empty. Each pass appends one character - the reversal comes from visiting the indices in decreasing order.\n\nThe first character appended will be `word[3] = d`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "d"],
              states: { 3: "active" },
              pointers: [{ name: "j", index: 3 }],
            },
            { kind: "stack", label: "prefix", items: [], topLabel: "newest" },
            {
              kind: "vars",
              items: [
                { name: "j", value: "3" },
                { name: "prefix", value: '""' },
              ],
            },
          ],
        },
        {
          title: "j = 3: append d",
          body:
            "`prefix += word[3]` turns the empty string into `d`.\n\nOn the stack, the newest character sits on top.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "d"],
              states: { 3: "visited" },
              pointers: [{ name: "j", index: 3 }],
            },
            { kind: "stack", label: "prefix", items: [{ value: "d", state: "active" }], topLabel: "newest" },
            { kind: "vars", items: [{ name: "prefix", value: '"d"' }] },
          ],
        },
        {
          title: "j = 2: append c",
          body:
            "`j` drops to 2 and we append `word[2] = c`: `d + c = dc`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "d"],
              states: { 2: "active", 3: "visited" },
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "stack",
              label: "prefix",
              items: [{ value: "d" }, { value: "c", state: "active" }],
              topLabel: "newest",
            },
            { kind: "vars", items: [{ name: "prefix", value: '"dc"' }] },
          ],
        },
        {
          title: "j = 1: append b",
          body:
            "One more: `prefix = dc + b = dcb`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "d"],
              states: { 1: "active", 2: "visited", 3: "visited" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "stack",
              label: "prefix",
              items: [{ value: "d" }, { value: "c" }, { value: "b", state: "active" }],
              topLabel: "newest",
            },
            { kind: "vars", items: [{ name: "prefix", value: '"dcb"' }] },
          ],
        },
        {
          title: "j = 0: append a",
          body:
            "The last pass appends `word[0] = a`, giving `dcba`.\n\n`j` becomes -1 and the for loop ends.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "d"],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "stack",
              label: "prefix",
              items: [{ value: "d" }, { value: "c" }, { value: "b" }, { value: "a", state: "active" }],
              topLabel: "newest",
            },
            { kind: "vars", items: [{ name: "prefix", value: '"dcba"' }] },
          ],
        },
        {
          title: "Join with the untouched suffix",
          body:
            "`word[i+1:]` is the suffix `efd`, which was never touched.\n\n`dcba + efd = dcbaefd`.",
          pseudoLine: 9,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "Why this is O(n²)",
            text: "Each `prefix += word[j]` may copy every character already in the prefix. Over n appends that is n + (n-1) + ... ≈ n²/2 copies in the worst case.",
          },
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "d"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "calc",
              left: '"dcba"',
              op: "+",
              right: '"efd"',
              result: '"dcbaefd"',
              verdict: "match",
              verdictText: "reversed prefix + untouched suffix",
            },
            { kind: "answer", label: "return", value: '"dcbaefd"', sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "two-pointer-swap",
      name: "Two pointers, swap inward",
      tagline: "Find ch, then swap the ends of the prefix until the pointers meet in the middle.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "chars = list(word)",
        "idx = -1",
        "for i from 0 to n-1:",
        "    if chars[i] == ch:",
        "        idx = i",
        "        break",
        "if idx == -1:",
        "    return word",
        "left, right = 0, idx",
        "while left < right:",
        "    swap chars[left], chars[right]",
        "    left += 1",
        "    right -= 1",
        'return "".join(chars)',
      ],
      code: `def reverse_prefix(word, ch):
    chars = list(word)
    idx = -1
    for i, c in enumerate(chars):
        if c == ch:
            idx = i
            break
    if idx == -1:
        return word
    left, right = 0, idx
    while left < right:
        chars[left], chars[right] = chars[right], chars[left]
        left += 1
        right -= 1
    return "".join(chars)`,
      steps: [
        {
          title: "Strings are immutable - copy",
          body:
            "A Python string cannot be changed in place, so copy the characters into a list. The list holds the same seven characters, but now any cell can be overwritten.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "d"],
              caption: "chars: an editable copy of word",
            },
          ],
        },
        {
          title: "idx = -1: nothing found yet",
          body:
            "`idx` will remember where `ch` sits. Until a match appears it stays `-1`, the conventional “not found” value.\n\nThe scan is about to start at index 0.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "d"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "idx", value: "-1" }] },
          ],
        },
        {
          title: "a, b, c all miss",
          body:
            "The loop compares each character with `ch = d`: `a ≠ d`, `b ≠ d`, `c ≠ d`. None of them triggers the if, so `idx` is still -1.\n\nThe pointer stops on index 2, the last miss before d.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "d"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: '"c"' },
                { name: "idx", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "i = 3: d matches → remember it",
          body:
            "`chars[3] = d` equals `ch`, so `idx = 3`. The `break` on the next line leaves the loop immediately - the suffix `efd` is never scanned.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "d"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "idx", value: "3" }] },
          ],
        },
        {
          title: "Found → skip the early return",
          body:
            "`idx == -1` is false, so the `return word` branch is skipped. We have a real prefix to reverse: indices 0 through 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "d"],
              states: { 3: "found" },
              pointers: [{ name: "idx", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "idx", value: "3" },
                { name: "idx == -1", value: "false" },
              ],
            },
          ],
        },
        {
          title: "Pointers at the ends of the prefix",
          body:
            "`left` starts at 0 and `right` at `idx = 3`. The while loop will swap these two cells, then move both pointers inward until they meet.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "d"],
              states: { 0: "active", 3: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
          ],
        },
        {
          title: "Swap 0 and 3: a ↔ d",
          body:
            "Exchange the two highlighted characters: `a` and `d` trade places. The prefix is now `dbca`, and the suffix `efd` is untouched.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["d", "b", "c", "a", "e", "f", "d"],
              states: { 0: "found", 3: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "a ↔ d", tone: "mint" }],
              caption: "after the swap",
            },
          ],
        },
        {
          title: "left moves to 1",
          body:
            "`left += 1` steps past the pair we just fixed. `right` has not moved yet, so the window is now 1..3.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["d", "b", "c", "a", "e", "f", "d"],
              states: { 0: "found", 1: "active", 3: "found" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "right moves to 2",
          body:
            "`right -= 1` closes the other side. Now `left = 1` and `right = 2`: one more pair to swap.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["d", "b", "c", "a", "e", "f", "d"],
              states: { 0: "found", 1: "active", 2: "active", 3: "found" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
            },
          ],
        },
        {
          title: "Swap 1 and 2: b ↔ c",
          body:
            "The second swap gives `dcba` - the prefix is fully reversed.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["d", "c", "b", "a", "e", "f", "d"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 2, label: "b ↔ c", tone: "mint" }],
            },
          ],
        },
        {
          title: "Pointers crossed → loop ends",
          body:
            "After another move, `left = 2` and `right = 1`, so `left < right` is false and the while loop stops.\n\nEvery character of the prefix has been swapped exactly once.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["d", "c", "b", "a", "e", "f", "d"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Join the list back into a string",
          body:
            "`\"\".join(chars)` glues the characters together: `dcbaefd`.\n\nOne linear scan plus at most n/2 swaps - linear time.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "chars",
              chars: true,
              values: ["d", "c", "b", "a", "e", "f", "d"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: '"dcbaefd"', sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "find-slice",
      name: "Find + slice reverse",
      tagline: "Locate ch with find, then reverse just the prefix slice in one expression - the reference solution.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "i = word.find(ch)",
        "if i == -1:",
        "    return word",
        "prefix = word[:i+1]",
        "suffix = word[i+1:]",
        "return prefix[::-1] + suffix",
      ],
      code: `def reverse_prefix(word, ch):
    i = word.find(ch)
    if i == -1:
        return word
    prefix = word[:i + 1]
    suffix = word[i + 1:]
    return prefix[::-1] + suffix`,
      steps: [
        {
          title: "find scans a b c d",
          body:
            "`word.find(ch)` searches from the left and stops at the first match: a, b, c miss, d hits at index 3.\n\nIf `ch` were absent, `find` would return -1.",
          pseudoLine: 1,
          codeLine: 2,
          note: {
            kind: "tip",
            title: "find stops at the first match",
            text: "That is exactly the prefix end the problem asks for - no manual loop needed.",
          },
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "d"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found" },
              pointers: [{ name: "i", index: 3 }],
              caption: "first d is at index 3",
            },
            { kind: "vars", items: [{ name: "i", value: "3" }] },
          ],
        },
        {
          title: "i = 3 ≠ -1 → continue",
          body:
            "The guard only fires when `ch` is missing. Since `i` is 3, we keep the whole word and move on.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "d"],
              states: { 3: "found" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "3" },
                { name: "i == -1", value: "false" },
              ],
            },
          ],
        },
        {
          title: "prefix = word[:4] = abcd",
          body:
            "Slicing up to `i + 1` keeps indices 0..3 - the part that must be reversed. The window shows exactly the slice.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "d"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "muted", 5: "muted", 6: "muted" },
              window: { from: 0, to: 3 },
              caption: "prefix = abcd",
            },
            { kind: "vars", items: [{ name: "prefix", value: '"abcd"' }] },
          ],
        },
        {
          title: "suffix = word[4:] = efd",
          body:
            "Everything after the prefix is kept as-is. Note that index 4 starts the suffix - the `d` at index 3 belongs to the prefix.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "d"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "active", 5: "active", 6: "active" },
              window: { from: 4, to: 6 },
              caption: "suffix = efd",
            },
            { kind: "vars", items: [{ name: "suffix", value: '"efd"' }] },
          ],
        },
        {
          title: "Reverse the prefix slice",
          body:
            "`prefix[::-1]` walks the slice from its last character to its first: a b c d becomes d c b a.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prefix[::-1]",
              chars: true,
              values: ["d", "c", "b", "a"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              caption: "abcd reversed",
            },
            { kind: "vars", items: [{ name: "prefix[::-1]", value: '"dcba"' }] },
          ],
        },
        {
          title: "Concatenate → dcbaefd",
          body:
            "Glue the reversed prefix back onto the suffix: `dcba + efd = dcbaefd`.\n\nOne find and a couple of slices - linear time and the shortest code of the three approaches.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b", "c", "d", "e", "f", "d"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "calc",
              left: '"dcba"',
              op: "+",
              right: '"efd"',
              result: '"dcbaefd"',
              verdict: "match",
              verdictText: "prefix reversed, suffix untouched",
            },
            { kind: "answer", label: "return", value: '"dcbaefd"', sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
