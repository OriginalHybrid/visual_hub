import type { Lesson } from "../../lib/types";

export const minimumLengthAfterDeletingSimilar: Lesson = {
  question: 1750,
  statement:
    "Given a string `s` that consists only of `'a'`, `'b'` and `'c'`, you may repeatedly delete a non-empty prefix and a non-empty suffix that are made of the same character and do not overlap. Return the minimum possible length of `s` after doing this any number of times.",
  example: {
    input: 's = "aabccabba"',
    output: "3",
    explanation: "Delete the a-runs (prefix aa, suffix a), then the b-runs (b and bb) - cca remains and its ends differ.",
  },
  tags: ["String", "Two Pointers"],
  approaches: [
    {
      id: "strip-runs",
      name: "Strip matching runs",
      tagline: "While both ends are the same character, cut that whole character off both sides with slicing.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "while len(s) > 1 and s[0] == s[-1]:",
        "    c = s[0]",
        "    s = s.strip(c)",
        "return len(s)",
      ],
      code: `def minimum_length(s):
    while len(s) > 1 and s[0] == s[-1]:
        c = s[0]
        s = s.strip(c)
    return len(s)`,
      steps: [
        {
          title: "Only the ends matter",
          body:
            "A move deletes a prefix and a suffix made of the same character, so the first question is always: do the ends match?\n\nHere `s[0] = 'a'` and `s[8] = 'a'` - yes, and `len(s) = 9 > 1`, so at least one pair can go.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "c", "a", "b", "b", "a"],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted", 8: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 8, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "s[0]", value: "a" },
                { name: "s[-1]", value: "a" },
                { name: "len(s)", value: "9" },
              ],
            },
          ],
        },
        {
          title: "c = s[0] = 'a'",
          body:
            "Remember which character we are cutting: `c = 'a'`. Every character removed in this round - from either side - must be an `'a'`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "c", "a", "b", "b", "a"],
              states: { 0: "compare", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted", 8: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 8, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "c", value: "a", state: "found" }] },
          ],
        },
        {
          title: "Strip the a-runs → 6 left",
          body:
            "`s.strip('a')` removes the leading run `aa` and the trailing run `a` - 3 characters - leaving `bccabb`, length 6.\n\nThe runs had different lengths; that is allowed, they only need to be all `'a'`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s after strip",
              chars: true,
              values: ["b", "c", "c", "a", "b", "b"],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "removed", value: "2 + 1 = 3" },
                { name: "len(s)", value: "6" },
              ],
            },
          ],
        },
        {
          title: "New ends: b and b",
          body:
            "`s[0] = 'b'` and `s[-1] = 'b'` - equal again, and the length 6 is still > 1. Another round is possible.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "c", "c", "a", "b", "b"],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 5, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "s[0]", value: "b" },
                { name: "s[-1]", value: "b" },
                { name: "c", value: "b", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Strip the b-runs → 3 left",
          body:
            "`s.strip('b')` removes the leading `b` and the trailing `bb`, leaving `cca` - length 3.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s after strip",
              chars: true,
              values: ["c", "c", "a"],
              states: { 0: "active", 1: "muted", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "removed", value: "1 + 2 = 3" },
                { name: "len(s)", value: "3" },
              ],
            },
          ],
        },
        {
          title: "c vs a → stop",
          body:
            "Now `s[0] = 'c'` but `s[-1] = 'a'`. Different characters cannot be deleted together, so the loop ends.\n\nWhat remains is `cca`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "c", "a"],
              states: { 0: "compare", 1: "muted", 2: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "s[0]", value: "c" },
                { name: "s[-1]", value: "a" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return len(s) = 3",
          body:
            "No more matching ends, so the length can no longer shrink. The minimum length is 3.\n\nEach round copies the string, which is why this simulation is O(n²) in the worst case - the two-pointer version fixes that.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "c", "a"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: '"cca" remains' },
          ],
        },
      ],
    },
    {
      id: "deque-runs",
      name: "Deque of characters",
      tagline: "Same idea, but pop from a deque so no character is ever copied.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "dq = deque(s)",
        "while len(dq) > 1 and dq[0] == dq[-1]:",
        "    c = dq[0]",
        "    while dq and dq[0] == c: dq.popleft()",
        "    while dq and dq[-1] == c: dq.pop()",
        "return len(dq)",
      ],
      code: `from collections import deque

def minimum_length(s):
    dq = deque(s)
    while len(dq) > 1 and dq[0] == dq[-1]:
        c = dq[0]
        while dq and dq[0] == c:
            dq.popleft()
        while dq and dq[-1] == c:
            dq.pop()
    return len(dq)`,
      steps: [
        {
          title: "Load the string into a deque",
          body:
            "A `deque` supports O(1) removal from both ends - exactly the two places this problem touches. The front of the deque is drawn on the left.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "dq",
              chars: true,
              values: ["a", "a", "b", "c", "c", "a", "b", "b", "a"],
              caption: "front at the left · back at the right",
            },
            { kind: "vars", items: [{ name: "len(dq)", value: "9" }] },
          ],
        },
        {
          title: "Ends match → c = 'a'",
          body:
            "`dq[0] = 'a'` and `dq[-1] = 'a'`, so the loop body runs and `c` is set to `'a'`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dq",
              chars: true,
              values: ["a", "a", "b", "c", "c", "a", "b", "b", "a"],
              states: { 0: "compare", 8: "compare" },
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 8, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "c", value: "a", state: "found" }] },
          ],
        },
        {
          title: "Pop the left a's",
          body:
            "The first inner loop removes every `'a'` at the front: two `popleft()` calls, indices 0 and 1.\n\nThe deque now has 7 characters.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dq",
              chars: true,
              values: ["b", "c", "c", "a", "b", "b", "a"],
              states: { 0: "active", 6: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "popped left", value: "2" },
                { name: "len(dq)", value: "7" },
              ],
            },
          ],
        },
        {
          title: "Pop the right a",
          body:
            "The second inner loop removes every `'a'` at the back: one `pop()`. The deque is `bccabb`, length 6.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dq",
              chars: true,
              values: ["b", "c", "c", "a", "b", "b"],
              states: { 0: "active", 5: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "popped right", value: "1" },
                { name: "len(dq)", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Ends match → c = 'b'",
          body:
            "The new ends are both `'b'`, so the outer loop runs again and `c = 'b'`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dq",
              chars: true,
              values: ["b", "c", "c", "a", "b", "b"],
              states: { 0: "compare", 5: "compare" },
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 5, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "c", value: "b", state: "found" }] },
          ],
        },
        {
          title: "Pop the left b",
          body: "One `popleft()` removes the leading `'b'` - 5 characters remain.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dq",
              chars: true,
              values: ["c", "c", "a", "b", "b"],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "popped left", value: "1" },
                { name: "len(dq)", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Pop the right b's",
          body:
            "Two `pop()` calls remove the trailing `bb`. The deque is `cca`, length 3.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "dq",
              chars: true,
              values: ["c", "c", "a"],
              states: { 0: "active", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "popped right", value: "2" },
                { name: "len(dq)", value: "3" },
              ],
            },
          ],
        },
        {
          title: "c vs a → loop ends",
          body:
            "`dq[0] = 'c'` and `dq[-1] = 'a'` differ, so the while condition fails and no more pops happen.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "dq",
              chars: true,
              values: ["c", "c", "a"],
              states: { 0: "compare", 1: "muted", 2: "compare" },
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "dq[0]", value: "c" },
                { name: "dq[-1]", value: "a" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return len(dq) = 3",
          body:
            "Every character entered and left the deque at most once, so the whole run is O(n) time. The deque itself costs O(n) space - the last approach drops that.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "dq",
              chars: true,
              values: ["c", "c", "a"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers",
      tagline: "Keep one window [left, right] and shrink it from both ends in place.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "left, right = 0, len(s) - 1",
        "while left < right:",
        "    if s[left] != s[right]: break",
        "    c = s[left]",
        "    while left <= right and s[left] == c: left += 1",
        "    while left <= right and s[right] == c: right -= 1",
        "return right - left + 1",
      ],
      code: `def minimum_length(s):
    left, right = 0, len(s) - 1
    while left < right:
        if s[left] != s[right]:
            break
        c = s[left]
        while left <= right and s[left] == c:
            left += 1
        while left <= right and s[right] == c:
            right -= 1
    return right - left + 1`,
      steps: [
        {
          title: "Point at both ends",
          body:
            "Instead of copying the string, keep two indices: `left = 0` and `right = 8`. Everything outside `[left, right]` has already been deleted.\n\nThe loop runs while at least two characters remain.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "c", "a", "b", "b", "a"],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted", 8: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 8, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "8" },
                { name: "length", value: "9" },
              ],
            },
          ],
        },
        {
          title: "a == a → same character",
          body:
            "Compare the ends: `s[0] = 'a'` and `s[8] = 'a'`. Equal, so the `if` does not break and we remember `c = 'a'`.\n\nNow every `'a'` glued to either end may be deleted.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "c", "a", "b", "b", "a"],
              states: { 0: "compare", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted", 8: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 8, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "s[left]", value: "a" },
                { name: "s[right]", value: "a" },
                { name: "c", value: "a", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Skip the left a-run",
          body:
            "`left` walks right while `s[left] == 'a'`: index 0 → 1 → 2. It stops at `s[2] = 'b'`.\n\nTwo characters were consumed on the left.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "c", "a", "b", "b", "a"],
              states: { 0: "out", 1: "out", 2: "active", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted", 8: "active" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 8, tone: "mint" },
              ],
              window: { from: 2, to: 8 },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "s[left]", value: "b" },
              ],
            },
          ],
        },
        {
          title: "Skip the right a-run",
          body:
            "`right` walks left while `s[right] == 'a'`: index 8 → 7. It stops at `s[7] = 'b'`.\n\nOnly one character was consumed on the right - the runs had different lengths, but that is fine.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "c", "a", "b", "b", "a"],
              states: { 0: "out", 1: "out", 2: "active", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "active", 8: "out" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 7, tone: "mint" },
              ],
              window: { from: 2, to: 7 },
            },
            {
              kind: "vars",
              items: [
                { name: "right", value: "7" },
                { name: "s[right]", value: "b" },
              ],
            },
          ],
        },
        {
          title: "b == b → next character",
          body:
            "The new ends are `s[2] = 'b'` and `s[7] = 'b'`. Equal again, so `c = 'b'` and the b-runs get stripped.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "c", "a", "b", "b", "a"],
              states: { 0: "out", 1: "out", 2: "compare", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "compare", 8: "out" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 7, tone: "mint" },
              ],
              window: { from: 2, to: 7 },
            },
            {
              kind: "vars",
              items: [
                { name: "s[left]", value: "b" },
                { name: "s[right]", value: "b" },
                { name: "c", value: "b", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Skip the left b-run",
          body: "`left` advances from 2 to 3, where `s[3] = 'c'` stops it.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "c", "a", "b", "b", "a"],
              states: { 0: "out", 1: "out", 2: "out", 3: "active", 4: "muted", 5: "muted", 6: "muted", 7: "active", 8: "out" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 7, tone: "mint" },
              ],
              window: { from: 3, to: 7 },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "3" },
                { name: "s[left]", value: "c" },
              ],
            },
          ],
        },
        {
          title: "Skip the right b-run",
          body:
            "`right` walks 7 → 6 → 5: `s[7] = 'b'` and `s[6] = 'b'` are removed, then `s[5] = 'a'` stops it.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "c", "a", "b", "b", "a"],
              states: { 0: "out", 1: "out", 2: "out", 3: "active", 4: "muted", 5: "active", 6: "out", 7: "out", 8: "out" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 5, tone: "mint" },
              ],
              window: { from: 3, to: 5 },
            },
            {
              kind: "vars",
              items: [
                { name: "right", value: "5" },
                { name: "s[right]", value: "a" },
              ],
            },
          ],
        },
        {
          title: "c vs a → break",
          body:
            "Now `s[3] = 'c'` and `s[5] = 'a'`. They differ, so no more characters can be paired - `break` ends the loop.\n\nWhat is left is the window `[3..5]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "c", "a", "b", "b", "a"],
              states: { 0: "out", 1: "out", 2: "out", 3: "compare", 4: "muted", 5: "compare", 6: "out", 7: "out", 8: "out" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 5, tone: "mint" },
              ],
              window: { from: 3, to: 5 },
            },
            {
              kind: "vars",
              items: [
                { name: "s[left]", value: "c" },
                { name: "s[right]", value: "a" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return right − left + 1 = 3",
          body:
            "The surviving window is `s[3..5] = \"cca\"`, and `right - left + 1 = 5 - 3 + 1 = 3`.\n\nEach index is visited at most once by each pointer - O(n) time and O(1) extra space.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "c", "a", "b", "b", "a"],
              states: { 0: "out", 1: "out", 2: "out", 3: "found", 4: "found", 5: "found", 6: "out", 7: "out", 8: "out" },
              window: { from: 3, to: 5 },
            },
            {
              kind: "vars",
              items: [{ name: "right − left + 1", value: "5 − 3 + 1 = 3" }],
            },
            { kind: "answer", label: "return", value: "3", sub: 'the window "cca" · O(n) time · O(1) space' },
          ],
        },
      ],
    },
  ],
};
