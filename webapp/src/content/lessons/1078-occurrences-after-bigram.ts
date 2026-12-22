import type { Lesson } from "../../lib/types";

export const occurrencesAfterBigram: Lesson = {
  question: 1078,
  statement:
    "Given a string `text` and two words `first` and `second`, return every word that immediately follows an occurrence of the bigram `first second` in `text`, in order. Words are separated by single spaces and occurrences may overlap.",
  example: {
    input: 'text = "alice is a good girl she is a good student", first = "a", second = "good"',
    output: '["girl", "student"]',
    explanation: '"a good girl" and "a good student" are the two places where the bigram "a good" appears.',
  },
  tags: ["String", "Simulation"],
  approaches: [
    {
      id: "split-scan",
      name: "Split + index scan",
      tagline: "Turn the sentence into a list of words and test every starting index.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "words = text.split()",
        "result = []",
        "for i in range(len(words) - 2):",
        "    if words[i] == first and words[i+1] == second:",
        "        result.append(words[i+2])",
        "return result",
      ],
      code: `def find_occurrences(text, first, second):
    words = text.split()
    result = []
    for i in range(len(words) - 2):
        if words[i] == first and words[i + 1] == second:
            result.append(words[i + 2])
    return result`,
      steps: [
        {
          title: "Split the sentence into 10 words",
          body:
            "`text.split()` cuts the sentence on spaces, turning it into an indexable list of 10 words.\n\nA bigram needs a word after it, so the loop only tries starts `i = 0..7` - from `i = 8` there would be no third word.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: '"a"' },
                { name: "second", value: '"good"' },
                { name: "n", value: "10" },
              ],
            },
          ],
        },
        {
          title: 'i = 0: "alice" vs "a"',
          body:
            'Compare only the first slot: `words[0] = "alice"` against `first = "a"`. They differ, so `and` short-circuits - the second comparison never runs.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "first check", left: '"alice"', op: "==", right: '"a"', result: "False" },
          ],
        },
        {
          title: 'i = 1: "is" vs "a"',
          body:
            'Same story at the next index: `words[1] = "is"` is not `"a"`. The pair is impossible, so move `i` one step right.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "first check", left: '"is"', op: "==", right: '"a"', result: "False" },
          ],
        },
        {
          title: 'i = 2: "a" matches first',
          body:
            '`words[2] = "a"` equals `first`, so the left half of the `and` is `True` - and only now does Python evaluate the right half against `words[3]`.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              label: "first check",
              left: '"a"',
              op: "==",
              right: '"a"',
              result: "True",
              verdict: "match",
              verdictText: "left half true → check the right half",
            },
          ],
        },
        {
          title: 'Now second: "good" vs "good"',
          body:
            '`words[3] = "good"` equals `second = "good"`. Both halves are `True`, so this index produces a third word.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              states: { 2: "active", 3: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              label: "second check",
              left: '"good"',
              op: "==",
              right: '"good"',
              result: "True",
              verdict: "match",
              verdictText: "both halves true → take words[i+2]",
            },
          ],
        },
        {
          title: 'Take the third word: "girl"',
          body:
            "Append `words[2 + 2] = words[4] = \"girl\"`. The words themselves do not move - only `result` grows.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              states: { 2: "found", 3: "found", 4: "found" },
              connectors: [{ from: 2, to: 4, label: "a good → girl", tone: "mint" }],
            },
            { kind: "array", label: "result", values: ["girl"], states: { 0: "found" } },
          ],
        },
        {
          title: "Four misses in a row → i = 7",
          body:
            "`good`, `girl`, `she`, `is` - none of the next four words equals `first`, so each iteration fails on the first check. The loop lands on `i = 7`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              states: { 2: "found", 3: "out", 4: "out", 5: "out", 6: "out" },
              pointers: [{ name: "i", index: 7 }],
            },
            {
              kind: "vars",
              items: [
                { name: "words[3..6]", value: "good, girl, she, is" },
                { name: 'any == "a"?', value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'i = 7: both words match again',
          body:
            '`words[7] = "a"` equals `first`, and `words[8] = "good"` equals `second` - the same bigram, further right.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              states: { 7: "active", 8: "compare" },
              pointers: [{ name: "i", index: 7 }],
            },
            { kind: "calc", label: "first check", left: '"a"', op: "==", right: '"a"', result: "True", verdict: "match" },
            { kind: "calc", label: "second check", left: '"good"', op: "==", right: '"good"', result: "True", verdict: "match" },
          ],
        },
        {
          title: 'Append "student"',
          body:
            'The third word is `words[9] = "student"`. `result` is now `["girl", "student"]`.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              states: { 7: "found", 8: "found", 9: "found" },
              connectors: [{ from: 7, to: 9, label: "a good → student", tone: "mint" }],
            },
            {
              kind: "array",
              label: "result",
              values: ["girl", "student"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Loop ends → return the list",
          body:
            "`i = 8` is no longer a valid start (`8 + 2 = 10` is past the end), so the loop stops.\n\nBoth matches were collected in order: `[\"girl\", \"student\"]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              states: { 2: "found", 3: "found", 4: "found", 7: "found", 8: "found", 9: "found" },
            },
            { kind: "answer", label: "return", value: '["girl", "student"]', sub: 'the words after each "a good"' },
          ],
        },
      ],
    },
    {
      id: "zip-triples",
      name: "Adjacent triples with zip",
      tagline: "Zip three shifted copies of the word list so each tuple is already one triple.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "words = text.split()",
        "result = []",
        "triples = zip(words, words[1:], words[2:])",
        "for w1, w2, w3 in triples:",
        "    if w1 == first and w2 == second:",
        "        result.append(w3)",
        "return result",
      ],
      code: `def find_occurrences(text, first, second):
    words = text.split()
    result = []
    for w1, w2, w3 in zip(words, words[1:], words[2:]):
        if w1 == first and w2 == second:
            result.append(w3)
    return result`,
      steps: [
        {
          title: "Three shifted copies line up",
          body:
            "`words[1:]` is the list shifted one place left, `words[2:]` shifted two. `zip` walks all three at once, so tuple `k` is exactly `words[k], words[k+1], words[k+2]`.\n\nThe shortest input has 8 elements, so there are 8 triples.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              caption: "triple k = words[k] + words[k+1] + words[k+2]",
            },
            {
              kind: "vars",
              items: [
                { name: "words[1:]", value: "is, a, good, girl, she, is, a, good, student" },
                { name: "words[2:]", value: "a, good, girl, she, is, a, good, student" },
                { name: "triples", value: "min(10, 9, 8) = 8" },
              ],
            },
          ],
        },
        {
          title: "Triple 1: (alice, is, a)",
          body:
            '`w1 = "alice"` is compared with `first = "a"` - no match, so `w2` is not even checked.',
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              states: { 0: "active", 1: "muted", 2: "muted" },
            },
            { kind: "calc", left: '"alice"', op: "==", right: '"a"', result: "False" },
          ],
        },
        {
          title: "Triple 2: (is, a, good)",
          body:
            '`w1 = "is"` also fails, even though the next word happens to be `"a"`. The bigram must start at `w1` - a match in the middle of the triple does not count.',
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              states: { 1: "active", 2: "muted", 3: "muted" },
            },
            { kind: "calc", left: '"is"', op: "==", right: '"a"', result: "False" },
          ],
        },
        {
          title: "Triple 3: (a, good, girl) matches",
          body:
            'Now both checks succeed: `w1 = "a"` and `w2 = "good"`. The third element of the tuple is the word we want.',
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              states: { 2: "active", 3: "active", 4: "compare" },
            },
            { kind: "calc", left: '"a"', op: "==", right: '"a"', result: "True", verdict: "match" },
            { kind: "calc", left: '"good"', op: "==", right: '"good"', result: "True", verdict: "match" },
          ],
        },
        {
          title: 'Append "girl"',
          body: "`result.append(w3)` stores the third word of the matching triple.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              states: { 2: "found", 3: "found", 4: "found" },
              connectors: [{ from: 2, to: 4, label: "triple 3", tone: "mint" }],
            },
            { kind: "array", label: "result", values: ["girl"], states: { 0: "found" } },
          ],
        },
        {
          title: "Triples 4-7 start with other words",
          body:
            'The first elements are `good`, `girl`, `she`, `is` - none equals `"a"`, so all four triples are rejected on the first check.',
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              states: { 3: "out", 4: "out", 5: "out", 6: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "w1 values", value: "good, girl, she, is" },
                { name: 'any == "a"?', value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Triple 8: (a, good, student)",
          body:
            "The last tuple starts with the bigram again: `a` then `good`. Both comparisons are `True`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              states: { 7: "active", 8: "active", 9: "compare" },
            },
            { kind: "calc", left: '"a"', op: "==", right: '"a"', result: "True", verdict: "match" },
            { kind: "calc", left: '"good"', op: "==", right: '"good"', result: "True", verdict: "match" },
          ],
        },
        {
          title: 'Append "student"',
          body: "The second match adds the final word. `result` is complete.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              states: { 7: "found", 8: "found", 9: "found" },
              connectors: [{ from: 7, to: 9, label: "triple 8", tone: "mint" }],
            },
            {
              kind: "array",
              label: "result",
              values: ["girl", "student"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Return 2 words",
          body:
            "`zip` stops when the shortest shifted list is exhausted, so no index arithmetic and no out-of-range bugs.\n\nThe result is `[\"girl\", \"student\"]`.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: '["girl", "student"]', sub: "8 triples checked, 2 matched" }],
        },
      ],
    },
    {
      id: "streaming-history",
      name: "Streaming scan (no split)",
      tagline: "Walk the text word by word, keeping only the last two words - O(1) extra space.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "result = []",
        "prev2 = prev1 = None",
        "start = 0",
        "while start < len(text):",
        "    word = next word at start",
        "    if prev2 == first and prev1 == second:",
        "        result.append(word)",
        "    prev2, prev1 = prev1, word",
        "    start = end + 1",
        "return result",
      ],
      code: `def find_occurrences(text, first, second):
    result = []
    prev2 = prev1 = None
    start = 0
    while start < len(text):
        end = text.find(' ', start)
        if end == -1:
            end = len(text)
        word = text[start:end]
        if prev2 == first and prev1 == second:
            result.append(word)
        prev2, prev1 = prev1, word
        start = end + 1
    return result`,
      steps: [
        {
          title: "Start: no history yet",
          body:
            "`result` is empty, both history slots are `None`, and `start` points at the first character. Each pass reads one word and remembers it for the next two checks.\n\nThe array below is only the text drawn word by word - the code never builds it.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "text",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              indexLabels: [0, 6, 9, 11, 16, 21, 25, 28, 30, 35],
              window: { from: 0, to: 0 },
              caption: "small number = character offset of the word",
            },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "None" },
                { name: "prev1", value: "None" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: 'Read "alice": prev2 is None',
          body:
            'Before storing the word, check the older history. `prev2` is `None`, which is not `"a"` → no append.\n\nThen shift: `prev2, prev1 = prev1, word` leaves `prev2 = None`, `prev1 = "alice"`.',
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "text",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              indexLabels: [0, 6, 9, 11, 16, 21, 25, 28, 30, 35],
              states: { 0: "active" },
              window: { from: 0, to: 0 },
            },
            { kind: "calc", label: "prev2 == first", left: "None", op: "==", right: '"a"', result: "False" },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "None" },
                { name: "prev1", value: "alice", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'Read "is": history is (None, alice)',
          body:
            '`prev2` is still `None` → no append. Shift: `prev2 = "alice"`, `prev1 = "is"`. The two-slot history is now full.',
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "text",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              indexLabels: [0, 6, 9, 11, 16, 21, 25, 28, 30, 35],
              states: { 0: "visited", 1: "active" },
              window: { from: 0, to: 1 },
            },
            { kind: "calc", label: "prev2 == first", left: "None", op: "==", right: '"a"', result: "False" },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "alice" },
                { name: "prev1", value: "is", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'Read "a": history is (alice, is)',
          body:
            '`prev2 = "alice"` is not `"a"` → no append. Shift: `prev2 = "is"`, `prev1 = "a"`.',
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "text",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              indexLabels: [0, 6, 9, 11, 16, 21, 25, 28, 30, 35],
              states: { 0: "visited", 1: "visited", 2: "active" },
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "prev2 == first", left: '"alice"', op: "==", right: '"a"', result: "False" },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "is" },
                { name: "prev1", value: "a", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'Read "good": history is (is, a)',
          body:
            'The history holds `("is", "a")`. `prev2` is `"is"`, not `"a"` → no append.\n\nShift: `prev2 = "a"`, `prev1 = "good"` - the bigram is finally lined up for the next word.',
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "text",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              indexLabels: [0, 6, 9, 11, 16, 21, 25, 28, 30, 35],
              states: { 2: "visited", 3: "active" },
              window: { from: 1, to: 3 },
            },
            { kind: "calc", label: "prev2 == first", left: '"is"', op: "==", right: '"a"', result: "False" },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "a" },
                { name: "prev1", value: "good", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'Read "girl": both history words match',
          body:
            'Compute the two comparisons before deciding: `prev2 = "a"` equals `first`, and `prev1 = "good"` equals `second`. Both are `True`.',
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "text",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              indexLabels: [0, 6, 9, 11, 16, 21, 25, 28, 30, 35],
              states: { 2: "compare", 3: "compare", 4: "active" },
              window: { from: 2, to: 4 },
            },
            { kind: "calc", label: "prev2 == first", left: '"a"', op: "==", right: '"a"', result: "True", verdict: "match" },
            { kind: "calc", label: "prev1 == second", left: '"good"', op: "==", right: '"good"', result: "True", verdict: "match" },
          ],
        },
        {
          title: 'Both match → append "girl"',
          body:
            "The condition is `True`, so the current word joins the result. Then it shifts into the history: `prev2 = \"good\"`, `prev1 = \"girl\"`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "text",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              indexLabels: [0, 6, 9, 11, 16, 21, 25, 28, 30, 35],
              states: { 2: "found", 3: "found", 4: "found" },
              window: { from: 2, to: 4 },
            },
            { kind: "array", label: "result", values: ["girl"], states: { 0: "found" } },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "good" },
                { name: "prev1", value: "girl" },
              ],
            },
          ],
        },
        {
          title: 'Read "she": history is (good, girl)',
          body:
            '`prev2 = "good"` is not `"a"` → no append. Shift to `("girl", "she")`.',
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "text",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              indexLabels: [0, 6, 9, 11, 16, 21, 25, 28, 30, 35],
              states: { 4: "visited", 5: "active" },
              window: { from: 3, to: 5 },
            },
            { kind: "calc", label: "prev2 == first", left: '"good"', op: "==", right: '"a"', result: "False" },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "girl" },
                { name: "prev1", value: "she", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'Read "is" and "a": still no match',
          body:
            'For `is` the history is `("girl", "she")`; for `a` it is `("she", "is")`. In both cases `prev2` is not `"a"` → no append.\n\nAfter `a` the history becomes `("is", "a")`.',
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "text",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              indexLabels: [0, 6, 9, 11, 16, 21, 25, 28, 30, 35],
              states: { 5: "visited", 6: "visited", 7: "active" },
              window: { from: 5, to: 7 },
            },
            { kind: "calc", label: "prev2 == first at a", left: '"she"', op: "==", right: '"a"', result: "False" },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "is" },
                { name: "prev1", value: "a", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'Read "good": history is (is, a)',
          body:
            '`prev2 = "is"` fails the first check → no append. Shift: `prev2 = "a"`, `prev1 = "good"` - the bigram is lined up once more.',
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "text",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              indexLabels: [0, 6, 9, 11, 16, 21, 25, 28, 30, 35],
              states: { 7: "visited", 8: "active" },
              window: { from: 6, to: 8 },
            },
            { kind: "calc", label: "prev2 == first", left: '"is"', op: "==", right: '"a"', result: "False" },
            {
              kind: "vars",
              items: [
                { name: "prev2", value: "a" },
                { name: "prev1", value: "good", state: "new" },
              ],
            },
          ],
        },
        {
          title: 'Read "student": both match',
          body:
            '`prev2 = "a"` and `prev1 = "good"` - both comparisons are `True`, so `"student"` will be appended.',
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "text",
              values: ["alice", "is", "a", "good", "girl", "she", "is", "a", "good", "student"],
              indexLabels: [0, 6, 9, 11, 16, 21, 25, 28, 30, 35],
              states: { 7: "compare", 8: "compare", 9: "active" },
              window: { from: 7, to: 9 },
            },
            { kind: "calc", label: "prev2 == first", left: '"a"', op: "==", right: '"a"', result: "True", verdict: "match" },
            { kind: "calc", label: "prev1 == second", left: '"good"', op: "==", right: '"good"', result: "True", verdict: "match" },
          ],
        },
        {
          title: "Append → start passes the end → return",
          body:
            'The last word is appended, then `start = end + 1` moves past the string and the `while` ends.\n\nOnly two words and one word slice are alive at any moment - O(1) extra space. Return `["girl", "student"]`.',
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "array", label: "result", values: ["girl", "student"], states: { 0: "found", 1: "found" } },
            { kind: "answer", label: "return", value: '["girl", "student"]', sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
