import type { Lesson } from "../../lib/types";

export const longestCommonPrefix: Lesson = {
  question: 14,
  statement:
    "Write a function that finds the longest common prefix shared by every string in `strs`. If the strings have nothing in common, return the empty string `\"\"`.",
  example: {
    input: 'strs = ["flower", "flow", "flight"]',
    output: '"fl"',
    explanation:
      'All three words start with "fl". The next letters are "o", "o" and "i", so the prefix stops at 2 characters.',
  },
  tags: ["String", "Trie"],
  approaches: [
    {
      id: "horizontal-shrink",
      name: "Shrink the prefix",
      tagline: "Start with the first word as the candidate prefix and chop it down until every word starts with it.",
      time: "O(n·m) worst",
      space: "O(1)",
      pseudocode: [
        "prefix = strs[0]",
        "for word in strs[1:]:",
        "    while not word.startswith(prefix):",
        "        prefix = prefix[:-1]",
        '    if prefix == "":',
        '        return ""',
        "return prefix",
      ],
      code: `def longest_common_prefix(strs):
    prefix = strs[0]
    for word in strs[1:]:
        while not word.startswith(prefix):
            prefix = prefix[:-1]
        if not prefix:
            return ""
    return prefix`,
      steps: [
        {
          title: "Start with the first word",
          body:
            'The first word is the best possible prefix - nothing longer can be common to all. So set `prefix = "flower"` and test it against the remaining words one by one.\n\nNext in line: `"flow"`.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["flower", "flow", "flight"],
              states: { 0: "active" },
            },
            { kind: "array", label: "prefix", chars: true, values: ["f", "l", "o", "w", "e", "r"] },
            { kind: "vars", items: [{ name: "word", value: "flow" }] },
          ],
        },
        {
          title: "Does flow start with flower?",
          body:
            '`startswith` lines the two strings up and compares character by character: `f = f`, `l = l`, `o = o`, `w = w` - all fine so far.\n\nBut the candidate has 6 characters and the word only 4, so `"flow"` cannot start with `"flower"`. The check is False.',
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prefix (candidate)",
              chars: true,
              values: ["f", "l", "o", "w", "e", "r"],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare" },
            },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["f", "l", "o", "w"],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "len(word)", value: "4" },
                { name: "len(prefix)", value: "6" },
                { name: "startswith", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Chop the last character",
          body:
            'False means the candidate is too long to fit this word: drop one character with `prefix[:-1]`, turning `"flower"` into `"flowe"`.\n\nThe while loop immediately re-tests.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prefix",
              chars: true,
              values: ["f", "l", "o", "w", "e", "r"],
              states: { 5: "out" },
              caption: '"r" is dropped',
            },
            { kind: "vars", items: [{ name: "prefix", value: "flowe", state: "active" }] },
          ],
        },
        {
          title: "flowe is still too long",
          body:
            'Compare again: the four characters `f, l, o, w` match, but `"flowe"` has 5 characters against the word\'s 4 - still False.\n\nOne more chop.',
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prefix",
              chars: true,
              values: ["f", "l", "o", "w", "e"],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare", 4: "active" },
            },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["f", "l", "o", "w"],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare" },
            },
            { kind: "vars", items: [{ name: "startswith", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Chop to flow",
          body:
            'Drop the `e`: `prefix = "flow"`. Same length as the word now, so the next check is a fair character-by-character fight.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "prefix", chars: true, values: ["f", "l", "o", "w"] },
            { kind: "vars", items: [{ name: "prefix", value: "flow", state: "active" }] },
          ],
        },
        {
          title: "flow starts with flow → next word",
          body:
            '`"flow".startswith("flow")` is True, so the while loop ends and the for loop moves on to `"flight"`.\n\nThe prefix is untouched - it is still `"flow"`.',
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["flower", "flow", "flight"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "array",
              label: "prefix",
              chars: true,
              values: ["f", "l", "o", "w"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "vars", items: [{ name: "word", value: "flight" }] },
          ],
        },
        {
          title: "flight vs flow: i ≠ o",
          body:
            'Compare with `"flight"`: `f = f`, `l = l`, then position 2 is `i` in the word but `o` in the candidate.\n\nA mismatch in the middle - `startswith` returns False.',
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prefix",
              chars: true,
              values: ["f", "l", "o", "w"],
              states: { 0: "compare", 1: "compare", 2: "active", 3: "muted" },
            },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["f", "l", "i", "g", "h", "t"],
              states: { 0: "compare", 1: "compare", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "prefix[2]", value: "o" },
                { name: "word[2]", value: "i" },
                { name: "startswith", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Chop to flo",
          body:
            'Drop the `w`: `prefix = "flo"`. The first two characters still match, so the interesting position is still index 2.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "prefix", chars: true, values: ["f", "l", "o"] },
            { kind: "vars", items: [{ name: "prefix", value: "flo", state: "active" }] },
          ],
        },
        {
          title: "flight vs flo: i ≠ o again",
          body:
            '`o` is still not `i` at index 2, so `"flight".startswith("flo")` is False once more.\n\nChop again.',
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prefix",
              chars: true,
              values: ["f", "l", "o"],
              states: { 0: "compare", 1: "compare", 2: "active" },
            },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["f", "l", "i", "g", "h", "t"],
              states: { 0: "compare", 1: "compare", 2: "active" },
            },
            { kind: "vars", items: [{ name: "startswith", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Chop to fl",
          body:
            '`prefix = "fl"` - only the two characters that every word has agreed on so far remain.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "prefix", chars: true, values: ["f", "l"] },
            { kind: "vars", items: [{ name: "prefix", value: "fl", state: "active" }] },
          ],
        },
        {
          title: "Return fl",
          body:
            '`"flight".startswith("fl")` is True and no words remain, so the final `return prefix` hands back `"fl"`.\n\nEvery chop permanently shortens the candidate, so the total work is bounded by the characters in the input.',
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["flower", "flow", "flight"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: '"fl"', sub: "the longest prefix shared by all three words" },
          ],
        },
      ],
    },
    {
      id: "sort-ends",
      name: "Sort + compare the ends",
      tagline: "After sorting, only the smallest and largest word matter - everything between shares their prefix.",
      time: "O(n·m log n)",
      space: "O(1) extra",
      pseudocode: [
        "strs.sort()",
        "first, last = strs[0], strs[-1]",
        "i = 0",
        "while i < len(first) and i < len(last):",
        "    if first[i] != last[i]:",
        "        break",
        "    i += 1",
        "return first[:i]",
      ],
      code: `def longest_common_prefix(strs):
    strs.sort()
    first, last = strs[0], strs[-1]
    i = 0
    while i < len(first) and i < len(last):
        if first[i] != last[i]:
            break
        i += 1
    return first[:i]`,
      steps: [
        {
          title: "Sort the words",
          body:
            'Sorting reorders the list lexicographically: `["flight", "flow", "flower"]`.\n\nWhy would sorting help? Neighbours in sorted order share at least as much prefix as words further apart.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "strs (sorted)", values: ["flight", "flow", "flower"] },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "Only the two ends matter",
          body:
            "The first word is the smallest, the last is the largest. Any word in between satisfies `first <= word <= last`, so it must share at least the prefix that `first` and `last` share.\n\nSo compare just those two - the middle word is free.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "strs (sorted)",
              values: ["flight", "flow", "flower"],
              states: { 0: "active", 1: "muted", 2: "active" },
              pointers: [
                { name: "first", index: 0 },
                { name: "last", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "first", value: "flight" },
                { name: "last", value: "flower" },
              ],
            },
          ],
        },
        {
          title: "i = 0: f vs f",
          body:
            "Walk `i` from 0 while both characters agree. At `i = 0`: `'f'` vs `'f'` - equal.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "first vs last",
              rows: [
                ["f", "l", "i", "g", "h", "t"],
                ["f", "l", "o", "w", "e", "r"],
              ],
              states: { "0,0": "active", "1,0": "compare" },
              caption: "row 0 = first, row 1 = last; column = index",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "first[0]", value: "f" },
                { name: "last[0]", value: "f" },
              ],
            },
          ],
        },
        {
          title: "Equal → i = 1",
          body:
            "The characters match, so the `if` does not fire and `i` increments. The common prefix is at least 1 character long.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "first vs last",
              rows: [
                ["f", "l", "i", "g", "h", "t"],
                ["f", "l", "o", "w", "e", "r"],
              ],
              states: { "0,0": "found", "1,0": "found" },
            },
            { kind: "vars", items: [{ name: "i", value: "1", state: "active" }] },
          ],
        },
        {
          title: "i = 1: l vs l",
          body: "`'l'` vs `'l'` - equal again.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "first vs last",
              rows: [
                ["f", "l", "i", "g", "h", "t"],
                ["f", "l", "o", "w", "e", "r"],
              ],
              states: { "0,1": "active", "1,1": "compare" },
            },
            { kind: "vars", items: [{ name: "i", value: "1" }] },
          ],
        },
        {
          title: "Equal → i = 2",
          body:
            "Still matching, so `i` becomes 2. Now the first word's remaining characters are `i, g, h, t` and the last word's are `o, w, e, r` - they are about to differ.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "first vs last",
              rows: [
                ["f", "l", "i", "g", "h", "t"],
                ["f", "l", "o", "w", "e", "r"],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found" },
            },
            { kind: "vars", items: [{ name: "i", value: "2", state: "active" }] },
          ],
        },
        {
          title: "i = 2: i vs o",
          body:
            "`'i'` vs `'o'` - different. This is the first index where the smallest and largest word disagree.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "first vs last",
              rows: [
                ["f", "l", "i", "g", "h", "t"],
                ["f", "l", "o", "w", "e", "r"],
              ],
              states: { "0,2": "active", "1,2": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "2" },
                { name: "first[2]", value: "i" },
                { name: "last[2]", value: "o" },
              ],
            },
          ],
        },
        {
          title: "Different → break",
          body:
            "The `if` fires and `break` leaves the loop. Everything before index 2 is common to all words; index 2 is not.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "first vs last",
              rows: [
                ["f", "l", "i", "g", "h", "t"],
                ["f", "l", "o", "w", "e", "r"],
              ],
              states: { "0,0": "found", "0,1": "found", "1,0": "found", "1,1": "found", "0,2": "out", "1,2": "out" },
            },
            { kind: "vars", items: [{ name: "break at", value: "i = 2" }] },
          ],
        },
        {
          title: "Return first[:2] = fl",
          body:
            '`first[:i]` slices the first word down to `"fl"`.\n\nOne sort plus one linear comparison - the sort does the heavy lifting of bringing the extremes together.',
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: '"fl"', sub: 'first[:2] of "flight"' },
          ],
        },
      ],
    },
    {
      id: "zip-columns",
      name: "Column scan with zip",
      tagline: "zip(*strs) lines the words up vertically; compare one column at a time and stop at the first mismatch.",
      time: "O(S), S = total characters",
      space: "O(m) for the prefix",
      pseudocode: [
        'prefix = ""',
        "for column in zip(*strs):",
        "    if all(c == column[0] for c in column):",
        "        prefix += column[0]",
        "    else:",
        "        return prefix",
        "return prefix",
      ],
      code: `def longest_common_prefix(strs):
    prefix = ""
    for column in zip(*strs):
        if all(c == column[0] for c in column):
            prefix += column[0]
        else:
            return prefix
    return prefix`,
      steps: [
        {
          title: "Compare column by column",
          body:
            '`zip(*strs)` transposes the words: it yields `(strs[0][i], strs[1][i], ...)` - one column at a time.\n\nIt stops when the shortest word ends, and the answer can never be longer than the shortest word anyway. `prefix` starts empty.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "strs",
              rows: [
                ["f", "l", "o", "w", "e", "r"],
                ["f", "l", "o", "w"],
                ["f", "l", "i", "g", "h", "t"],
              ],
              caption: "columns are what zip hands us",
            },
            { kind: "vars", items: [{ name: "prefix", value: '""' }] },
          ],
        },
        {
          title: "Column 0: f, f, f",
          body:
            "The first column is `('f', 'f', 'f')`. `all(c == column[0] for c in column)` compares every character with the first one: all equal → True.\n\nSo this character belongs to the common prefix.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "strs",
              rows: [
                ["f", "l", "o", "w", "e", "r"],
                ["f", "l", "o", "w"],
                ["f", "l", "i", "g", "h", "t"],
              ],
              states: { "0,0": "active", "1,0": "active", "2,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "column", value: "(f, f, f)" },
                { name: "all equal?", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Append f",
          body: '`prefix += column[0]` gives `prefix = "f"`. On to the next column.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "strs",
              rows: [
                ["f", "l", "o", "w", "e", "r"],
                ["f", "l", "o", "w"],
                ["f", "l", "i", "g", "h", "t"],
              ],
              states: { "0,0": "found", "1,0": "found", "2,0": "found" },
            },
            { kind: "array", label: "prefix", chars: true, values: ["f"] },
          ],
        },
        {
          title: "Column 1: l, l, l",
          body: "Second column: `('l', 'l', 'l')` - all equal again.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "strs",
              rows: [
                ["f", "l", "o", "w", "e", "r"],
                ["f", "l", "o", "w"],
                ["f", "l", "i", "g", "h", "t"],
              ],
              states: { "0,1": "active", "1,1": "active", "2,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "column", value: "(l, l, l)" },
                { name: "all equal?", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Append l",
          body: '`prefix` becomes `"fl"`.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "strs",
              rows: [
                ["f", "l", "o", "w", "e", "r"],
                ["f", "l", "o", "w"],
                ["f", "l", "i", "g", "h", "t"],
              ],
              states: { "0,1": "found", "1,1": "found", "2,1": "found" },
            },
            { kind: "array", label: "prefix", chars: true, values: ["f", "l"] },
          ],
        },
        {
          title: "Column 2: o, o, i",
          body:
            "Third column: `('o', 'o', 'i')`. `'o' == 'o'` but `'i' != 'o'` - `all(...)` is False.\n\nThe words diverge here.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "strs",
              rows: [
                ["f", "l", "o", "w", "e", "r"],
                ["f", "l", "o", "w"],
                ["f", "l", "i", "g", "h", "t"],
              ],
              states: { "0,2": "compare", "1,2": "compare", "2,2": "active" },
              caption: "flight is the odd one out",
            },
            {
              kind: "vars",
              items: [
                { name: "column", value: "(o, o, i)" },
                { name: "all equal?", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return fl",
          body:
            'The `else` branch returns the prefix built so far: `"fl"`.\n\nEvery character is read once - O(S) for S total characters - and the loop stops at the first disagreement.',
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "strs",
              rows: [
                ["f", "l", "o", "w", "e", "r"],
                ["f", "l", "o", "w"],
                ["f", "l", "i", "g", "h", "t"],
              ],
              states: {
                "0,0": "found",
                "0,1": "found",
                "1,0": "found",
                "1,1": "found",
                "2,0": "found",
                "2,1": "found",
                "0,2": "out",
                "1,2": "out",
                "2,2": "out",
              },
              caption: "the common part is columns 0-1",
            },
            { kind: "answer", label: "return", value: '"fl"', sub: "O(S) time · O(m) space for the prefix" },
          ],
        },
      ],
    },
  ],
};
