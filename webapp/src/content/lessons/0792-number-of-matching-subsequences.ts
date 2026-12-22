import type { Lesson } from "../../lib/types";

export const numberOfMatchingSubsequences: Lesson = {
  question: 792,
  statement:
    "Given a string `s` and an array of strings `words`, return how many strings in `words` are subsequences of `s`. A subsequence keeps the characters in their original relative order, but they do not need to be contiguous.",
  example: {
    input: 's = "abcde", words = ["a", "bb", "acd", "ace"]',
    output: "3",
    explanation: '"a", "acd" and "ace" can all be read inside "abcde"; "bb" needs two b\'s.',
  },
  tags: ["Hash Table", "String", "Two Pointers"],
  approaches: [
    {
      id: "check-each-word",
      name: "Check each word with two pointers",
      tagline: "Walk s once per word, advancing in the word whenever a character matches.",
      time: "O(W · n)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "for word in words:",
        "    i = 0",
        "    for ch in s:",
        "        if i < len(word) and word[i] == ch:",
        "            i += 1",
        "    if i == len(word):",
        "        total += 1",
        "return total",
      ],
      code: `def num_matching_subseq(s, words):
    total = 0
    for word in words:
        i = 0
        for ch in s:
            if i < len(word) and word[i] == ch:
                i += 1
        if i == len(word):
            total += 1
    return total`,
      steps: [
        {
          title: "Word 'a': i = 0",
          body:
            "To test one word, walk `s` and keep an index `i` into the word: whenever `word[i]` equals the current character of `s`, the word has matched one more character. `i` is how much of the word is matched so far.\n\nFirst word is 'a', `i = 0`, `total = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "words", values: ["a", "bb", "acd", "ace"], pointers: [{ name: "word", index: 0 }] },
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c", "d", "e"] },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "total", value: "0" }] },
          ],
        },
        {
          title: "ch = 'a' matches word[0] → i = 1",
          body:
            "At index 0 of `s`, `ch = 'a'` and `word[0] = 'a'` - they are equal, so `i` advances from 0 to 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c", "d", "e"], states: { 0: "found" }, pointers: [{ name: "ch", index: 0 }] },
            { kind: "array", label: "word", chars: true, values: ["a"], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "word[0]", value: "'a'" }, { name: "ch", value: "'a'" }, { name: "equal?", value: "yes", state: "found" }, { name: "i", value: "0 → 1", state: "found" }] },
          ],
        },
        {
          title: "'a' fully matched → total = 1",
          body:
            "After the scan `i = 1` and `len('a') = 1` - equal, so `total` becomes 1.\n\nThe next word gets a fresh `i = 0`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "len('a')", value: "1" }, { name: "equal?", value: "yes", state: "found" }, { name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Word 'bb': 'b' at index 1 → i = 1",
          body:
            "`i` resets to 0 for 'bb'. Scanning `s`, 'a' does not match 'b', but the 'b' at index 1 does: `word[0] = 'b'` matches and `i` becomes 1.\n\nThe second 'b' of the word is still unmatched.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c", "d", "e"], states: { 0: "muted", 1: "found", 2: "muted", 3: "muted", 4: "muted" }, pointers: [{ name: "ch", index: 1 }] },
            { kind: "array", label: "word", chars: true, values: ["b", "b"], states: { 0: "found", 1: "active" } },
            { kind: "vars", items: [{ name: "word[0]", value: "'b'" }, { name: "ch", value: "'b'" }, { name: "equal?", value: "yes", state: "found" }, { name: "i", value: "0 → 1", state: "found" }] },
          ],
        },
        {
          title: "'bb' unfinished → not counted",
          body:
            "The scan ends with `i = 1`, but `len('bb') = 2`. The two values are not equal, so `total` stays 1.\n\nNotice: 'a' at index 0 was compared too and never matched - that is the wasted work this approach repeats for every word.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["b", "b"], states: { 0: "found", 1: "out" } },
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "len('bb')", value: "2" }, { name: "equal?", value: "no", state: "muted" }, { name: "total", value: "1" }] },
          ],
        },
        {
          title: "Word 'acd': a, c, d all match",
          body:
            "For 'acd' the scan finds each needed character in turn: 'a' at 0 (`i` → 1), 'c' at 2 (`i` → 2), 'd' at 3 (`i` → 3). Every advance is a match of `word[i]` with the current `ch`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c", "d", "e"], states: { 0: "found", 1: "muted", 2: "found", 3: "found", 4: "muted" } },
            { kind: "array", label: "word", chars: true, values: ["a", "c", "d"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "vars", items: [{ name: "i", value: "3" }] },
          ],
        },
        {
          title: "'acd' complete → total = 2",
          body: "`i = 3 = len('acd')`, so this word counts too: `total = 2`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "vars", items: [{ name: "i", value: "3" }, { name: "len('acd')", value: "3" }, { name: "equal?", value: "yes", state: "found" }, { name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Word 'ace': a, c, e match",
          body:
            "Same story: 'a' at 0, 'c' at 2, 'e' at 4 - `i` climbs to 3. The 'b' and 'd' cells are simply skipped.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c", "d", "e"], states: { 0: "found", 1: "muted", 2: "found", 3: "muted", 4: "found" } },
            { kind: "array", label: "word", chars: true, values: ["a", "c", "e"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "vars", items: [{ name: "i", value: "3" }] },
          ],
        },
        {
          title: "'ace' complete → total = 3",
          body:
            "`i = 3 = len('ace')`, so `total = 3`. All words are done.\n\nThe cost: one full scan of `s` per word - O(W · n).",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "words", values: ["a", "bb", "acd", "ace"], states: { 0: "found", 1: "out", 2: "found", 3: "found" } },
            { kind: "vars", items: [{ name: "total", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body: "Three of the four words are subsequences of \"abcde\".",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "3 of 4 words are subsequences" }],
        },
      ],
    },
    {
      id: "next-index-table",
      name: "Next-occurrence table",
      tagline: "Precompute where each character next appears, then each word jumps straight through s.",
      time: "O(26 · n + L)",
      space: "O(26 · n)",
      pseudocode: [
        "n = len(s)",
        "nxt = [{} for _ in range(n + 1)]",
        "for i in range(n - 1, -1, -1):",
        "    nxt[i] = dict(nxt[i + 1])",
        "    nxt[i][s[i]] = i",
        "total = 0",
        "for word in words:",
        "    pos = 0",
        "    for ch in word:",
        "        j = nxt[pos].get(ch, -1)",
        "        if j == -1: break",
        "        pos = j + 1",
        "    else:",
        "        total += 1",
        "return total",
      ],
      code: `def num_matching_subseq(s, words):
    n = len(s)
    nxt = [{} for _ in range(n + 1)]
    for i in range(n - 1, -1, -1):
        nxt[i] = dict(nxt[i + 1])
        nxt[i][s[i]] = i
    total = 0
    for word in words:
        pos = 0
        for ch in word:
            j = nxt[pos].get(ch, -1)
            if j == -1:
                break
            pos = j + 1
        else:
            total += 1
    return total`,
      steps: [
        {
          title: "Empty rows, filled from the right",
          body:
            "`nxt[pos][c]` will store the first index ≥ `pos` where `c` appears, or -1. Rows are positions 0…5 (5 = past the end), columns are a…e.\n\nEvery row starts empty - we fill them from the last position backwards.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c", "d", "e"] },
            {
              kind: "matrix",
              label: "nxt",
              rows: [
                ["-", "-", "-", "-", "-"],
                ["-", "-", "-", "-", "-"],
                ["-", "-", "-", "-", "-"],
                ["-", "-", "-", "-", "-"],
                ["-", "-", "-", "-", "-"],
                ["-", "-", "-", "-", "-"],
              ],
              caption: "6 rows (positions 0…5) × 5 columns (a…e)",
            },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "i = 4: copy row 5, set 'e' → 4",
          body:
            "`nxt[4] = dict(nxt[5])` copies the empty row, then `nxt[4]['e'] = 4` because `s[4] = 'e'`. Row 3 repeats it: copy row 4, then add `'d' → 3`.\n\nEach row is the row below plus one entry - that is why every lookup is O(1).",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c", "d", "e"], states: { 3: "muted", 4: "active" }, pointers: [{ name: "i", index: 4 }] },
            {
              kind: "matrix",
              label: "nxt",
              rows: [
                ["-", "-", "-", "-", "-"],
                ["-", "-", "-", "-", "-"],
                ["-", "-", "-", "-", "-"],
                ["-", "-", "-", 3, 4],
                ["-", "-", "-", "-", 4],
                ["-", "-", "-", "-", "-"],
              ],
              states: { "4,4": "found", "3,3": "found", "3,4": "visited" },
              caption: "row 3 = {e: 4, d: 3}",
            },
          ],
        },
        {
          title: "Rows 2, 1, 0 complete",
          body:
            "Repeating for `i = 2, 1, 0` adds `'c' → 2`, `'b' → 1`, `'a' → 0`. The final table answers \"where is c at or after position 1?\" with a single cell read: row 1, column c → 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "nxt",
              rows: [
                [0, 1, 2, 3, 4],
                ["-", 1, 2, 3, 4],
                ["-", "-", 2, 3, 4],
                ["-", "-", "-", 3, 4],
                ["-", "-", "-", "-", 4],
                ["-", "-", "-", "-", "-"],
              ],
              states: { "1,2": "found" },
              caption: "columns a b c d e · rows pos 0…5 · nxt[1]['c'] = 2",
            },
          ],
        },
        {
          title: "Word 'a': nxt[0]['a'] = 0 → pos = 1",
          body:
            "Now each word jumps instead of scanning. `pos` is where the search continues. For 'a': cell (0, a) holds 0, so the match is at index 0 and `pos = 0 + 1 = 1`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "nxt",
              rows: [
                [0, 1, 2, 3, 4],
                ["-", 1, 2, 3, 4],
                ["-", "-", 2, 3, 4],
                ["-", "-", "-", 3, 4],
                ["-", "-", "-", "-", 4],
                ["-", "-", "-", "-", "-"],
              ],
              states: { "0,0": "found" },
              caption: "nxt[0]['a'] = 0",
            },
            { kind: "array", label: "word", chars: true, values: ["a"], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "pos", value: "0" }, { name: "j", value: "0" }, { name: "next pos", value: "0 + 1 = 1" }] },
          ],
        },
        {
          title: "'a' finished → total = 1",
          body:
            "The word loop ended without a break, so the `else` branch runs: `total = 1`.\n\nNothing in `s` had to be re-scanned to decide this.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            { kind: "vars", items: [{ name: "pos", value: "1" }, { name: "word left?", value: "no" }, { name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Word 'bb': nxt[0]['b'] = 1 → pos = 2",
          body: "The first 'b' lives at index 1, so the search continues from `pos = 2`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "nxt",
              rows: [
                [0, 1, 2, 3, 4],
                ["-", 1, 2, 3, 4],
                ["-", "-", 2, 3, 4],
                ["-", "-", "-", 3, 4],
                ["-", "-", "-", "-", 4],
                ["-", "-", "-", "-", "-"],
              ],
              states: { "0,1": "found" },
              caption: "nxt[0]['b'] = 1",
            },
            { kind: "array", label: "word", chars: true, values: ["b", "b"], states: { 0: "found", 1: "active" } },
            { kind: "vars", items: [{ name: "j", value: "1" }, { name: "pos", value: "1 + 1 = 2" }] },
          ],
        },
        {
          title: "Word 'bb': nxt[2]['b'] = -1 → break",
          body:
            "Row 2, column b is `-`: there is no 'b' at or after index 2. `j` is -1, the `if` fires, and the loop breaks - 'bb' is not a subsequence.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "nxt",
              rows: [
                [0, 1, 2, 3, 4],
                ["-", 1, 2, 3, 4],
                ["-", "-", 2, 3, 4],
                ["-", "-", "-", 3, 4],
                ["-", "-", "-", "-", 4],
                ["-", "-", "-", "-", "-"],
              ],
              states: { "2,1": "compare" },
              caption: "nxt[2]['b'] missing → -1",
            },
            { kind: "array", label: "word", chars: true, values: ["b", "b"], states: { 0: "found", 1: "out" } },
            { kind: "vars", items: [{ name: "j", value: "-1", state: "muted" }, { name: "action", value: "break" }] },
          ],
        },
        {
          title: "Word 'acd': 0 → 1 → 3 → 4",
          body:
            "Three lookups replace three scans: (0, a) = 0 → pos 1, (1, c) = 2 → pos 3, (3, d) = 3 → pos 4. Each jump lands right after the found character.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "nxt",
              rows: [
                [0, 1, 2, 3, 4],
                ["-", 1, 2, 3, 4],
                ["-", "-", 2, 3, 4],
                ["-", "-", "-", 3, 4],
                ["-", "-", "-", "-", 4],
                ["-", "-", "-", "-", "-"],
              ],
              states: { "0,0": "found", "1,2": "found", "3,3": "found" },
              caption: "the three cells read by 'acd'",
            },
            { kind: "array", label: "word", chars: true, values: ["a", "c", "d"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "vars", items: [{ name: "pos", value: "0 → 1 → 3 → 4" }] },
          ],
        },
        {
          title: "'acd' finished → total = 2",
          body: "The loop completed, so the `else` counts it: `total = 2`.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            { kind: "vars", items: [{ name: "pos", value: "4" }, { name: "word left?", value: "no" }, { name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Word 'ace': 0 → 1 → 3 → 5",
          body: "Same jumps for 'a' and 'c'; then (3, e) = 4 gives `pos = 5` - past the end, which is exactly \"fully matched\".",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "nxt",
              rows: [
                [0, 1, 2, 3, 4],
                ["-", 1, 2, 3, 4],
                ["-", "-", 2, 3, 4],
                ["-", "-", "-", 3, 4],
                ["-", "-", "-", "-", 4],
                ["-", "-", "-", "-", "-"],
              ],
              states: { "0,0": "found", "1,2": "found", "3,4": "found" },
              caption: "the three cells read by 'ace'",
            },
            { kind: "array", label: "word", chars: true, values: ["a", "c", "e"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "vars", items: [{ name: "pos", value: "0 → 1 → 3 → 5" }] },
          ],
        },
        {
          title: "'ace' finished → total = 3",
          body:
            "`total = 3`. Each word now costs only its own length in lookups, after one O(26 · n) table build.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            { kind: "vars", items: [{ name: "pos", value: "5" }, { name: "word left?", value: "no" }, { name: "total", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body: "Three words were subsequences of \"abcde\".",
          pseudoLine: 15,
          codeLine: 17,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(26 · n + L) time · O(26 · n) space" }],
        },
      ],
    },
    {
      id: "waiting-buckets",
      name: "Waiting buckets",
      tagline: "Every word waits in the bucket of its next needed character; each character of s releases one bucket.",
      time: "O(n + L)",
      space: "O(W)",
      pseudocode: [
        "waiting = {}",
        "for w in words:",
        "    waiting.setdefault(w[0], []).append([w, 0])",
        "total = 0",
        "for ch in s:",
        "    bucket = waiting.pop(ch, [])",
        "    for entry in bucket:",
        "        word, i = entry",
        "        i += 1",
        "        if i == len(word):",
        "            total += 1",
        "        else:",
        "            entry[1] = i",
        "            waiting.setdefault(word[i], []).append(entry)",
        "return total",
      ],
      code: `def num_matching_subseq(s, words):
    waiting = {}
    for w in words:
        waiting.setdefault(w[0], []).append([w, 0])
    total = 0
    for ch in s:
        bucket = waiting.pop(ch, [])
        for entry in bucket:
            word, i = entry
            i += 1
            if i == len(word):
                total += 1
            else:
                entry[1] = i
                waiting.setdefault(word[i], []).append(entry)
    return total`,
      steps: [
        {
          title: "Bucket every word by its first character",
          body:
            "Instead of testing words one by one, let all of them advance **together** through `s`. Each word waits in the bucket named by the character it needs next.\n\nInitially: bucket 'a' holds a·0, acd·0, ace·0; bucket 'b' holds bb·0 (the number is the index still needed).",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "words", values: ["a", "bb", "acd", "ace"] },
            {
              kind: "hash",
              label: "waiting",
              entries: [
                { key: "a", value: "a·0, acd·0, ace·0", state: "new" },
                { key: "b", value: "bb·0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "ch = 'a': pop bucket 'a'",
          body:
            "The first character of `s` is 'a', so exactly the words waiting for 'a' get a chance to advance. `waiting.pop('a')` removes the bucket and hands it to the loop.\n\nBucket 'b' is untouched.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c", "d", "e"], states: { 0: "active" }, pointers: [{ name: "ch", index: 0 }] },
            { kind: "hash", label: "waiting", entries: [{ key: "b", value: "bb·0" }] },
            { kind: "hash", label: "bucket 'a' (popped)", entries: [{ key: "a", value: "a·0, acd·0, ace·0", state: "active" }] },
          ],
        },
        {
          title: "Entry a·0: i = 0 + 1 = 1",
          body:
            "Take the first entry `[word, i] = ['a', 0]` and advance it: `i = 0 + 1 = 1`.\n\nThis is the \"next index before advancing\" idea: the new index is computed first, then compared with the word length.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["a"], states: { 0: "compare" } },
            { kind: "calc", label: "i = i + 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "i = 1 == len('a') → total = 1",
          body:
            "`i` reached the end of 'a', so the word is complete: `total = 1`. A complete word is simply dropped - it never returns to a bucket.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "vars", items: [{ name: "i", value: "1" }, { name: "len('a')", value: "1" }, { name: "equal?", value: "yes", state: "found" }, { name: "total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "acd·0: next needed is 'c'",
          body:
            "Next entry is `['acd', 0]`: `i` becomes 1, which is not the end (len 3), so the word is re-bucketed under its new next character `word[1] = 'c'`.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["a", "c", "d"], states: { 0: "visited", 1: "active", 2: "muted" } },
            { kind: "hash", label: "waiting", entries: [{ key: "b", value: "bb·0" }, { key: "c", value: "acd·1", state: "new" }] },
            { kind: "calc", label: "i", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "ace·0 joins bucket 'c'",
          body:
            "Same for `['ace', 0]`: `i = 1`, next character 'c', so it is appended to the same bucket. Bucket 'c' now holds two waiting words.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["a", "c", "e"], states: { 0: "visited", 1: "active", 2: "muted" } },
            { kind: "hash", label: "waiting", entries: [{ key: "b", value: "bb·0" }, { key: "c", value: "acd·1, ace·1" }] },
          ],
        },
        {
          title: "ch = 'b': bb → i = 1, waits for 'b' again",
          body:
            "`s[1] = 'b'` pops bucket 'b'. Entry bb·0 advances to `i = 1`, and `word[1] = 'b'` puts it back into a **new** bucket 'b'.\n\nThat new bucket will only run on the next 'b' of `s` - and there is none, so 'bb' stays stuck at 1.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c", "d", "e"], states: { 0: "visited", 1: "active" }, pointers: [{ name: "ch", index: 1 }] },
            { kind: "array", label: "word", chars: true, values: ["b", "b"], states: { 0: "visited", 1: "active" } },
            { kind: "hash", label: "waiting", entries: [{ key: "c", value: "acd·1, ace·1" }, { key: "b", value: "bb·1", state: "new" }] },
            { kind: "calc", label: "i", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "ch = 'c': acd → 'd', ace → 'e'",
          body:
            "`s[2] = 'c'` pops bucket 'c'. acd·1 advances to 2 and waits for 'd'; ace·1 advances to 2 and waits for 'e'.",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c", "d", "e"], states: { 0: "visited", 1: "visited", 2: "active" }, pointers: [{ name: "ch", index: 2 }] },
            {
              kind: "hash",
              label: "waiting",
              entries: [
                { key: "b", value: "bb·1" },
                { key: "d", value: "acd·2", state: "new" },
                { key: "e", value: "ace·2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "ch = 'd': acd·2 → i = 2 + 1 = 3",
          body:
            "`s[3] = 'd'` pops bucket 'd', which holds acd·2. Advance it: `i = 2 + 1 = 3`.\n\nCompute first - the comparison with the length comes next.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["a", "c", "d"], states: { 0: "visited", 1: "visited", 2: "compare" } },
            { kind: "calc", label: "i = i + 1", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "3 == len('acd') → total = 2",
          body: "`i = 3` equals `len('acd') = 3`, so this word is counted: `total = 2`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "vars", items: [{ name: "i", value: "3" }, { name: "len('acd')", value: "3" }, { name: "equal?", value: "yes", state: "found" }, { name: "total", value: "2", state: "found" }] },
          ],
        },
        {
          title: "ch = 'e': ace·2 → i = 3 == len → total = 3",
          body:
            "`s[4] = 'e'` pops bucket 'e' with ace·2: `i = 2 + 1 = 3`, and `len('ace') = 3`, so `total = 3`.\n\nEvery word was advanced at most once per character of `s` - O(n + L) overall.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["a", "c", "e"], states: { 0: "visited", 1: "visited", 2: "found" } },
            { kind: "calc", label: "i = i + 1", left: "2", op: "+", right: "1", result: "3", verdict: "match", verdictText: "3 = len('ace') → count it" },
            { kind: "vars", items: [{ name: "total", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body: "Three words finished; 'bb' is still waiting for a second 'b' that never comes.",
          pseudoLine: 15,
          codeLine: 16,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n + L) time · O(W) space" }],
        },
      ],
    },
  ],
};
