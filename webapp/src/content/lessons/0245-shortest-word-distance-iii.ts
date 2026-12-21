import type { Lesson } from "../../lib/types";

export const shortestWordDistanceIII: Lesson = {
  question: 245,
  statement:
    "Given an array of strings `wordsDict` and two words `word1` and `word2`, return the shortest distance between any two occurrences of these words, where the distance is the absolute difference of their indexes. `word1` and `word2` may be the same word - then the two occurrences must still be at different positions.",
  example: {
    input: 'wordsDict = ["practice", "makes", "perfect", "coding", "makes"], word1 = "makes", word2 = "makes"',
    output: "3",
    explanation: '"makes" appears at indexes 1 and 4, so the shortest distance is |4 - 1| = 3.',
  },
  tags: ["Array", "String", "Two Pointers"],
  approaches: [
    {
      id: "index-lists-all-pairs",
      name: "Collect indexes, try every pair",
      tagline: "Find where each word sits, then measure every occurrence against every other.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "idx1 = indexes where words[i] == word1",
        "idx2 = indexes where words[i] == word2",
        "best = infinity",
        "for i in idx1:",
        "    for j in idx2:",
        "        if i != j:                 # distinct occurrences only",
        "            best = min(best, |i - j|)",
        "return best",
      ],
      code: `def shortest_word_distance(words, word1, word2):
    idx1 = [i for i, w in enumerate(words) if w == word1]
    idx2 = [i for i, w in enumerate(words) if w == word2]
    best = float("inf")
    for i in idx1:
        for j in idx2:
            if i != j:
                best = min(best, abs(i - j))
    return best`,
      steps: [
        {
          title: "Collect the indexes of word1",
          body:
            "The answer can only be built from positions where the words actually appear, so scan the list once and record them. `\"makes\"` sits at indexes **1** and **4**.\n\nEvery other entry is irrelevant to this pair of words.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 1: "active", 4: "active" },
              caption: 'word1 = "makes"',
            },
            { kind: "vars", items: [{ name: "idx1", value: "[1, 4]", state: "new" }] },
          ],
        },
        {
          title: "word2 gives the same list",
          body:
            "`word2` is also `\"makes\"`, so the second scan finds exactly the same positions: `idx2 = [1, 4]`. `best` starts at infinity because any real gap will beat it.\n\nThe nested loops now compare every index of `idx1` against every index of `idx2` - including each index with itself.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 1: "active", 4: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "idx1", value: "[1, 4]" },
                { name: "idx2", value: "[1, 4]", state: "new" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Pair (1, 1): the same occurrence",
          body:
            "The first pair is index 1 against index 1. The arithmetic gives `1 - 1 = 0`, but both loop variables point at the **same** `\"makes\"` - a word is not at distance 0 from itself, so the `i != j` guard throws this pair away.\n\nWithout that guard, every equal-word case would wrongly answer 0.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 1: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdictText: "same occurrence → skip",
            },
          ],
        },
        {
          title: "Pair (1, 4): 4 − 1 = 3",
          body:
            "Now two different occurrences: `i = 1` and `j = 4`. The distance is `|1 - 4| = 3`, and the arc connects the two cells.\n\nNothing is decided yet - first read the number, then compare it with `best`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 1: "compare", 4: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 4, label: "|1 − 4|", tone: "amber" }],
            },
            { kind: "calc", label: "distance |i − j|", left: "4", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "best = min(∞, 3) = 3",
          body:
            "3 is smaller than infinity, so `best` becomes 3. From now on a pair only matters if its gap is below 3.\n\nThe next pair is `(4, 1)` - the same two cells in the opposite order.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 1: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Pair (4, 1): again 3",
          body:
            "`|4 - 1| = 3` - exactly the best we already have. `min(3, 3)` stays 3, so nothing changes.\n\nOne pair remains: `(4, 4)`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 1: "compare", 4: "compare" },
              pointers: [
                { name: "i", index: 4 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "−",
              right: "1",
              result: "3",
              verdictText: "not smaller than best 3",
            },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "Pair (4, 4) → skipped too",
          body:
            "The last pair is the second occurrence with itself: `4 - 4 = 0`, but again `i == j`, so the guard rejects it.\n\nEvery pair has now been examined.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 4: "compare" },
              pointers: [
                { name: "i", index: 4 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "−",
              right: "4",
              result: "0",
              verdictText: "same occurrence → skip",
            },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "The smallest valid gap was 3, between indexes 1 and 4.\n\nThis approach tries every pair of occurrences, so with two very frequent words it does quadratic work - the next approach fixes that.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 1: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "3", sub: '|4 − 1| between the two "makes"' },
          ],
        },
      ],
    },
    {
      id: "two-pointer-merge",
      name: "Two-pointer merge",
      tagline: "Keep the sorted index lists and walk them together, always moving the smaller index.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "idx1, idx2 = sorted index lists",
        "if word1 == word2:",
        "    return smallest gap between adjacent idx1",
        "best = infinity",
        "p = q = 0",
        "while p < len(idx1) and q < len(idx2):",
        "    best = min(best, |idx1[p] - idx2[q]|)",
        "    if idx1[p] < idx2[q]: p += 1",
        "    else: q += 1",
        "return best",
      ],
      code: `def shortest_word_distance(words, word1, word2):
    idx1 = [i for i, w in enumerate(words) if w == word1]
    idx2 = [i for i, w in enumerate(words) if w == word2]
    if word1 == word2:
        return min(b - a for a, b in zip(idx1, idx1[1:]))
    best = float("inf")
    p = q = 0
    while p < len(idx1) and q < len(idx2):
        best = min(best, abs(idx1[p] - idx2[q]))
        if idx1[p] < idx2[q]:
            p += 1
        else:
            q += 1
    return best`,
      steps: [
        {
          title: "Indexes of 'makes'",
          body:
            "To watch the merge do real work, keep the same list but set `word2 = \"coding\"` - when the words are equal the `if word1 == word2` shortcut answers immediately.\n\nThe first scan records `\"makes\"` at 1 and 4.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 1: "active", 4: "active" },
              caption: 'word1 = "makes", word2 = "coding"',
            },
            { kind: "vars", items: [{ name: "idx1", value: "[1, 4]", state: "new" }] },
          ],
        },
        {
          title: "Indexes of 'coding'",
          body:
            "`\"coding\"` appears once, at index 3, so `idx2 = [3]`. Both lists come out sorted because the scan runs left to right - that is exactly what makes the merge possible.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 1: "active", 3: "found", 4: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "idx1", value: "[1, 4]" },
                { name: "idx2", value: "[3]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Different words → no shortcut",
          body:
            "`word1 == word2` is False, so the adjacent-gap shortcut is skipped. The merge starts with `p = q = 0` and `best = ∞`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "word1", value: '"makes"' },
                { name: "word2", value: '"coding"' },
                { name: "equal", value: "False", state: "muted" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Round 1: compare 1 and 3",
          body:
            "One pointer per list: `p` over `idx1`, `q` over `idx2`. The current candidates are `idx1[0] = 1` and `idx2[0] = 3`, so the gap is `|1 - 3| = 2`.\n\nNo update yet - just the number.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 1: "compare", 3: "compare" },
              pointers: [
                { name: "p", index: 1 },
                { name: "q", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 3, label: "|1 − 3|", tone: "amber" }],
            },
            { kind: "calc", label: "gap", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "p", value: "0" },
                { name: "q", value: "0" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "best = 2, then move p",
          body:
            "`min(∞, 2) = 2`. Which pointer moves? The one on the smaller index: `1 < 3`, so advance `p` to the next `\"makes\"` at 4.\n\nMoving the smaller candidate is the only way the gap can shrink - the larger one stays put as a target for the next candidate.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 3: "active", 4: "active" },
              pointers: [
                { name: "p", index: 4 },
                { name: "q", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "2", state: "found" },
                { name: "p", value: "1", state: "active" },
                { name: "q", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Round 2: compare 4 and 3",
          body:
            "The candidates are now 4 and 3. Gap: `|4 - 3| = 1` - smaller than the current best of 2.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 3: "compare", 4: "compare" },
              pointers: [
                { name: "p", index: 4 },
                { name: "q", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 3, to: 4, label: "|4 − 3|", tone: "amber" }],
            },
            { kind: "calc", label: "gap", left: "4", op: "−", right: "3", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "best = 1, then move q",
          body:
            "`min(2, 1) = 1`. This time `4 > 3`, so `q` advances - and `q = 1` equals `len(idx2)`, so the while loop stops.\n\nNo pair is left to examine.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 3: "found", 4: "found" },
              pointers: [{ name: "p", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "1", state: "found" },
                { name: "q", value: "1 = len(idx2)", state: "muted" },
                { name: "loop", value: "stop", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return best = 1",
          body:
            "The closest pair is `\"coding\"` at 3 right next to `\"makes\"` at 4. Return 1.\n\nThe merge touches each index list once: O(n) to scan the words, O(k) extra memory for the lists.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "makes@4 · coding@3" },
          ],
        },
      ],
    },
    {
      id: "one-pass-last-seen",
      name: "One pass, remember last positions",
      tagline: "Store only the last index of each word and compare whenever both are known.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = infinity",
        "last1 = last2 = -1",
        "for i, w in enumerate(words):",
        "    if w == word1:",
        "        if word1 == word2 and last1 != -1:",
        "            best = min(best, i - last1)",
        "        last1 = i",
        "    elif w == word2:",
        "        last2 = i",
        "    if last1 != -1 and last2 != -1:",
        "        best = min(best, |last1 - last2|)",
        "return best",
      ],
      code: `def shortest_word_distance(words, word1, word2):
    best = float("inf")
    last1 = last2 = -1
    for i, w in enumerate(words):
        if w == word1:
            if word1 == word2 and last1 != -1:
                best = min(best, i - last1)
            last1 = i
        elif w == word2:
            last2 = i
        if last1 != -1 and last2 != -1:
            best = min(best, abs(last1 - last2))
    return best`,
      steps: [
        {
          title: "Two memory slots, one pass",
          body:
            "Instead of collecting every index, remember only the **last** position of each word: `last1` and `last2`, both `-1` (not seen). `best` starts at infinity.\n\nAs soon as both are known, the gap between them is a candidate.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "∞" },
                { name: "last1", value: "−1" },
                { name: "last2", value: "−1" },
              ],
            },
          ],
        },
        {
          title: "i = 1: first 'makes'",
          body:
            "`w == word1`, so we enter the first branch. Before recording it, the code asks whether an earlier `\"makes\"` exists: `last1` is still `-1`, so there is nothing to measure yet.\n\n(`\"practice\"` at 0 matched nothing and changed nothing.)",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "w", value: '"makes"' },
                { name: "last1", value: "−1", state: "muted" },
                { name: "earlier?", value: "none" },
              ],
            },
          ],
        },
        {
          title: "Remember it: last1 = 1",
          body:
            "`last1 = i = 1`. Now the next `\"makes\"` has a previous occurrence to measure against.\n\nAt `i = 2` and `i = 3` (`\"perfect\"`, `\"coding\"`) neither branch fires.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 1: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "last1", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 4: measure 4 − 1",
          body:
            "The second `\"makes\"` is at 4 and `last1 = 1`. Because `word1 == word2`, this is the special same-word branch: the gap is computed against the previous occurrence of the **same** word - `4 - 1 = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 1: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
              connectors: [{ from: 1, to: 4, label: "4 − 1", tone: "amber" }],
            },
            { kind: "calc", label: "same word: i − last1", left: "4", op: "−", right: "1", result: "3" },
            { kind: "vars", items: [{ name: "last1", value: "1" }] },
          ],
        },
        {
          title: "best = min(∞, 3) = 3",
          body:
            "Update `best` to 3, then `last1 = 4`. The bottom check `if last1 != -1 and last2 != -1` never fires in this run - every `\"makes\"` took the first branch, so `last2` stayed `-1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 1: "visited", 4: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "3", state: "found" },
                { name: "last1", value: "4", state: "new" },
                { name: "last2", value: "−1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Loop ends → return 3",
          body:
            "No words left. The smallest gap seen was 3.\n\nEach word is visited once and only two indexes are stored: O(n) time, O(1) space. When the words differ, the same pass compares `last1` with `last2` in the bottom `if` instead.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
