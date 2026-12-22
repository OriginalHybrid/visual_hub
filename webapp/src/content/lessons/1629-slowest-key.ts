import type { Lesson } from "../../lib/types";

export const slowestKey: Lesson = {
  question: 1629,
  statement:
    "A tester presses keys on a keypad and records when each one is released. `releaseTimes[i]` is the release time of the i-th press and `keysPressed[i]` is the key pressed. A press lasts from the previous release (or from time 0 for the first press) until its own release. Return the key with the longest press duration; on a tie, return the lexicographically largest key.",
  example: {
    input: 'releaseTimes = [9, 29, 49, 50], keysPressed = "cbcd"',
    output: '"c"',
    explanation:
      "Durations are c: 9, b: 20, c: 20, d: 1. The longest is 20, shared by b and c - and c is the larger key.",
  },
  tags: ["Array", "String"],
  approaches: [
    {
      id: "sort-pairs",
      name: "Sort the pairs",
      tagline: "Measure every press, collect (duration, key) pairs, sort, and take the last one.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "presses = []",
        "for i, key in enumerate(keysPressed):",
        "    start = releaseTimes[i-1] if i > 0 else 0",
        "    presses.append((releaseTimes[i] - start, key))",
        "presses.sort()              # by duration, then by key",
        "return presses[-1][1]       # the largest pair",
      ],
      code: `def slowest_key(releaseTimes, keysPressed):
    presses = []
    for i, key in enumerate(keysPressed):
        start = releaseTimes[i - 1] if i > 0 else 0
        presses.append((releaseTimes[i] - start, key))
    presses.sort()
    return presses[-1][1]`,
      steps: [
        {
          title: "Press 0 has no previous release",
          body:
            "`start` is the moment the previous key was released - for the very first press there is no previous one, so it is 0.\n\nThe two arrays are read together: index `i` pairs `releaseTimes[i]` with `keysPressed[i]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "releaseTimes",
              values: [9, 29, 49, 50],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "keysPressed",
              values: ["c", "b", "c", "d"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "0" },
                { name: "presses", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "The first press lasts 9",
          body:
            "Compute the duration: `releaseTimes[0] - start = 9 - 0 = 9`. Append the pair `(9, 'c')`.\n\nKeeping the key next to its duration is what makes sorting possible later.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "releaseTimes",
              values: [9, 29, 49, 50],
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "keysPressed",
              values: ["c", "b", "c", "d"],
              chars: true,
              states: { 0: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "9", op: "−", right: "0", result: "9" },
            { kind: "array", label: "presses (duration, key)", values: ["(9, c)"] },
          ],
        },
        {
          title: "Press 1 starts at 9",
          body:
            "Now `i = 1`, and the previous release time is `releaseTimes[0] = 9`, so `start = 9`.\n\nThe second press is measured from 9, not from 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "releaseTimes",
              values: [9, 29, 49, 50],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "keysPressed",
              values: ["c", "b", "c", "d"],
              chars: true,
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "9" },
                { name: "presses", value: "[(9, c)]" },
              ],
            },
          ],
        },
        {
          title: "29 − 9 = 20 for b",
          body: "`releaseTimes[1] - start = 29 - 9 = 20`, so the pair `(20, 'b')` joins the list.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "releaseTimes",
              values: [9, 29, 49, 50],
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "keysPressed",
              values: ["c", "b", "c", "d"],
              chars: true,
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "29", op: "−", right: "9", result: "20" },
            { kind: "array", label: "presses (duration, key)", values: ["(9, c)", "(20, b)"] },
          ],
        },
        {
          title: "Press 2: 49 − 29 = 20",
          body:
            "`start` becomes the previous release, 29. `49 - 29 = 20` again - this time the key is `c`.\n\nTwo pairs now share duration 20, so the tie-break will matter.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "releaseTimes",
              values: [9, 29, 49, 50],
              states: { 1: "muted", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "keysPressed",
              values: ["c", "b", "c", "d"],
              chars: true,
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "49", op: "−", right: "29", result: "20" },
            { kind: "array", label: "presses (duration, key)", values: ["(9, c)", "(20, b)", "(20, c)"] },
          ],
        },
        {
          title: "Press 3: 50 − 49 = 1",
          body: "The last press is short: `50 - 49 = 1` for `d`. All four pairs are collected.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "releaseTimes",
              values: [9, 29, 49, 50],
              states: { 2: "muted", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "keysPressed",
              values: ["c", "b", "c", "d"],
              chars: true,
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "50", op: "−", right: "49", result: "1" },
            {
              kind: "array",
              label: "presses (duration, key)",
              values: ["(9, c)", "(20, b)", "(20, c)", "(1, d)"],
            },
          ],
        },
        {
          title: "Sort the pairs",
          body:
            "Python compares tuples element by element: duration first, and only on equal durations the key. The sorted list is `[(1, 'd'), (9, 'c'), (20, 'b'), (20, 'c')]`.\n\nBecause `'c' > 'b'`, the tied 20s put `c` after `b`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "presses after sort",
              values: ["(1, d)", "(9, c)", "(20, b)", "(20, c)"],
              states: { 3: "found" },
              caption: "ascending order - the winner sits at the end",
            },
          ],
        },
        {
          title: "Return the last key: c",
          body:
            "`presses[-1]` is `(20, 'c')`, so the answer is `'c'`. Sorting already resolved the tie - that is the charm of this approach.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "presses after sort",
              values: ["(1, d)", "(9, c)", "(20, b)", "(20, c)"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found" },
            },
            { kind: "answer", label: "return", value: "c", sub: "duration 20 · lexicographically largest" },
          ],
        },
      ],
    },
    {
      id: "two-passes",
      name: "Two passes",
      tagline: "First measure every press, then re-scan keeping only keys that tie the maximum duration.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "durations = []",
        "for i in range(len(keysPressed)):",
        "    start = releaseTimes[i-1] if i > 0 else 0",
        "    durations.append(releaseTimes[i] - start)",
        "longest = max(durations)",
        'best = ""',
        "for i, key in enumerate(keysPressed):",
        "    if durations[i] == longest and key > best:",
        "        best = key",
        "return best",
      ],
      code: `def slowest_key(releaseTimes, keysPressed):
    durations = []
    for i in range(len(keysPressed)):
        start = releaseTimes[i - 1] if i > 0 else 0
        durations.append(releaseTimes[i] - start)
    longest = max(durations)
    best = ""
    for i, key in enumerate(keysPressed):
        if durations[i] == longest and key > best:
            best = key
    return best`,
      steps: [
        {
          title: "i = 0: 9 − 0 = 9",
          body: "First pass: turn every release time into a duration. For `i = 0` there is no previous release, so `9 - 0 = 9`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "releaseTimes",
              values: [9, 29, 49, 50],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "keysPressed",
              values: ["c", "b", "c", "d"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "9", op: "−", right: "0", result: "9" },
            { kind: "array", label: "durations", values: [9] },
          ],
        },
        {
          title: "i = 1: 29 − 9 = 20",
          body: "The previous release is 9, so the second press lasted `29 - 9 = 20`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "releaseTimes",
              values: [9, 29, 49, 50],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "keysPressed",
              values: ["c", "b", "c", "d"],
              chars: true,
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "29", op: "−", right: "9", result: "20" },
            { kind: "array", label: "durations", values: [9, 20] },
          ],
        },
        {
          title: "The last two presses: 20 and 1",
          body:
            "`49 - 29 = 20` for `c`, then `50 - 49 = 1` for `d`.\n\nAll durations are `[9, 20, 20, 1]` - the maximum is already visible.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "releaseTimes",
              values: [9, 29, 49, 50],
              states: { 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "keysPressed",
              values: ["c", "b", "c", "d"],
              chars: true,
              states: { 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "49", op: "−", right: "29", result: "20" },
            { kind: "calc", left: "50", op: "−", right: "49", result: "1" },
            { kind: "array", label: "durations", values: [9, 20, 20, 1] },
          ],
        },
        {
          title: "longest = max(...) = 20",
          body: "One scan of the durations gives the record to beat: `longest = 20`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "durations",
              values: [9, 20, 20, 1],
              states: { 1: "found", 2: "found" },
              caption: "two presses reached 20",
            },
            { kind: "vars", items: [{ name: "longest", value: "20", state: "found" }] },
          ],
        },
        {
          title: "i = 0: 9 == 20?",
          body:
            "Second pass: `best` starts empty and only keys that tie `longest` may replace it.\n\n`durations[0] = 9` is not 20 - the comparison fails, so `c` is skipped for now.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "durations",
              values: [9, 20, 20, 1],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "keysPressed",
              values: ["c", "b", "c", "d"],
              chars: true,
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "9", op: "==", right: "20", result: "False", verdict: "too-small", verdictText: "not the longest" },
            { kind: "vars", items: [{ name: "best", value: '""' }] },
          ],
        },
        {
          title: "i = 1: 20 == 20 and b > \"\"",
          body:
            "Both conditions are computed: `durations[1] == 20` is True, and `'b' > ''` is True because any character beats the empty string.\n\nOnly after both are seen to be True does `best` change.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "durations",
              values: [9, 20, 20, 1],
              states: { 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "keysPressed",
              values: ["c", "b", "c", "d"],
              chars: true,
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "20", op: "==", right: "20", result: "True", verdict: "match", verdictText: "ties the longest" },
            { kind: "calc", left: "'b'", op: ">", right: "''", result: "True" },
          ],
        },
        {
          title: "best becomes b",
          body: "The condition held, so `best = 'b'`. It is the current champion among the longest presses.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "keysPressed",
              values: ["c", "b", "c", "d"],
              chars: true,
              states: { 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "best", value: '"b"', state: "new" }] },
          ],
        },
        {
          title: "i = 2: 20 == 20 and c > b",
          body:
            "Another press of 20 - it ties again. The second condition decides: `'c' > 'b'` is True.\n\nThis is exactly the tie-break the problem asks for.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "durations",
              values: [9, 20, 20, 1],
              states: { 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "keysPressed",
              values: ["c", "b", "c", "d"],
              chars: true,
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "20", op: "==", right: "20", result: "True", verdict: "match", verdictText: "ties the longest" },
            { kind: "calc", left: "'c'", op: ">", right: "'b'", result: "True" },
          ],
        },
        {
          title: "best becomes c",
          body: "Update: `best = 'c'`. Same duration, larger key - exactly what the tie-break wants.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "keysPressed",
              values: ["c", "b", "c", "d"],
              chars: true,
              states: { 1: "muted", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "best", value: '"c"', state: "new" }] },
          ],
        },
        {
          title: "i = 3: 1 == 20?",
          body:
            "The final press lasted 1, which is not the longest - neither condition can fire, so `best` stays `'c'`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "durations",
              values: [9, 20, 20, 1],
              states: { 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "keysPressed",
              values: ["c", "b", "c", "d"],
              chars: true,
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "1", op: "==", right: "20", result: "False", verdict: "too-small", verdictText: "not the longest" },
            { kind: "vars", items: [{ name: "best", value: '"c"' }] },
          ],
        },
        {
          title: "Return c",
          body: "The second pass is over and `best = 'c'`. Two linear passes, no sorting.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "c", sub: "O(n) time · O(n) space for durations" },
          ],
        },
      ],
    },
    {
      id: "one-pass",
      name: "One pass",
      tagline: "Keep the best key and its duration while reading each press once - update on longer, or on equal and larger.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        'best, longest = "", 0',
        "for i, key in enumerate(keysPressed):",
        "    start = releaseTimes[i-1] if i > 0 else 0",
        "    duration = releaseTimes[i] - start",
        "    if duration > longest or (duration == longest and key > best):",
        "        best, longest = key, duration",
        "return best",
      ],
      code: `def slowest_key(releaseTimes, keysPressed):
    best, longest = "", 0
    for i, key in enumerate(keysPressed):
        start = releaseTimes[i - 1] if i > 0 else 0
        duration = releaseTimes[i] - start
        if duration > longest or (duration == longest and key > best):
            best, longest = key, duration
    return best`,
      steps: [
        {
          title: "Start with nothing remembered",
          body:
            "`best` is empty and `longest` is 0 - no press has been seen yet.\n\nEach iteration computes the press duration, then asks whether it beats the record.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "releaseTimes",
              values: [9, 29, 49, 50],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "keysPressed",
              values: ["c", "b", "c", "d"],
              chars: true,
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: '""' },
                { name: "longest", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 9 − 0 = 9",
          body: "The first press starts at time 0: `duration = 9 - 0 = 9`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "releaseTimes",
              values: [9, 29, 49, 50],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "keysPressed",
              values: ["c", "b", "c", "d"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "duration", left: "9", op: "−", right: "0", result: "9" },
          ],
        },
        {
          title: "9 > 0 → remember c",
          body:
            "The comparison `9 > 0` is True, so both variables move: `best = 'c'`, `longest = 9`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "keysPressed",
              values: ["c", "b", "c", "d"],
              chars: true,
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "9", op: ">", right: "0", result: "True", verdict: "match", verdictText: "beats record 0" },
            {
              kind: "vars",
              items: [
                { name: "best", value: '"c"', state: "new" },
                { name: "longest", value: "9", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 29 − 9 = 20",
          body: "`start = 9`, so `duration = 29 - 9 = 20` - already bigger than the record of 9.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "releaseTimes",
              values: [9, 29, 49, 50],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "keysPressed",
              values: ["c", "b", "c", "d"],
              chars: true,
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "duration", left: "29", op: "−", right: "9", result: "20" },
          ],
        },
        {
          title: "20 > 9 → remember b",
          body: "`20 > 9` is True, so `b` takes over: `best = 'b'`, `longest = 20`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "keysPressed",
              values: ["c", "b", "c", "d"],
              chars: true,
              states: { 0: "muted", 1: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "20", op: ">", right: "9", result: "True", verdict: "match", verdictText: "beats record 9" },
            {
              kind: "vars",
              items: [
                { name: "best", value: '"b"', state: "new" },
                { name: "longest", value: "20", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 49 − 29 = 20",
          body: "`duration = 49 - 29 = 20` - exactly the current record, not above it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "releaseTimes",
              values: [9, 29, 49, 50],
              states: { 1: "muted", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "keysPressed",
              values: ["c", "b", "c", "d"],
              chars: true,
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "duration", left: "49", op: "−", right: "29", result: "20" },
          ],
        },
        {
          title: "20 > 20 is False",
          body:
            "The first half of the condition fails - a tie is not strictly greater.\n\nBut the `or` has a second half: `duration == longest and key > best`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "20", op: ">", right: "20", result: "False", verdict: "too-small", verdictText: "not strictly greater" },
            {
              kind: "vars",
              items: [
                { name: "best", value: '"b"' },
                { name: "longest", value: "20" },
              ],
            },
          ],
        },
        {
          title: "Tie-break: c > b → remember c",
          body:
            "`20 == 20` is True and `'c' > 'b'` is True, so the second half of the `or` fires. `best` becomes `'c'`; `longest` stays 20.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "keysPressed",
              values: ["c", "b", "c", "d"],
              chars: true,
              states: { 1: "muted", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "20", op: "==", right: "20", result: "True", verdict: "match", verdictText: "same duration" },
            { kind: "calc", left: "'c'", op: ">", right: "'b'", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "best", value: '"c"', state: "new" },
                { name: "longest", value: "20" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 50 − 49 = 1",
          body: "The last duration is `50 - 49 = 1`, far below 20.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "releaseTimes",
              values: [9, 29, 49, 50],
              states: { 2: "muted", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "keysPressed",
              values: ["c", "b", "c", "d"],
              chars: true,
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", label: "duration", left: "50", op: "−", right: "49", result: "1" },
          ],
        },
        {
          title: "1 is neither greater nor equal",
          body:
            "`1 > 20` is False, and `1 == 20` is False as well - the second half of the `or` stops at the first test. Nothing changes.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "1", op: ">", right: "20", result: "False", verdict: "too-small", verdictText: "no update" },
            { kind: "calc", left: "1", op: "==", right: "20", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "best", value: '"c"' },
                { name: "longest", value: "20" },
              ],
            },
          ],
        },
        {
          title: "Return c",
          body:
            "After a single pass: `best = 'c'`. Every press was read once and only two variables were kept - O(n) time and O(1) extra space.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "keysPressed",
              values: ["c", "b", "c", "d"],
              chars: true,
              states: { 0: "muted", 1: "muted", 2: "found", 3: "muted" },
            },
            { kind: "answer", label: "return", value: "c", sub: "one pass · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
