import type { Lesson } from "../../lib/types";

export const substringWithConcatenation: Lesson = {
  question: 30,
  statement:
    "You are given a string `s` and an array of strings `words` - all words have the same length. A concatenated substring contains every word exactly once, in any order. Return the starting indices of all such substrings in `s`.",
  example: {
    input: 's = "barfoothefoobarman", words = ["foo", "bar"]',
    output: "[0, 9]",
    explanation: 'The substrings starting at 0 and 9 are "barfoo" and "foobar".',
  },
  tags: ["Hash Table", "String", "Sliding Window"],
  approaches: [
    {
      id: "every-start",
      name: "Check every start",
      tagline: "For each starting index, slice the window into words and compare the counts.",
      time: "O(m · n · k)",
      space: "O(n · k)",
      pseudocode: [
        "need = Counter(words)",
        "span = n * k",
        "for start in range(len(s) - span + 1):",
        "    counts = Counter of s[start:start+span] sliced every k",
        "    if counts == need:",
        "        result.append(start)",
        "return result",
      ],
      code: `from collections import Counter

def find_substring(s, words):
    n, k = len(words), len(words[0])
    need = Counter(words)
    span = n * k
    result = []
    for start in range(len(s) - span + 1):
        counts = Counter(s[start + j * k:start + (j + 1) * k] for j in range(n))
        if counts == need:
            result.append(start)
    return result`,
      steps: [
        {
          title: "One multiset to match",
          body:
            "All words have the same length `k = 3`, so every valid substring is exactly `span = n·k = 6` characters long. Order inside the window does not matter - only how many of each word it contains.\n\nSo the target is a bag of words: `need = {foo: 1, bar: 1}`. With `len(s) = 18` there are 18 − 6 + 1 = 13 starting indices to test.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "r", "f", "o", "o", "t", "h", "e", "f", "o", "o", "b", "a", "r", "m", "a", "n"],
              caption: "18 characters · every word is 3 long",
            },
            { kind: "hash", label: "need", entries: [{ key: "foo", value: "1" }, { key: "bar", value: "1" }] },
            { kind: "calc", label: "span = n × k", left: "2", op: "×", right: "3", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "k", value: "3" },
                { name: "starts", value: "13" },
              ],
            },
          ],
        },
        {
          title: "start = 0: cut out 'barfoo'",
          body:
            'Take the 6-character window at index 0: `s[0:6] = "barfoo"`. Slice it every `k = 3` characters - `"bar"` then `"foo"` - and count the pieces: `{bar: 1, foo: 1}`.\n\nThe arcs show the two chunks the window was cut into.',
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "r", "f", "o", "o", "t", "h", "e", "f", "o", "o", "b", "a", "r", "m", "a", "n"],
              states: { 0: "active", 1: "active", 2: "active", 3: "compare", 4: "compare", 5: "compare" },
              window: { from: 0, to: 5 },
              connectors: [
                { from: 0, to: 2, label: "bar", tone: "amber" },
                { from: 3, to: 5, label: "foo", tone: "amber" },
              ],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [{ key: "bar", value: "1", state: "new" }, { key: "foo", value: "1", state: "new" }],
            },
            { kind: "vars", items: [{ name: "start", value: "0" }] },
          ],
        },
        {
          title: "Counts match → record 0",
          body:
            "Compare the two bags: `{bar: 1, foo: 1}` equals `need`, so the window is a concatenation of all words and `0` goes into `result`.\n\nOne word missing or one extra and the counters would differ - that is the entire test.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [{ key: "bar", value: "1", state: "found" }, { key: "foo", value: "1", state: "found" }],
            },
            {
              kind: "hash",
              label: "need",
              entries: [{ key: "foo", value: "1", state: "found" }, { key: "bar", value: "1", state: "found" }],
            },
            { kind: "vars", items: [{ name: "result", value: "[0]" }] },
          ],
        },
        {
          title: "start = 1: 'arfoot'",
          body:
            'The next start is 1, not 3 - a window can begin anywhere. `s[1:7] = "arfoot"` slices into `"arf"` and `"oot"`.\n\nCount them: `{arf: 1, oot: 1}`. Neither chunk is even a word from the list.',
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "r", "f", "o", "o", "t", "h", "e", "f", "o", "o", "b", "a", "r", "m", "a", "n"],
              states: { 1: "active", 2: "active", 3: "active", 4: "compare", 5: "compare", 6: "compare" },
              window: { from: 1, to: 6 },
              connectors: [
                { from: 1, to: 3, label: "arf", tone: "muted" },
                { from: 4, to: 6, label: "oot", tone: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [{ key: "arf", value: "1", state: "muted" }, { key: "oot", value: "1", state: "muted" }],
            },
            { kind: "vars", items: [{ name: "start", value: "1" }] },
          ],
        },
        {
          title: "Compare → reject",
          body:
            "`{arf: 1, oot: 1}` has keys that `need` does not - and `foo` / `bar` are missing entirely. No match, so nothing is appended.\n\nThe same two-step check (count, then compare) repeats for every start.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [{ key: "arf", value: "1", state: "muted" }, { key: "oot", value: "1", state: "muted" }],
            },
            { kind: "hash", label: "need", entries: [{ key: "foo", value: "1" }, { key: "bar", value: "1" }] },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[0]" },
                { name: "match", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "start = 9: 'foobar'",
          body:
            'Skip over the rejected starts 2-8. At 9 the window is `s[9:15] = "foobar"` → `"foo"` and `"bar"`.\n\nCounts: `{foo: 1, bar: 1}` - exactly `need` again.',
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "r", "f", "o", "o", "t", "h", "e", "f", "o", "o", "b", "a", "r", "m", "a", "n"],
              states: { 9: "active", 10: "active", 11: "active", 12: "compare", 13: "compare", 14: "compare" },
              window: { from: 9, to: 14 },
              connectors: [
                { from: 9, to: 11, label: "foo", tone: "amber" },
                { from: 12, to: 14, label: "bar", tone: "amber" },
              ],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [{ key: "foo", value: "1", state: "new" }, { key: "bar", value: "1", state: "new" }],
            },
            { kind: "vars", items: [{ name: "start", value: "9" }] },
          ],
        },
        {
          title: "Record 9",
          body:
            "The counters are equal again, so `result.append(9)` → `[0, 9]`.\n\nStart 12 (`\"bar\"` + `\"man\"`) is tested too; `man` is not in the list, so it is rejected.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "r", "f", "o", "o", "t", "h", "e", "f", "o", "o", "b", "a", "r", "m", "a", "n"],
              states: { 9: "found", 10: "found", 11: "found", 12: "found", 13: "found", 14: "found" },
              window: { from: 9, to: 14 },
            },
            { kind: "vars", items: [{ name: "result", value: "[0, 9]", state: "found" }] },
          ],
        },
        {
          title: "Return [0, 9]",
          body:
            "All 13 starts were checked and exactly two matched. The answer is `[0, 9]` - the order of words inside each window never mattered, only the counts.\n\nThis costs O(m · n · k): 13 starts × 2 chunks × 3 characters to slice.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "r", "f", "o", "o", "t", "h", "e", "f", "o", "o", "b", "a", "r", "m", "a", "n"],
              states: {
                0: "found",
                1: "found",
                2: "found",
                3: "found",
                4: "found",
                5: "found",
                9: "found",
                10: "found",
                11: "found",
                12: "found",
                13: "found",
                14: "found",
              },
              caption: "the two matching windows",
            },
            { kind: "answer", label: "return", value: "[0, 9]", sub: "O(m·n·k) time · O(n·k) space" },
          ],
        },
      ],
    },
    {
      id: "offset-window",
      name: "Aligned sliding window",
      tagline: "Group starts by start % k and slide a word-sized window instead of recounting.",
      time: "O(m · n)",
      space: "O(n · k)",
      pseudocode: [
        "need = Counter(words)",
        "span = n * k",
        "for offset in range(k):",
        "    window = Counter()",
        "    for end in range(offset, len(s) - k + 1, k):",
        "        window[s[end:end+k]] += 1",
        "        if end - offset >= span:",
        "            window[s[end-span:end-span+k]] -= 1",
        "        if window == need:",
        "            result.append(end - span + k)",
        "return result",
      ],
      code: `from collections import Counter

def find_substring(s, words):
    n, k = len(words), len(words[0])
    need, span = Counter(words), n * k
    result = []
    for offset in range(k):
        window = Counter()
        for end in range(offset, len(s) - k + 1, k):
            window[s[end:end + k]] += 1
            if end - offset >= span:
                old = s[end - span:end - span + k]
                window[old] -= 1
                if not window[old]:
                    del window[old]
            if window == need:
                result.append(end - span + k)
    return result`,
      steps: [
        {
          title: "Group starts by offset",
          body:
            "Re-counting every window from scratch repeats the same slices over and over. Notice that starts can be grouped by `start % k`: within one group consecutive starts differ by exactly `k`, i.e. one word.\n\nSo for each `offset` in 0..k-1, slide a window that always holds exactly `n` words: add the next word on the right, drop the oldest on the left.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "r", "f", "o", "o", "t", "h", "e", "f", "o", "o", "b", "a", "r", "m", "a", "n"],
              states: { 0: "active", 3: "active", 6: "active", 9: "active", 12: "active", 15: "active" },
              caption: "offset 0: the word starts are 0, 3, 6, ...",
            },
            {
              kind: "vars",
              items: [
                { name: "offset", value: "0" },
                { name: "n", value: "2" },
                { name: "k", value: "3" },
                { name: "span", value: "6" },
              ],
            },
          ],
        },
        {
          title: "end 0: add 'bar'",
          body:
            'The window is a Counter of words, not characters. Add `s[0:3] = "bar"`: `window = {bar: 1}`.\n\nOnly one word so far - a match needs two.',
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "r", "f", "o", "o", "t", "h", "e", "f", "o", "o", "b", "a", "r", "m", "a", "n"],
              states: { 0: "active", 1: "active", 2: "active" },
              window: { from: 0, to: 2 },
              pointers: [{ name: "end", index: 0, tone: "mint" }],
            },
            { kind: "hash", label: "window", entries: [{ key: "bar", value: "1", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "end", value: "0" },
                { name: "left", value: "0" },
              ],
            },
          ],
        },
        {
          title: "end 3: add 'foo' → full window",
          body:
            'Next word starts at 3: `s[3:6] = "foo"`. `window = {bar: 1, foo: 1}` now holds `n = 2` words, spanning `s[0:6]`.\n\nOnce the window is full, every new word must be paired with dropping the oldest one.',
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "r", "f", "o", "o", "t", "h", "e", "f", "o", "o", "b", "a", "r", "m", "a", "n"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "active", 5: "active" },
              window: { from: 0, to: 5 },
              pointers: [{ name: "end", index: 3, tone: "mint" }],
            },
            {
              kind: "hash",
              label: "window",
              entries: [{ key: "bar", value: "1" }, { key: "foo", value: "1", state: "new" }],
            },
            {
              kind: "vars",
              items: [
                { name: "end", value: "3" },
                { name: "left", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Compare → match at 0",
          body:
            "`window == need`? Both are `{bar: 1, foo: 1}` - yes. Record the window start: `end - span + k = 3 - 6 + 3 = 0`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "window",
              entries: [{ key: "bar", value: "1", state: "found" }, { key: "foo", value: "1", state: "found" }],
            },
            {
              kind: "hash",
              label: "need",
              entries: [{ key: "foo", value: "1", state: "found" }, { key: "bar", value: "1", state: "found" }],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "0" },
                { name: "result", value: "[0]" },
              ],
            },
          ],
        },
        {
          title: "end 6: add 'the', drop 'bar'",
          body:
            'Add `s[6:9] = "the"` → `{bar: 1, foo: 1, the: 1}`, one word too many. The window already spans 6 characters, so remove the oldest word `s[0:3] = "bar"`.\n\nNow `window = {foo: 1, the: 1}` over `s[3:9]`.',
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "r", "f", "o", "o", "t", "h", "e", "f", "o", "o", "b", "a", "r", "m", "a", "n"],
              states: { 0: "out", 1: "out", 2: "out", 3: "visited", 4: "visited", 5: "visited", 6: "active", 7: "active", 8: "active" },
              window: { from: 3, to: 8 },
              pointers: [
                { name: "left", index: 3 },
                { name: "end", index: 6, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "window",
              entries: [{ key: "foo", value: "1" }, { key: "the", value: "1", state: "new" }],
            },
            {
              kind: "vars",
              items: [
                { name: "added", value: "the" },
                { name: "dropped", value: "bar", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Compare → no match",
          body:
            "`{foo: 1, the: 1}` is not `{foo: 1, bar: 1}` - `the` is not a word from the list, and `bar` is gone. Nothing is recorded.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "window",
              entries: [{ key: "foo", value: "1" }, { key: "the", value: "1", state: "muted" }],
            },
            { kind: "hash", label: "need", entries: [{ key: "foo", value: "1" }, { key: "bar", value: "1" }] },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[0]" },
                { name: "match", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "end 12: add 'bar', drop 'the'",
          body:
            'At end 9 adding `foo` and dropping `foo` changed nothing. At end 12 add `s[12:15] = "bar"` and drop `s[6:9] = "the"` → `{foo: 1, bar: 1}` again, now over `s[9:15]`.',
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "r", "f", "o", "o", "t", "h", "e", "f", "o", "o", "b", "a", "r", "m", "a", "n"],
              states: { 3: "out", 4: "out", 5: "out", 6: "out", 7: "out", 8: "out", 9: "visited", 10: "visited", 11: "visited", 12: "active", 13: "active", 14: "active" },
              window: { from: 9, to: 14 },
              pointers: [
                { name: "left", index: 9 },
                { name: "end", index: 12, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "window",
              entries: [{ key: "foo", value: "1" }, { key: "bar", value: "1", state: "new" }],
            },
            {
              kind: "vars",
              items: [
                { name: "added", value: "bar" },
                { name: "dropped", value: "the", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Compare → match at 9",
          body:
            "Equal again → record `end - span + k = 12 - 6 + 3 = 9`. The result is `[0, 9]`.\n\nEach word enters and leaves the window once per offset, so the recounting is gone - but the full Counter comparison still costs up to O(n) at every step.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "window",
              entries: [{ key: "foo", value: "1", state: "found" }, { key: "bar", value: "1", state: "found" }],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "9" },
                { name: "result", value: "[0, 9]", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return [0, 9]",
          body:
            "Offsets 1 and 2 are processed the same way and find nothing. The answer is `[0, 9]`.\n\nTotal time O(m · n) worst case: O(m) slices plus one Counter comparison per word position.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "[0, 9]", sub: "O(m·n) time · O(n·k) space" }],
        },
      ],
    },
    {
      id: "matched-count",
      name: "Sliding window + matched count",
      tagline: "Keep a running count of words in the window and shrink only while one appears too often.",
      time: "O((m + n) · k)",
      space: "O(n · k)",
      pseudocode: [
        "need = Counter(words)",
        "for offset in range(k):",
        "    left, matched, window = offset, 0, Counter()",
        "    for end in range(offset, len(s) - k + 1, k):",
        "        word = s[end:end+k]",
        "        if word not in need:",
        "            reset window, matched = 0, left = end + k",
        "            continue",
        "        window[word] += 1; matched += 1",
        "        while window[word] > need[word]:",
        "            drop s[left:left+k]; matched -= 1; left += k",
        "        if matched == n:",
        "            result.append(left)",
        "return result",
      ],
      code: `from collections import Counter

def find_substring(s, words):
    n, k = len(words), len(words[0])
    need, result = Counter(words), []
    for offset in range(k):
        left, matched, window = offset, 0, Counter()
        for end in range(offset, len(s) - k + 1, k):
            word = s[end:end + k]
            if word not in need:
                window.clear()
                matched, left = 0, end + k
                continue
            window[word] += 1
            matched += 1
            while window[word] > need[word]:
                window[s[left:left + k]] -= 1
                matched -= 1
                left += k
            if matched == n:
                result.append(left)
    return result`,
      steps: [
        {
          title: "Same window, a running count",
          body:
            'This trace uses LeetCode\'s third example, `s = "barfoofoobarthefoobarman"`, `words = ["bar", "foo", "the"]` - one of the cases where the shrink loop actually fires.\n\nIdea: instead of comparing whole Counters, keep `matched` = how many words sit in the window, and shrink only while the newest word appears too often. `need = {bar: 1, foo: 1, the: 1}`.',
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "r", "f", "o", "o", "f", "o", "o", "b", "a", "r", "t", "h", "e", "f", "o", "o", "b", "a", "r", "m", "a", "n"],
              caption: "24 characters = 8 words of length 3",
            },
            {
              kind: "hash",
              label: "need",
              entries: [{ key: "bar", value: "1" }, { key: "foo", value: "1" }, { key: "the", value: "1" }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "k", value: "3" },
                { name: "span", value: "9" },
              ],
            },
          ],
        },
        {
          title: "end 0: add 'bar' → matched 1",
          body:
            'offset 0, `left = 0`. Read `s[0:3] = "bar"`: it is in `need`, so `window[bar] = 1` and `matched = 1`. It does not exceed its quota (1 ≤ 1).',
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "r", "f", "o", "o", "f", "o", "o", "b", "a", "r", "t", "h", "e", "f", "o", "o", "b", "a", "r", "m", "a", "n"],
              states: { 0: "active", 1: "active", 2: "active" },
              window: { from: 0, to: 2 },
              pointers: [{ name: "end", index: 0, tone: "mint" }],
            },
            { kind: "hash", label: "window", entries: [{ key: "bar", value: "1", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "matched", value: "1" },
                { name: "left", value: "0" },
              ],
            },
          ],
        },
        {
          title: "end 3: add 'foo' → matched 2",
          body:
            '`s[3:6] = "foo"` is also wanted: `{bar: 1, foo: 1}`, `matched = 2`. Still below `n = 3`.',
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "r", "f", "o", "o", "f", "o", "o", "b", "a", "r", "t", "h", "e", "f", "o", "o", "b", "a", "r", "m", "a", "n"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "active", 5: "active" },
              window: { from: 0, to: 5 },
              pointers: [{ name: "end", index: 3, tone: "mint" }],
            },
            {
              kind: "hash",
              label: "window",
              entries: [{ key: "bar", value: "1" }, { key: "foo", value: "1", state: "new" }],
            },
            {
              kind: "vars",
              items: [
                { name: "matched", value: "2" },
                { name: "left", value: "0" },
              ],
            },
          ],
        },
        {
          title: "end 6: second 'foo' overflows",
          body:
            'Add `s[6:9] = "foo"` again → `window[foo] = 2`, `matched = 3`. But `need[foo] = 1`: compute `2 > 1` - true, so the window is invalid and the while loop must shrink.',
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "r", "f", "o", "o", "f", "o", "o", "b", "a", "r", "t", "h", "e", "f", "o", "o", "b", "a", "r", "m", "a", "n"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "active", 7: "active", 8: "active" },
              window: { from: 0, to: 8 },
              pointers: [{ name: "end", index: 6, tone: "mint" }],
            },
            {
              kind: "hash",
              label: "window",
              entries: [{ key: "bar", value: "1" }, { key: "foo", value: "2", state: "found" }],
            },
            { kind: "calc", label: "window[foo] > need[foo]", left: "2", op: ">", right: "1", result: "True" },
            { kind: "vars", items: [{ name: "matched", value: "3" }] },
          ],
        },
        {
          title: "Shrink from the left: 0 → 3 → 6",
          body:
            "Drop the word at `left` and move left by `k` until the extra `foo` is gone: drop `bar` (left 0 → 3), still two foos, drop `foo` (left 3 → 6). Now `window = {foo: 1}`, `matched = 1`.\n\nBoth dropped words leave the window for good - `left` never moves back.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "r", "f", "o", "o", "f", "o", "o", "b", "a", "r", "t", "h", "e", "f", "o", "o", "b", "a", "r", "m", "a", "n"],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "active", 7: "active", 8: "active" },
              window: { from: 6, to: 8 },
              pointers: [
                { name: "left", index: 6 },
                { name: "end", index: 6, tone: "mint" },
              ],
            },
            { kind: "hash", label: "window", entries: [{ key: "foo", value: "1" }] },
            {
              kind: "vars",
              items: [
                { name: "matched", value: "1" },
                { name: "left", value: "6", state: "active" },
              ],
            },
          ],
        },
        {
          title: "end 9: add 'bar' → matched 2",
          body:
            '`s[9:12] = "bar"` fits the quota: `{foo: 1, bar: 1}`, `matched = 2`.',
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "r", "f", "o", "o", "f", "o", "o", "b", "a", "r", "t", "h", "e", "f", "o", "o", "b", "a", "r", "m", "a", "n"],
              states: { 6: "visited", 7: "visited", 8: "visited", 9: "active", 10: "active", 11: "active" },
              window: { from: 6, to: 11 },
              pointers: [
                { name: "left", index: 6 },
                { name: "end", index: 9, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "window",
              entries: [{ key: "foo", value: "1" }, { key: "bar", value: "1", state: "new" }],
            },
            {
              kind: "vars",
              items: [
                { name: "matched", value: "2" },
                { name: "left", value: "6" },
              ],
            },
          ],
        },
        {
          title: "end 12: 'the' completes → record 6",
          body:
            '`s[12:15] = "the"` → `matched = 3 = n`. The window `s[6:15]` is `"foobarthe"` - all three words once - so record `left = 6`.',
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "r", "f", "o", "o", "f", "o", "o", "b", "a", "r", "t", "h", "e", "f", "o", "o", "b", "a", "r", "m", "a", "n"],
              states: { 6: "found", 7: "found", 8: "found", 9: "found", 10: "found", 11: "found", 12: "found", 13: "found", 14: "found" },
              window: { from: 6, to: 14 },
              pointers: [
                { name: "left", index: 6 },
                { name: "end", index: 12, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "window",
              entries: [{ key: "foo", value: "1" }, { key: "bar", value: "1" }, { key: "the", value: "1", state: "new" }],
            },
            {
              kind: "vars",
              items: [
                { name: "matched", value: "3" },
                { name: "left", value: "6" },
                { name: "result", value: "[6]" },
              ],
            },
          ],
        },
        {
          title: "end 15: 'foo' overflows → left 9, record 9",
          body:
            "Add `foo` → `window[foo] = 2 > 1`, so drop the `foo` at left 6 and set `left = 9`, `matched = 3`. The window `s[9:18]` = `\"barthefoo\"` matches → record 9.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "r", "f", "o", "o", "f", "o", "o", "b", "a", "r", "t", "h", "e", "f", "o", "o", "b", "a", "r", "m", "a", "n"],
              states: { 6: "out", 7: "out", 8: "out", 9: "found", 10: "found", 11: "found", 12: "found", 13: "found", 14: "found", 15: "found", 16: "found", 17: "found" },
              window: { from: 9, to: 17 },
              pointers: [
                { name: "left", index: 9 },
                { name: "end", index: 15, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "window",
              entries: [{ key: "foo", value: "1" }, { key: "bar", value: "1" }, { key: "the", value: "1" }],
            },
            { kind: "calc", label: "window[foo] > need[foo]", left: "2", op: ">", right: "1", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "matched", value: "3" },
                { name: "left", value: "9", state: "active" },
                { name: "result", value: "[6, 9]" },
              ],
            },
          ],
        },
        {
          title: "end 18: 'bar' overflows → left 12, record 12",
          body:
            "Same story with `bar`: `window[bar]` becomes 2, drop the `bar` at left 9 → `left = 12`, `matched = 3`. Window `s[12:21]` = `\"thefoobar\"` → record 12.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "r", "f", "o", "o", "f", "o", "o", "b", "a", "r", "t", "h", "e", "f", "o", "o", "b", "a", "r", "m", "a", "n"],
              states: { 9: "out", 10: "out", 11: "out", 12: "found", 13: "found", 14: "found", 15: "found", 16: "found", 17: "found", 18: "found", 19: "found", 20: "found" },
              window: { from: 12, to: 20 },
              pointers: [
                { name: "left", index: 12 },
                { name: "end", index: 18, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "window",
              entries: [{ key: "foo", value: "1" }, { key: "bar", value: "1" }, { key: "the", value: "1" }],
            },
            { kind: "calc", label: "window[bar] > need[bar]", left: "2", op: ">", right: "1", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "matched", value: "3" },
                { name: "left", value: "12", state: "active" },
                { name: "result", value: "[6, 9, 12]" },
              ],
            },
          ],
        },
        {
          title: "end 21: 'man' is not a word → reset",
          body:
            '`s[21:24] = "man"` is not in `need`, so no valid substring can cross it: clear the window, `matched = 0`, and jump `left = end + k = 24`.',
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "r", "f", "o", "o", "f", "o", "o", "b", "a", "r", "t", "h", "e", "f", "o", "o", "b", "a", "r", "m", "a", "n"],
              states: { 21: "compare", 22: "compare", 23: "compare" },
              pointers: [{ name: "end", index: 21, tone: "mint" }],
            },
            { kind: "hash", label: "window", entries: [], emptyHint: "cleared" },
            {
              kind: "vars",
              items: [
                { name: "matched", value: "0" },
                { name: "left", value: "24" },
              ],
            },
          ],
        },
        {
          title: "Return [6, 9, 12]",
          body:
            "Offsets 1 and 2 find nothing extra. Every word position is visited once per offset and each word is dropped at most once, so the total work is O((m + n) · k) - the best known here.",
          pseudoLine: 14,
          codeLine: 22,
          visual: [{ kind: "answer", label: "return", value: "[6, 9, 12]", sub: "O((m+n)·k) time · O(n·k) space" }],
        },
      ],
    },
  ],
};
