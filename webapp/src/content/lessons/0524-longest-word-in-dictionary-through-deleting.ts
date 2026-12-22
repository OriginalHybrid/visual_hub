import type { Lesson } from "../../lib/types";

export const longestWordThroughDeleting: Lesson = {
  question: 524,
  statement:
    "Given a string `s` and a list of strings `dictionary`, return the longest word in `dictionary` that can be formed by deleting some characters of `s` - the remaining characters keep their order. If several words tie for longest, return the lexicographically smallest one; if none can be formed, return an empty string.",
  example: {
    input: 's = "abpcplea", dictionary = ["ale", "apple", "monkey", "plea"]',
    output: '"apple"',
    explanation: '"apple" is a subsequence of "abpcplea" and is longer than the other match, "plea".',
  },
  tags: ["String", "Two Pointers", "Sorting"],
  approaches: [
    {
      id: "all-subsequences",
      name: "Every subsequence",
      tagline: "Enumerate all 2ⁿ keep/delete choices, keep the best one that is a dictionary word.",
      time: "O(2ⁿ · n)",
      space: "O(n)",
      pseudocode: [
        'words = set(dictionary); best = ""',
        "for mask from 0 to 2^n - 1:",
        "    cur = characters s[i] where bit i of mask is 1",
        "    if cur in words and better(cur, best):   # longer, or equal length and smaller",
        "        best = cur",
        "return best",
      ],
      code: `def find_longest_word(s, dictionary):
    words = set(dictionary)
    best = ""
    n = len(s)
    for mask in range(1 << n):
        cur = "".join(s[i] for i in range(n) if mask >> i & 1)
        if cur in words and (len(cur) > len(best) or (len(cur) == len(best) and cur < best)):
            best = cur
    return best`,
      steps: [
        {
          title: "Every deletion choice = one bitmask",
          body:
            "Deleting characters means each of the `n = 8` positions is either kept or deleted. Encode that with a bitmask: bit `i` is 1 when `s[i]` stays.\n\nThat gives `2^8 = 256` masks, from `0` (delete all) to `255` (keep all). For every mask, rebuild the leftover string and compare it with the dictionary set.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "p", "c", "p", "l", "e", "a"] },
            {
              kind: "hash",
              label: "words",
              entries: [
                { key: "ale", value: "word" },
                { key: "apple", value: "word" },
                { key: "monkey", value: "word" },
                { key: "plea", value: "word" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0" },
                { name: "cur", value: '""' },
                { name: "best", value: '""' },
              ],
            },
          ],
        },
        {
          title: 'mask = 97 → cur = "ale"',
          body:
            '`97 = 1100001₂`, so bits 0, 5 and 6 are set: keep `s[0] = a`, `s[5] = l`, `s[6] = e` → `"ale"`.\n\nNone of the masks 0 to 96 spells a dictionary word, so 97 is the first interesting mask.',
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "p", "c", "p", "l", "e", "a"],
              states: { 0: "found", 1: "out", 2: "out", 3: "out", 4: "out", 5: "found", 6: "found", 7: "out" },
              caption: "kept = solid · deleted = dimmed",
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "97 = 1100001₂" },
                { name: "cur", value: '"ale"' },
              ],
            },
          ],
        },
        {
          title: '3 > 0 → best = "ale"',
          body:
            '`"ale"` is in the dictionary. Compare lengths: `len("ale") = 3 > len(best) = 0`.\n\nLonger wins, so `best = "ale"`.',
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "words",
              entries: [
                { key: "ale", value: "hit", state: "found" },
                { key: "apple", value: "word" },
                { key: "monkey", value: "word" },
                { key: "plea", value: "word" },
              ],
            },
            { kind: "calc", left: "3", op: ">", right: "0", result: "True", verdict: "match", verdictText: "longer than best" },
            { kind: "vars", items: [{ name: "best", value: '"ale"', state: "new" }] },
          ],
        },
        {
          title: 'mask = 116 → cur = "plea"',
          body:
            '`116 = 1110100₂` keeps indexes 2, 4, 5, 6: `p p l e` → `"plea"`.\n\nIt is the next mask that spells a dictionary word.',
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "p", "c", "p", "l", "e", "a"],
              states: { 0: "out", 1: "out", 2: "found", 3: "out", 4: "found", 5: "found", 6: "found", 7: "out" },
              caption: "bits 2, 4, 5, 6 → p p l e",
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "116 = 1110100₂" },
                { name: "cur", value: '"plea"' },
              ],
            },
          ],
        },
        {
          title: '4 > 3 → best = "plea"',
          body: '`"plea"` has length 4, beating `best = "ale"` (3). Update `best`.',
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "words",
              entries: [
                { key: "ale", value: "word", state: "muted" },
                { key: "apple", value: "word" },
                { key: "monkey", value: "word" },
                { key: "plea", value: "hit", state: "found" },
              ],
            },
            { kind: "calc", left: "4", op: ">", right: "3", result: "True", verdict: "match", verdictText: "longer than best" },
            { kind: "vars", items: [{ name: "best", value: '"plea"', state: "new" }] },
          ],
        },
        {
          title: 'mask = 117 → cur = "apple"',
          body: '`117 = 1110101₂` is mask 116 plus bit 0: `a p p l e` → `"apple"`.',
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "p", "c", "p", "l", "e", "a"],
              states: { 0: "found", 1: "out", 2: "found", 3: "out", 4: "found", 5: "found", 6: "found", 7: "out" },
              caption: "bits 0, 2, 4, 5, 6 → a p p l e",
            },
            {
              kind: "vars",
              items: [
                { name: "mask", value: "117 = 1110101₂" },
                { name: "cur", value: '"apple"' },
              ],
            },
          ],
        },
        {
          title: '5 > 4 → best = "apple"',
          body:
            'Length 5 beats 4, so `best = "apple"`. No later mask can beat it: the only remaining dictionary hit is another spelling of `"plea"` at mask 240.',
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "words",
              entries: [
                { key: "ale", value: "word", state: "muted" },
                { key: "apple", value: "hit", state: "found" },
                { key: "monkey", value: "word", state: "muted" },
                { key: "plea", value: "word", state: "muted" },
              ],
            },
            { kind: "calc", left: "5", op: ">", right: "4", result: "True", verdict: "match", verdictText: "longer than best" },
            { kind: "vars", items: [{ name: "best", value: '"apple"', state: "new" }] },
          ],
        },
        {
          title: "All 256 masks checked",
          body:
            "The loop ends and `best` is returned. Exponential work, but every possible deletion was genuinely tried - a correct baseline to improve on.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: '"apple"', sub: "longest, then lexicographically smallest" }],
        },
      ],
    },
    {
      id: "check-each-word",
      name: "Check each word",
      tagline: "For every dictionary word, walk s once with two pointers and keep the best.",
      time: "O(d · n)",
      space: "O(1)",
      pseudocode: [
        'best = ""',
        "for word in dictionary:",
        "    i = 0",
        "    for ch in s:",
        "        if i < len(word) and word[i] == ch: i += 1",
        "    if i == len(word):",
        "        if longer, or equal length and smaller: best = word",
        "return best",
      ],
      code: `def find_longest_word(s, dictionary):
    best = ""
    for word in dictionary:
        i = 0
        for ch in s:
            if i < len(word) and word[i] == ch:
                i += 1
        if i == len(word):
            if len(word) > len(best) or (len(word) == len(best) and word < best):
                best = word
    return best`,
      steps: [
        {
          title: "Two pointers: i on the word, ch on s",
          body:
            'For one dictionary word, walk `s` once from left to right. `ch` is the current character of `s`; `i` counts how many letters of `word` are matched so far, in order.\n\nA letter only advances `i` when it equals `word[i]`. If `i` reaches `len(word)` by the end, the word is a subsequence. Start with `word = "ale"`.',
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "p", "c", "p", "l", "e", "a"] },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "l", "e"],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "word", value: '"ale"' }] },
          ],
        },
        {
          title: 'Scan s for "ale" → i = 3',
          body:
            "`s[0] = a` matches `word[0]` → i = 1. Then `b`, `p`, `c`, `p` are skipped - none equals `l` - until `s[5] = l` → i = 2, and `s[6] = e` → i = 3.\n\nAll three letters were found in order.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "p", "c", "p", "l", "e", "a"],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "found", 6: "found", 7: "muted" },
            },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "l", "e"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "3" },
                { name: "len(word)", value: "3" },
              ],
            },
          ],
        },
        {
          title: "3 > 0 → best = \"ale\"",
          body: 'The whole word matched, so it is a candidate. `len("ale") = 3 > len(best) = 0` → `best = "ale"`.',
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3", op: ">", right: "0", result: "True", verdict: "match", verdictText: "new best" },
            { kind: "vars", items: [{ name: "best", value: '"ale"', state: "new" }] },
          ],
        },
        {
          title: 'Word "apple": i = 5',
          body:
            "`a` at 0 → 1, `p` at 2 → 2, `p` at 4 → 3, `l` at 5 → 4, `e` at 6 → 5.\n\nEvery letter matched; the second `p` needed a later position than the first.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "p", "c", "p", "l", "e", "a"],
              states: { 0: "found", 1: "muted", 2: "found", 3: "muted", 4: "found", 5: "found", 6: "found", 7: "muted" },
            },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "p", "p", "l", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "5" },
                { name: "len(word)", value: "5" },
              ],
            },
          ],
        },
        {
          title: '5 > 3 → best = "apple"',
          body: "Longer than the current best, so replace it.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "5", op: ">", right: "3", result: "True", verdict: "match", verdictText: "new best" },
            { kind: "vars", items: [{ name: "best", value: '"apple"', state: "new" }] },
          ],
        },
        {
          title: 'Word "monkey": i = 0',
          body:
            "`m` never appears in `s`, so `i` stays 0 - not even the first letter matched.\n\n`0 ≠ 6`, so there is no candidate and the comparison is skipped entirely.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "p", "c", "p", "l", "e", "a"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted" },
            },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["m", "o", "n", "k", "e", "y"],
              states: { 0: "compare", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "len(word)", value: "6" },
              ],
            },
          ],
        },
        {
          title: 'Word "plea": i = 4',
          body:
            "`p` at 2 → 1, `l` at 5 → 2, `e` at 6 → 3, `a` at 7 → 4.\n\nMatched - but is it better than `\"apple\"`?",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "p", "c", "p", "l", "e", "a"],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "muted", 4: "muted", 5: "found", 6: "found", 7: "found" },
            },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["p", "l", "e", "a"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "4" },
                { name: "len(word)", value: "4" },
              ],
            },
          ],
        },
        {
          title: "4 > 5 is false → keep best",
          body:
            'Shorter than the best, and not equal in length, so the tie-break never applies. `best` stays `"apple"`.',
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "4", op: ">", right: "5", result: "False", verdict: "too-small", verdictText: "shorter than best" },
            { kind: "vars", items: [{ name: "best", value: '"apple"' }] },
          ],
        },
        {
          title: "Return best",
          body:
            'The dictionary is exhausted. `best = "apple"` - the longest word that is a subsequence, with the lexicographic tie-break baked into the comparison.',
          pseudoLine: 8,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: '"apple"', sub: "longest subsequence word" }],
        },
      ],
    },
    {
      id: "sort-first-match",
      name: "Sort, then first match",
      tagline: "Sort by (-length, word) so the first word that fits is already the answer.",
      time: "O(d log d + d · n)",
      space: "O(1)",
      pseudocode: [
        "sort dictionary by (-len(word), word)",
        "for word in dictionary:",
        "    i = 0",
        "    for ch in s:",
        "        if i < len(word) and word[i] == ch: i += 1",
        "    if i == len(word):",
        "        return word",
        'return ""',
      ],
      code: `def find_longest_word(s, dictionary):
    dictionary.sort(key=lambda w: (-len(w), w))
    for word in dictionary:
        i = 0
        for ch in s:
            if i < len(word) and word[i] == ch:
                i += 1
        if i == len(word):
            return word
    return ""`,
      steps: [
        {
          title: "Sort: longest first, ties alphabetical",
          body:
            '`key = (-len(w), w)` sorts by length descending; equal lengths fall back to normal string order, smallest first. That single line encodes both rules of the answer.\n\nOrder: `"monkey"` (6), `"apple"` (5), `"plea"` (4), `"ale"` (3). The first word that matches is the answer - no comparisons needed.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "dictionary (sorted)",
              values: ["monkey", "apple", "plea", "ale"],
              states: { 0: "active" },
            },
            {
              kind: "bars",
              label: "lengths",
              values: [6, 5, 4, 3],
              states: { 0: "active" },
              caption: "non-increasing - the first match is the longest",
            },
          ],
        },
        {
          title: 'Try "monkey": i = 0',
          body:
            "Same two-pointer check as before. `m` never appears in `s`, so `i` stays at 0.\n\nThe word is already impossible - no need to finish the scan.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "p", "c", "p", "l", "e", "a"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted" },
            },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["m", "o", "n", "k", "e", "y"],
              states: { 0: "compare", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            { kind: "vars", items: [{ name: "i", value: "0" }] },
          ],
        },
        {
          title: "0 ≠ 6 → skip to the next word",
          body: '`i = 0` is not `len("monkey") = 6`, so the `if` fails and the loop continues with `"apple"`.',
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "len(word)", value: "6" },
                { name: "match", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Try "apple": i = 5',
          body:
            "`a` 0 → 1, `p` 2 → 2, `p` 4 → 3, `l` 5 → 4, `e` 6 → 5.\n\nAll five letters matched in order.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "p", "c", "p", "l", "e", "a"],
              states: { 0: "found", 1: "muted", 2: "found", 3: "muted", 4: "found", 5: "found", 6: "found", 7: "muted" },
            },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "p", "p", "l", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "vars", items: [{ name: "i", value: "5" }] },
          ],
        },
        {
          title: "5 == 5 → match",
          body:
            "`i` equals the word length, so `apple` is a subsequence. Because the list is sorted, it is also the longest match, and among equal lengths the lexicographically smallest.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "5",
              op: "==",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "i reached the end of the word",
            },
          ],
        },
        {
          title: 'Return "apple"',
          body:
            'The first match wins, so return it immediately. If no word had matched, the loop would end and return `""`.',
          pseudoLine: 7,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: '"apple"', sub: "O(d log d + d·n) time · O(1) extra space" }],
        },
      ],
    },
  ],
};
