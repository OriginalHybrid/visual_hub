import type { Lesson } from "../../lib/types";

export const maximumRepeatingSubstring: Lesson = {
  question: 1668,
  statement:
    "Given a string `sequence` and a string `word`, return the maximum `k` such that `word` repeated `k` times is a substring of `sequence`. The copies must be consecutive - if `word` never occurs, return `0`.",
  example: {
    input: 'sequence = "ababc", word = "ab"',
    output: "2",
    explanation: '"abab" (word twice) occurs at index 0, while "ababab" does not occur.',
  },
  tags: ["String", "Dynamic Programming", "String Matching"],
  approaches: [
    {
      id: "grow-k",
      name: "Grow k one copy at a time",
      tagline: "Keep appending one copy of word and stop at the first pattern that no longer fits.",
      time: "O(n² / m)",
      space: "O(n)",
      pseudocode: [
        "k = 0",
        "while word * (k + 1) is a substring of sequence:",
        "    k += 1",
        "return k",
      ],
      code: `def max_repeating(sequence, word):
    k = 0
    while word * (k + 1) in sequence:
        k += 1
    return k`,
      steps: [
        {
          title: "Try one copy, then two, then three",
          body:
            "The definition has a built-in shortcut: if `word` repeated `k` times occurs, then `word` repeated `k − 1` times occurs too, because it is a prefix of the same block. So the valid answers form a run `0, 1, 2, …` that stops at the first failure.\n\nStart with `k = 0`. The next candidate is always `word * (k + 1)` - for `word = \"ab\"` that is `\"ab\"`, then `\"abab\"`, then `\"ababab\"`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "sequence",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              caption: "n = 5 characters",
            },
            { kind: "array", label: "word", chars: true, values: ["a", "b"], caption: "m = 2 characters" },
            { kind: "vars", items: [{ name: "k", value: "0" }, { name: "candidate", value: '"ab"' }] },
          ],
        },
        {
          title: 'k = 0 · check "ab"',
          body:
            'Does `"ab"` occur in `"ababc"`? Yes - at index 0, highlighted below. The while condition is true, so `k` becomes 1.\n\nThe copies are never searched separately: one substring test of the whole repeated block decides everything.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "sequence",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              states: { 0: "found", 1: "found" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "calc",
              label: "substring test",
              left: '"ab"',
              op: "in",
              right: '"ababc"',
              result: "True",
              verdict: "match",
              verdictText: "found at index 0",
            },
            { kind: "vars", items: [{ name: "k", value: "0 → 1", state: "new" }] },
          ],
        },
        {
          title: 'k = 1 · check "abab"',
          body:
            'Grow the candidate by one copy: `word * 2 = "abab"`. It also occurs at index 0 - two copies back to back - so the condition holds again and `k` becomes 2.\n\nNote that this is a single contiguous block, not two separate occurrences glued together.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "sequence",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              window: { from: 0, to: 3 },
            },
            {
              kind: "calc",
              label: "substring test",
              left: '"abab"',
              op: "in",
              right: '"ababc"',
              result: "True",
              verdict: "match",
              verdictText: "two consecutive copies",
            },
            { kind: "vars", items: [{ name: "k", value: "1 → 2", state: "new" }] },
          ],
        },
        {
          title: 'k = 2 · check "ababab"',
          body:
            '`word * 3 = "ababab"` needs six characters, but `sequence` has only five - and no such block exists anywhere in it. The condition is false, so the loop stops immediately.\n\nNo shorter check is repeated: the failure of length 3 is enough.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "sequence",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
            },
            {
              kind: "calc",
              label: "substring test",
              left: '"ababab"',
              op: "in",
              right: '"ababc"',
              result: "False",
              verdict: "too-big",
              verdictText: "6 characters needed, only 5 available",
            },
            { kind: "vars", items: [{ name: "k", value: "2 (loop ends)", state: "muted" }] },
          ],
        },
        {
          title: "Why no bigger k can exist",
          body:
            'Another `"ab"` starts at index 2, but only one copy fits before the `c` - repeating means a contiguous block, so that occurrence cannot extend the answer.\n\nIn general `word * (k + 1)` is a prefix of `word * (k + 2)`: once a length fails, every longer block fails too. The last block that fit is the answer.',
          pseudoLine: 2,
          codeLine: 3,
          note: {
            kind: "tip",
            title: "Cost of this approach",
            text: "At most n / m + 1 checks, each scanning O(n) positions of sequence - about O(n² / m) work, and O(n) memory for the grown candidate.",
          },
          visual: [
            {
              kind: "array",
              label: "sequence",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              states: { 2: "active", 3: "active", 4: "compare" },
              window: { from: 2, to: 3 },
              caption: 'the second "ab" has no room for another copy',
            },
            { kind: "vars", items: [{ name: "k", value: "2" }, { name: "answer", value: "max k" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            'The largest block of consecutive copies was `"abab"`, built from two copies of `"ab"`. Return `k = 2`.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sequence",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              window: { from: 0, to: 3 },
            },
            { kind: "answer", label: "return", value: "2", sub: '"abab" is the longest run of consecutive copies' },
          ],
        },
      ],
    },
    {
      id: "run-dp",
      name: "Run-length DP",
      tagline: "Scan each end position once: a copy ending at i extends the run ending at i − m.",
      time: "O(n · m)",
      space: "O(n)",
      pseudocode: [
        "m = len(word)",
        "run = [0] * (len(sequence) + 1)",
        "best = 0",
        "for i in range(m, len(sequence) + 1):",
        "    if sequence[i - m:i] == word:",
        "        run[i] = run[i - m] + 1",
        "        best = max(best, run[i])",
        "return best",
      ],
      code: `def max_repeating(sequence, word):
    m = len(word)
    run = [0] * (len(sequence) + 1)
    best = 0
    for i in range(m, len(sequence) + 1):
        if sequence[i - m:i] == word:
            run[i] = run[i - m] + 1
            best = max(best, run[i])
    return best`,
      steps: [
        {
          title: "run[i] = copies ending exactly at i",
          body:
            "Instead of re-checking whole blocks, remember how many copies of `word` end at every position `i`. If a copy ends at `i`, the previous copy must have ended at `i − m` - so the run grows by one: `run[i] = run[i − m] + 1`.\n\nWith `m = 2`, `run` has one slot per end position (plus index 0 as the empty base). Everything starts at 0.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "sequence",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              indexLabels: [0, 1, 2, 3, 4],
            },
            {
              kind: "array",
              label: "run (copies ending at i)",
              values: [0, 0, 0, 0, 0, 0],
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            { kind: "vars", items: [{ name: "m", value: "2" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: 'i = 2 · compare "ab" with "ab"',
          body:
            'The first position where a copy can end is `i = m = 2`. Take the slice `sequence[0:2]` and compare it with `word`: `"ab" == "ab"`.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sequence",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              states: { 0: "active", 1: "active" },
              window: { from: 0, to: 1 },
              indexLabels: [0, 1, 2, 3, 4],
            },
            { kind: "calc", left: '"ab"', op: "==", right: '"ab"', result: "True", verdict: "match" },
          ],
        },
        {
          title: "i = 2 · run[2] = run[0] + 1 = 1",
          body:
            "The slice matches, so a copy ends at index 2. Look two positions back: `run[0] = 0` (nothing ended before the string started), so `run[2] = 0 + 1 = 1`.\n\n`best` picks up the new maximum, 1.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "run (copies ending at i)",
              values: [0, 0, 1, 0, 0, 0],
              states: { 2: "found" },
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            { kind: "calc", label: "run[2]", left: "run[2 − 2] + 1", op: "=", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "best", value: "1", state: "new" }] },
          ],
        },
        {
          title: 'i = 3 · "ba" is not "ab"',
          body:
            'Slide the window one step: `sequence[1:3] = "ba"`. Compare with `word = "ab"` - not equal, so no copy ends at 3 and `run[3]` stays 0.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sequence",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              states: { 1: "active", 2: "active" },
              window: { from: 1, to: 2 },
              indexLabels: [0, 1, 2, 3, 4],
            },
            { kind: "calc", left: '"ba"', op: "==", right: '"ab"', result: "False" },
            {
              kind: "array",
              label: "run",
              values: [0, 0, 1, 0, 0, 0],
              states: { 3: "muted" },
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
          ],
        },
        {
          title: 'i = 4 · "ab" matches again',
          body:
            'At `i = 4` the window is `sequence[2:4] = "ab"` - equal to `word` again. One copy ends at 4, and the crucial lookup is `run[4 − 2] = run[2]`.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sequence",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              states: { 2: "active", 3: "active" },
              window: { from: 2, to: 3 },
              indexLabels: [0, 1, 2, 3, 4],
            },
            { kind: "calc", left: '"ab"', op: "==", right: '"ab"', result: "True", verdict: "match" },
          ],
        },
        {
          title: "i = 4 · run[4] = run[2] + 1 = 2",
          body:
            "`run[2]` already knows that one copy ended at index 2. The new copy starts right after it, so `run[4] = run[2] + 1 = 2` - two consecutive copies.\n\nThis is the whole trick: the answer for a longer block is read from a shorter block instead of being recomputed.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "run (copies ending at i)",
              values: [0, 0, 1, 0, 2, 0],
              states: { 2: "visited", 4: "found" },
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            { kind: "calc", label: "run[4]", left: "run[4 − 2] + 1", op: "=", right: "1 + 1", result: "2" },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: 'i = 5 · "bc" is not "ab"',
          body:
            'The last window is `sequence[3:5] = "bc"` - no match, so `run[5]` stays 0. Every end position has been examined.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sequence",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              states: { 3: "active", 4: "active" },
              window: { from: 3, to: 4 },
              indexLabels: [0, 1, 2, 3, 4],
            },
            { kind: "calc", left: '"bc"', op: "==", right: '"ab"', result: "False" },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "The largest value ever written into `run` was 2, so the longest run of consecutive copies has length 2.\n\nEach of the n positions costs one slice comparison of up to m characters: O(n · m) time, O(n) space.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "run (copies ending at i)",
              values: [0, 0, 1, 0, 2, 0],
              states: { 2: "found", 4: "found" },
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n · m) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "kmp-run",
      name: "KMP + run DP",
      tagline: "Find every occurrence of word in one linear scan with KMP, then chain adjacent matches.",
      time: "O(n + m)",
      space: "O(n + m)",
      pseudocode: [
        "m = len(word)",
        "lps = prefix function of word",
        "j = 0",
        "run = [0] * (len(sequence) + 1)",
        "for i, ch in enumerate(sequence, 1):",
        "    while j and ch != word[j]:",
        "        j = lps[j - 1]",
        "    if ch == word[j]:",
        "        j += 1",
        "    if j == m:",
        "        run[i] = run[i - m] + 1",
        "        j = lps[j - 1]",
        "return max(run)",
      ],
      code: `def max_repeating(sequence, word):
    m = len(word)
    lps, j = [0] * m, 0
    for i in range(1, m):
        while j and word[i] != word[j]:
            j = lps[j - 1]
        if word[i] == word[j]:
            j += 1
        lps[i] = j
    run = [0] * (len(sequence) + 1)
    j = 0
    for i, ch in enumerate(sequence, 1):
        while j and ch != word[j]:
            j = lps[j - 1]
        if ch == word[j]:
            j += 1
        if j == m:
            run[i] = run[i - m] + 1
            j = lps[j - 1]
    return max(run)`,
      steps: [
        {
          title: 'Prefix table of "ab"',
          body:
            "KMP compares `sequence` with `word` character by character and never re-reads a character. To do that it needs `lps`: for each prefix of `word`, the length of its longest proper prefix that is also a suffix.\n\nFor `\"ab\"`: at `i = 1`, `'b'` does not equal `word[0] = 'a'`, so `lps = [0, 0]` - there is no border to fall back on. (For `\"aba\"` the last entry would be 1.)",
          pseudoLine: 2,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b"],
              states: { 0: "compare", 1: "active" },
            },
            { kind: "calc", left: '"b"', op: "==", right: '"a"', result: "False" },
            {
              kind: "array",
              label: "lps",
              values: [0, 0],
              indexLabels: [0, 1],
              caption: "longest border of each prefix",
            },
          ],
        },
        {
          title: "i = 1 · 'a' matches word[0]",
          body:
            "`j` counts how many characters of `word` are matched so far. At `i = 1`, `ch = 'a'` equals `word[0] = 'a'`, so `j` becomes 1.\n\nThe next character must match `word[1]`, not `word[0]`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "sequence",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b"],
              states: { 0: "found" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "j", value: "0 → 1", state: "new" }] },
          ],
        },
        {
          title: "i = 2 · 'b' completes a match",
          body:
            "`'b' == word[1]`, so `j` becomes 2 = `m`: a full copy of `word` ends at index 2. Record it: `run[2] = run[2 − 2] + 1 = 1`.\n\nThen fall back with `j = lps[1] = 0` so the scan can find the next (possibly overlapping) copy.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "sequence",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              states: { 0: "found", 1: "found" },
              window: { from: 0, to: 1 },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "run (copies ending at i)",
              values: [0, 0, 1, 0, 0, 0],
              states: { 2: "found" },
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            { kind: "calc", label: "run[2]", left: "run[2 − 2] + 1", op: "=", right: "0 + 1", result: "1" },
          ],
        },
        {
          title: "i = 3 · 'a' matches again",
          body:
            "After the fallback `j = 0`, the character `'a'` at index 3 matches `word[0]` and `j` returns to 1. The scan simply continues - index 3 was never compared before.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "sequence",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b"],
              states: { 0: "found" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "j", value: "0 → 1", state: "new" }] },
          ],
        },
        {
          title: "i = 4 · second match → run[4] = 2",
          body:
            "`'b'` matches `word[1]` again, so a copy ends at index 4: `run[4] = run[4 − 2] + 1 = run[2] + 1 = 2`.\n\nTwo adjacent copies have now been chained, exactly like in the DP approach - but KMP found this occurrence without re-checking `sequence[2]`.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "sequence",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              states: { 2: "found", 3: "found" },
              window: { from: 2, to: 3 },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "run (copies ending at i)",
              values: [0, 0, 1, 0, 2, 0],
              states: { 2: "visited", 4: "found" },
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            { kind: "calc", label: "run[4]", left: "run[4 − 2] + 1", op: "=", right: "1 + 1", result: "2" },
          ],
          note: {
            kind: "tip",
            title: "Why lps matters",
            text: "After a match, j = lps[m − 1] keeps the longest border of word matched. For \"ab\" that border is empty, but for \"aba\" it would be 1, so a mismatch never rewinds the sequence pointer.",
          },
        },
        {
          title: "i = 5 · 'c' mismatches, j = 0",
          body:
            "`'c'` is compared with `word[0] = 'a'`: not equal. The `while` loop only falls back when `j > 0` - here `j = 0`, so there is nothing to fall back to and the scan just ends.\n\nNo copy ends at index 5.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "sequence",
              chars: true,
              values: ["a", "b", "a", "b", "c"],
              states: { 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "word",
              chars: true,
              values: ["a", "b"],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: '"c"', op: "==", right: '"a"', result: "False" },
          ],
        },
        {
          title: "Return max(run) = 2",
          body:
            "The run array holds `[0, 0, 1, 0, 2, 0]`, so `max(run) = 2`. KMP scanned the sequence once and every fallback reuses work already done - O(n + m) time, O(n + m) space.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "run (copies ending at i)",
              values: [0, 0, 1, 0, 2, 0],
              states: { 2: "found", 4: "found" },
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n + m) time · O(n + m) space" },
          ],
        },
      ],
    },
  ],
};
