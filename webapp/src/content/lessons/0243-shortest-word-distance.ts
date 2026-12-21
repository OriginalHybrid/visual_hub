import type { Lesson } from "../../lib/types";

export const shortestWordDistance: Lesson = {
  question: 243,
  statement:
    "Given an array of strings `wordsDict` and two different words `word1` and `word2` that both appear in it, return the shortest distance between them - the smallest `|i - j|` over all pairs with `wordsDict[i] == word1` and `wordsDict[j] == word2`.",
  example: {
    input:
      'wordsDict = ["practice", "makes", "perfect", "coding", "makes"], word1 = "coding", word2 = "practice"',
    output: "3",
    explanation: '"coding" sits at index 3 and "practice" at index 0, so the distance is |3 - 0| = 3.',
  },
  tags: ["Array", "String", "Two Pointers"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every position of word1 against every position of word2.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = inf",
        "for i in 0..n-1:",
        "    if words[i] != word1: continue",
        "    for j in 0..n-1:",
        "        if words[j] == word2:",
        "            best = min(best, |i - j|)",
        "return best",
      ],
      code: `def shortest_distance(words, word1, word2):
    best = float("inf")
    n = len(words)
    for i in range(n):
        if words[i] != word1:
            continue
        for j in range(n):
            if words[j] == word2:
                best = min(best, abs(i - j))
    return best`,
      steps: [
        {
          title: "Every matching pair is a candidate",
          body:
            "The most literal reading: walk every index `i` that holds `word1`, then every index `j` that holds `word2`, and keep the smallest `|i - j|`.\n\nStart with `best = ∞` so the first real distance always wins.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "word1", value: "coding" },
                { name: "word2", value: "practice" },
                { name: "best", value: "∞" },
                { name: "n", value: "5" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 'practice' is not word1",
          body:
            'The outer loop only stops at occurrences of `word1 = "coding"`. Index 0 holds `"practice"`, so the check fails and `continue` skips to the next `i`.\n\nNothing is computed here - there is no pair yet.',
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "words[i]", value: '"practice"', state: "active" },
                { name: "word1", value: '"coding"' },
                { name: "match?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 'coding' matches",
          body:
            'Index 3 is the only `"coding"`, so `i = 3` and the inner loop starts scanning `j` from 0.\n\nEvery `j` in 0..4 is now a potential partner.',
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active", 4: "muted" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "j = 0 matches → compute |3 − 0|",
          body:
            'The inner loop reaches `j = 0`, which holds `word2 = "practice"`. Before touching `best`, compute the distance of this pair: `|3 - 0| = 3`.',
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 0: "compare", 3: "active" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 0, tone: "mint" },
              ],
              connectors: [{ from: 3, to: 0, label: "|3 − 0|", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "−", right: "0", result: "3" },
          ],
        },
        {
          title: "best = min(∞, 3) = 3",
          body:
            "The candidate 3 beats the current best ∞, so `best` becomes 3.\n\n`j` keeps scanning 1..4, but none of those cells holds `\"practice\"`, so no smaller candidate appears.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 0: "found", 3: "active", 1: "muted", 2: "muted", 4: "muted" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best (before)", value: "∞", state: "muted" },
                { name: "best (after)", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "No other j matches",
          body:
            '`j = 1..4` are `"makes"`, `"perfect"`, `"coding"`, `"makes"` - none equals `"practice"`, so the inner loop ends without another update.\n\nThe outer loop moves on too, but index 3 was the only `"coding"`.',
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 0: "found", 3: "active", 1: "muted", 2: "muted", 4: "muted" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "All pairs were checked and the smallest distance was 3. Here there was exactly one pair, but in the worst case the nested loops compare every occurrence of `word1` with every occurrence of `word2` - up to n² pairs.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 0: "found", 3: "found", 1: "out", 2: "out", 4: "out" },
            },
            { kind: "answer", label: "return", value: "3", sub: "|3 − 0|" },
          ],
        },
      ],
    },
    {
      id: "index-lists-merge",
      name: "Index lists + merge",
      tagline: "Collect each word's positions once, then merge the two sorted lists like a zipper.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "pos1, pos2 = [], []",
        "for i, w in enumerate(words):",
        "    if w == word1: pos1.append(i)",
        "    elif w == word2: pos2.append(i)",
        "best, i, j = inf, 0, 0",
        "while i < len(pos1) and j < len(pos2):",
        "    best = min(best, |pos1[i] - pos2[j]|)",
        "    if pos1[i] < pos2[j]: i += 1",
        "    else: j += 1",
        "return best",
      ],
      code: `def shortest_distance(words, word1, word2):
    pos1, pos2 = [], []
    for i, w in enumerate(words):
        if w == word1:
            pos1.append(i)
        elif w == word2:
            pos2.append(i)
    best = float("inf")
    i = j = 0
    while i < len(pos1) and j < len(pos2):
        best = min(best, abs(pos1[i] - pos2[j]))
        if pos1[i] < pos2[j]:
            i += 1
        else:
            j += 1
    return best`,
      steps: [
        {
          title: "One pass, two position lists",
          body:
            "Instead of re-checking the array later, record where each word lives: `pos1` for `word1`, `pos2` for `word2`.\n\nScanning left to right keeps both lists sorted. Here `pos1 = [3]` (coding) and `pos2 = [0]` (practice) - `\"makes\"` appears twice but is neither word, so it lands in no list.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 0: "found", 3: "found", 1: "muted", 2: "muted", 4: "muted" },
            },
            {
              kind: "hash",
              label: "positions kept",
              entries: [
                { key: "coding", value: "[3]", state: "new" },
                { key: "practice", value: "[0]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pointers on the fronts: 3 vs 0",
          body:
            "Set `i = j = 0` and `best = ∞`. The merge only ever looks at the current front of each list.\n\nRight now that is `pos1[0] = 3` and `pos2[0] = 0`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "pos1 (coding)",
              values: [3],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "pos2 (practice)",
              values: [0],
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "best", value: "∞" }] },
          ],
        },
        {
          title: "Compute the gap: |3 − 0| = 3",
          body:
            "First the arithmetic, before any decision: the distance between the two front elements is `|3 - 0| = 3`.\n\n`best` is still ∞, so this candidate is guaranteed to improve it.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "pos1 (coding)",
              values: [3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "pos2 (practice)",
              values: [0],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "0",
              result: "3",
              verdict: "match",
              verdictText: "3 < ∞ → new best",
            },
          ],
        },
        {
          title: "best = min(∞, 3) = 3",
          body:
            "Store the winner: `best = 3`. Any later pair must now be strictly closer than 3 to matter.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "best (before)", value: "∞", state: "muted" },
                { name: "best (after)", value: "3", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "pos1 (coding)",
              values: [3],
              states: { 0: "found" },
            },
            {
              kind: "array",
              label: "pos2 (practice)",
              values: [0],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "0 < 3 → advance j",
          body:
            "Now the merge decision. `pos2[j] = 0` is the smaller index, so move `j` right.\n\nWhy is that safe? Every later element of `pos1` is at least 3, so pairing it with 0 can only give a gap of 3 or more - index 0 has already met its best possible partner. Advancing the smaller side discards it forever.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "pos1 (coding)",
              values: [3],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "pos2 (practice)",
              values: [0],
              states: { 0: "out" },
              pointers: [{ name: "j", index: 0, tone: "muted" }],
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "0 → 1", state: "active" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "j is past the end → stop",
          body:
            "The `while` loop needs a current element in both lists. `j = 1` equals `len(pos2) = 1`, so the loop exits.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "pos2 (practice)",
              values: [0],
              states: { 0: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "1 (end)", state: "muted" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "Both lists are exhausted and `best = 3` is the answer. Each merge step advances one pointer, so a query costs at most a + b moves instead of a·b pairs.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "positions",
              entries: [
                { key: "coding", value: "[3]" },
                { key: "practice", value: "[0]" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(a + b) merge" },
          ],
        },
      ],
    },
    {
      id: "one-pass-last-seen",
      name: "One pass, last seen",
      tagline: "Only the most recent index of each word can be part of the closest pair - remember just those two.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "best = inf",
        "index1 = index2 = None",
        "for i, w in enumerate(words):",
        "    if w == word1: index1 = i",
        "    elif w == word2: index2 = i",
        "    if index1 is not None and index2 is not None:",
        "        best = min(best, |index1 - index2|)",
        "return best",
      ],
      code: `def shortest_distance(words, word1, word2):
    best = float("inf")
    index1 = index2 = None
    for i, w in enumerate(words):
        if w == word1:
            index1 = i
        elif w == word2:
            index2 = i
        if index1 is not None and index2 is not None:
            best = min(best, abs(index1 - index2))
    return best`,
      steps: [
        {
          title: "Only the last index matters",
          body:
            "Key observation: for any occurrence of `word1`, the closest `word2` is either the nearest one before it or the nearest one after it. Keeping the **most recent** index of each word is therefore enough - no lists needed.\n\nStart with both indices empty (`None`) and `best = ∞`.",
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
                { name: "index1", value: "–", state: "muted" },
                { name: "index2", value: "–", state: "muted" },
                { name: "best", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 'practice' → index2 = 0",
          body:
            'Scan left to right. At index 0 the word is `"practice"`, which equals `word2`, so remember `index2 = 0`.\n\n`index1` is still `None`, so no distance can be computed yet.',
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "index1", value: "–", state: "muted" },
                { name: "index2", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1, 2: neither word",
          body:
            '`"makes"` and `"perfect"` match neither word, so both remembered indices stay as they were. Only matching cells ever move a pointer.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 1: "compare", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "index1", value: "–", state: "muted" },
                { name: "index2", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 'coding' → index1 = 3",
          body:
            "Now `index1 = 3`. For the first time both indices exist - `index1 = 3` and `index2 = 0` - so a distance becomes computable.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 0: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "index1", value: "3", state: "new" },
                { name: "index2", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Compute |3 − 0| = 3",
          body:
            "Both indices are known, so compute their gap exactly as before: `|3 - 0| = 3`.\n\nThe current best is ∞, so this candidate will replace it.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 0: "compare", 3: "compare" },
              connectors: [{ from: 0, to: 3, label: "|3 − 0|", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "0",
              result: "3",
              verdict: "match",
              verdictText: "3 < ∞ → new best",
            },
          ],
        },
        {
          title: "best = min(∞, 3) = 3",
          body:
            "Update `best` to 3. From here on, a future occurrence only helps if it lands within 3 of the other word's last index.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "best (before)", value: "∞", state: "muted" },
                { name: "best (after)", value: "3", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 0: "found", 3: "found" },
            },
          ],
        },
        {
          title: "i = 4: 'makes' matches neither",
          body:
            'The last word is `"makes"`, which is neither target, so nothing changes and the loop ends with `best = 3`.',
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 4: "compare", 0: "found", 3: "found" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "One pass, two remembered indices, no extra list: O(n) time and O(1) space. This is the optimal approach - and the exact scan #244's design will reuse across queries.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "wordsDict",
              values: ["practice", "makes", "perfect", "coding", "makes"],
              states: { 0: "found", 3: "found", 1: "out", 2: "out", 4: "out" },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
