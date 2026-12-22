import type { Lesson } from "../../lib/types";

export const maxOccurrencesOfSubstring: Lesson = {
  question: 1297,
  statement:
    "Given a string `s`, return the maximum number of occurrences of any substring that has at most `maxLetters` distinct characters and whose length is between `minSize` and `maxSize` inclusive.",
  example: {
    input: 's = "aababcaab", maxLetters = 2, minSize = 3, maxSize = 4',
    output: "2",
    explanation:
      "'aab' occurs at indices 0-2 and 6-8 - twice - with 2 distinct letters and length 3. No other allowed substring appears more often.",
  },
  tags: ["String", "Sliding Window", "Hash Table"],
  approaches: [
    {
      id: "every-size",
      name: "Every window size",
      tagline: "Try each allowed length, count every window with few enough letters, keep the best count.",
      time: "O(n · maxSize²)",
      space: "O(n · maxSize)",
      pseudocode: [
        "best = 0",
        "for size in minSize..maxSize:",
        "    counts = {}                 # substring -> occurrences",
        "    for i in 0..n-size:",
        "        w = s[i : i+size]",
        "        if unique_letters(w) <= maxLetters:",
        "            counts[w] += 1",
        "    best = max(best, max(counts.values() or [0]))",
        "return best",
      ],
      code: `def max_freq(s, max_letters, min_size, max_size):
    best = 0
    for size in range(min_size, max_size + 1):
        counts = {}
        for i in range(len(s) - size + 1):
            w = s[i:i + size]
            if len(set(w)) <= max_letters:
                counts[w] = counts.get(w, 0) + 1
        best = max([best] + list(counts.values()))
    return best`,
      steps: [
        {
          title: "size = 3: start the outer loop",
          body:
            "The rules allow any length from `minSize` to `maxSize`, so the literal solution simply tries them all. For one size, every window of that length is sliced out, checked for distinct letters, and counted.\n\nFirst size: 3. `counts` is empty and `best` is still 0.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 0: "active", 1: "active", 2: "active" },
              window: { from: 0, to: 2 },
              caption: "the first window of length 3",
            },
            { kind: "hash", label: "counts (size 3)", entries: [], emptyHint: "no window counted yet" },
            {
              kind: "vars",
              items: [
                { name: "size", value: "3" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "unique('aab') = 2",
          body:
            "Take the first window `w = s[0:3] = \"aab\"`. Its distinct letters are `{a, b}` - that is 2.\n\nHere we only compute the number; the comparison with `maxLetters` is the next step.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
              window: { from: 0, to: 2 },
            },
            { kind: "calc", label: "distinct letters", left: "'aab'", op: "→", right: "{a, b}", result: "2" },
          ],
        },
        {
          title: "2 ≤ 2 → count 'aab'",
          body:
            "`maxLetters = 2` and `2 <= 2`, so this window is legal: `counts['aab'] = 1`.\n\nA window with 3 distinct letters would be dropped instead - `\"abc\"` is coming up.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "2", op: "≤", right: "2", result: "true", verdict: "match", verdictText: "maxLetters = 2 → keep" },
            { kind: "hash", label: "counts", entries: [{ key: "aab", value: "1", state: "new" }] },
          ],
        },
        {
          title: "'aba' also has 2 letters",
          body:
            "Slide the window one cell right: `s[1:4] = \"aba\"`, distinct letters `{a, b}` = 2 ≤ 2, so `counts['aba'] = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 0: "visited", 1: "compare", 2: "compare", 3: "compare" },
              window: { from: 1, to: 3 },
            },
            { kind: "calc", left: "'aba'", op: "→", right: "{a, b}", result: "2", verdict: "match", verdictText: "2 ≤ 2 → keep" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "aab", value: "1" },
                { key: "aba", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "'bab' qualifies as well",
          body:
            "The next window is `s[2:5] = \"bab\"` - again `{a, b}`, so it is counted too. Three different substrings now hold one occurrence each.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 0: "visited", 1: "visited", 2: "compare", 3: "compare", 4: "compare" },
              window: { from: 2, to: 4 },
            },
            { kind: "calc", left: "'bab'", op: "→", right: "{a, b}", result: "2", verdict: "match", verdictText: "2 ≤ 2 → keep" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "aab", value: "1" },
                { key: "aba", value: "1" },
                { key: "bab", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "'abc' has 3 letters → skip",
          body:
            "`s[3:6] = \"abc\"` contains `{a, b, c}` - 3 distinct letters, more than `maxLetters = 2`. The `if` fails, so nothing is added to `counts`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 3: "compare", 4: "compare", 5: "compare" },
              window: { from: 3, to: 5 },
            },
            { kind: "calc", left: "'abc'", op: "→", right: "{a, b, c}", result: "3", verdict: "too-big", verdictText: "3 > maxLetters 2 → skip" },
          ],
        },
        {
          title: "'bca' is rejected too",
          body:
            "The window `s[4:7] = \"bca\"` also holds three distinct letters `{a, b, c}`, so it is skipped as well. The counts do not change.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 4: "compare", 5: "compare", 6: "compare" },
              window: { from: 4, to: 6 },
            },
            { kind: "calc", left: "'bca'", op: "→", right: "{a, b, c}", result: "3", verdict: "too-big", verdictText: "3 > maxLetters 2 → skip" },
          ],
        },
        {
          title: "'caa' qualifies",
          body:
            "`s[5:8] = \"caa\"` has only `{a, c}` - 2 letters - so `counts['caa'] = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 5: "compare", 6: "compare", 7: "compare" },
              window: { from: 5, to: 7 },
            },
            { kind: "calc", left: "'caa'", op: "→", right: "{a, c}", result: "2", verdict: "match", verdictText: "2 ≤ 2 → keep" },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "aab", value: "1" },
                { key: "aba", value: "1" },
                { key: "bab", value: "1" },
                { key: "caa", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "'aab' again → 2 occurrences",
          body:
            "The last size-3 window is `s[6:9] = \"aab\"` - the very same string as the first window - so its count becomes 2. The size-3 pass ends with `best = 2`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 6: "compare", 7: "compare", 8: "compare" },
              window: { from: 6, to: 8 },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "aab", value: "2", state: "found" },
                { key: "aba", value: "1" },
                { key: "bab", value: "1" },
                { key: "caa", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "size = 4: nothing beats 2",
          body:
            "The outer loop moves to `size = 4`. Only `\"aaba\"` (0-3) and `\"abab\"` (1-4) stay within 2 letters - the other four windows all contain `a, b, c`. Each legal one appears once, so the size-4 maximum is 1 and `best` stays 2.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare" },
              window: { from: 0, to: 3 },
            },
            {
              kind: "hash",
              label: "counts (size 4)",
              entries: [
                { key: "aaba", value: "1" },
                { key: "abab", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "size", value: "4" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "return best = 2",
          body:
            "`maxSize` is reached, the loop ends, and `best` is returned: **2**. The brute force is correct but slices and re-checks the same characters for every size - the next approaches avoid that.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 0: "found", 1: "found", 2: "found", 6: "found", 7: "found", 8: "found" },
              window: { from: 0, to: 2 },
              caption: "the two occurrences of 'aab'",
            },
            { kind: "answer", label: "return", value: "2", sub: "'aab' appears twice" },
          ],
        },
      ],
    },
    {
      id: "min-size-window",
      name: "minSize sliding window",
      tagline: "Longer windows can never beat their minSize prefix, so slide one length-3 window and count with a Counter.",
      time: "O(n · minSize)",
      space: "O(n · minSize)",
      pseudocode: [
        "counts = {}                         # substring -> occurrences",
        "window = Counter()                  # letters currently inside",
        "for right, ch in enumerate(s):",
        "    window[ch] += 1",
        "    if right >= minSize:",
        "        remove s[right - minSize] from window",
        "    if right >= minSize-1 and len(window) <= maxLetters:",
        "        w = s[right-minSize+1 : right+1]",
        "        counts[w] += 1",
        "return max(counts.values() or [0])",
      ],
      code: `from collections import Counter

def max_freq(s, max_letters, min_size, max_size):
    counts = {}
    window = Counter()
    for right, ch in enumerate(s):
        window[ch] += 1
        if right >= min_size:
            old = s[right - min_size]
            window[old] -= 1
            if window[old] == 0:
                del window[old]
        if right >= min_size - 1 and len(window) <= max_letters:
            w = s[right - min_size + 1:right + 1]
            counts[w] = counts.get(w, 0) + 1
    return max(counts.values(), default=0)`,
      steps: [
        {
          title: "Only length 3 matters",
          body:
            "Why can `maxSize` be ignored? Any valid window of length 4 contains a length-3 prefix with at most the same distinct letters. Every occurrence of the 4-window is also an occurrence of that prefix - so the prefix is at least as frequent.\n\nSo we slide a single window of length `minSize = 3`, keeping a `Counter` of its letters.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 0: "active" },
              pointers: [{ name: "right", index: 0 }],
            },
            { kind: "hash", label: "window", entries: [], emptyHint: "nothing added yet" },
            { kind: "hash", label: "counts", entries: [], emptyHint: "nothing counted yet" },
            { kind: "vars", items: [{ name: "minSize", value: "3" }] },
          ],
        },
        {
          title: "right = 1: window is 'aa'",
          body:
            "Add `s[0] = 'a'` and `s[1] = 'a'`: the counter holds `a → 2`. The window is only 2 long, so `right >= minSize - 1` is false and nothing is counted yet.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 0: "active", 1: "active" },
              window: { from: 0, to: 1 },
              pointers: [{ name: "right", index: 1, tone: "mint" }],
            },
            { kind: "hash", label: "window", entries: [{ key: "a", value: "2", state: "new" }] },
            { kind: "vars", items: [{ name: "right", value: "1" }] },
          ],
        },
        {
          title: "right = 2: first full window",
          body:
            "Add `'b'` - the window `[0..2]` is now `\"aab\"` with 2 distinct letters, so it qualifies: `counts['aab'] = 1`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
              window: { from: 0, to: 2 },
              pointers: [{ name: "right", index: 2, tone: "mint" }],
            },
            { kind: "hash", label: "window", entries: [{ key: "a", value: "2" }, { key: "b", value: "1" }] },
            { kind: "hash", label: "counts", entries: [{ key: "aab", value: "1", state: "new" }] },
          ],
        },
        {
          title: "right = 3: slide to 'aba'",
          body:
            "Add `'a'` (`a → 3`), then drop `s[0] = 'a'` because the window would be 4 long (`a → 2`). The window `[1..3]` is `\"aba\"`, still 2 letters, so it is counted.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 0: "out", 1: "compare", 2: "compare", 3: "compare" },
              window: { from: 1, to: 3 },
              pointers: [{ name: "right", index: 3, tone: "mint" }],
              connectors: [{ from: 0, to: 3, label: "leaves", tone: "muted" }],
            },
            { kind: "hash", label: "window", entries: [{ key: "a", value: "2" }, { key: "b", value: "1" }] },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "aab", value: "1" },
                { key: "aba", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "right = 4: slide to 'bab'",
          body:
            "Same motion: add `'b'`, drop `s[1] = 'a'`. The window `[2..4] = \"bab\"` has 2 letters → `counts['bab'] = 1`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 1: "out", 2: "compare", 3: "compare", 4: "compare" },
              window: { from: 2, to: 4 },
              pointers: [{ name: "right", index: 4, tone: "mint" }],
              connectors: [{ from: 1, to: 4, label: "leaves", tone: "muted" }],
            },
            { kind: "hash", label: "window", entries: [{ key: "a", value: "1" }, { key: "b", value: "2" }] },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "aab", value: "1" },
                { key: "aba", value: "1" },
                { key: "bab", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "right = 5: 'abc' → skip",
          body:
            "Add `'c'`, drop `'b'`: the window is `\"abc\"` with 3 distinct letters. `len(window) <= maxLetters` fails, so no substring is counted.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 2: "out", 3: "compare", 4: "compare", 5: "compare" },
              window: { from: 3, to: 5 },
              pointers: [{ name: "right", index: 5, tone: "mint" }],
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "c", value: "1", state: "new" },
              ],
            },
            { kind: "calc", left: "3", op: ">", right: "2", result: "true", verdict: "too-big", verdictText: "too many distinct letters → skip" },
          ],
        },
        {
          title: "right = 6: 'bca' → skip",
          body:
            "Add `'a'`, drop `'a'`: the multiset changes but the distinct count stays 3 (`{a, b, c}`). Another skip.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 3: "out", 4: "compare", 5: "compare", 6: "compare" },
              window: { from: 4, to: 6 },
              pointers: [{ name: "right", index: 6, tone: "mint" }],
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "c", value: "1" },
              ],
            },
            { kind: "calc", left: "3", op: ">", right: "2", result: "true", verdict: "too-big", verdictText: "still 3 distinct letters → skip" },
          ],
        },
        {
          title: "right = 7: slide to 'caa'",
          body:
            "Add `'a'`, drop `'b'`: the window becomes `\"caa\"` with 2 letters → `counts['caa'] = 1`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 4: "out", 5: "compare", 6: "compare", 7: "compare" },
              window: { from: 5, to: 7 },
              pointers: [{ name: "right", index: 7, tone: "mint" }],
            },
            { kind: "hash", label: "window", entries: [{ key: "a", value: "2" }, { key: "c", value: "1" }] },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "aab", value: "1" },
                { key: "aba", value: "1" },
                { key: "bab", value: "1" },
                { key: "caa", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "right = 8: 'aab' again → 2",
          body:
            "Add `'b'`, drop `'c'`: the window is `\"aab\"` once more, so `counts['aab']` becomes 2 - the maximum. Every window was processed once, with O(1) counter updates.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 6: "compare", 7: "compare", 8: "compare" },
              window: { from: 6, to: 8 },
              pointers: [{ name: "right", index: 8, tone: "mint" }],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "aab", value: "2", state: "found" },
                { key: "aba", value: "1" },
                { key: "bab", value: "1" },
                { key: "caa", value: "1" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "max(counts.values())" },
          ],
        },
      ],
    },
    {
      id: "rolling-hash",
      name: "Rolling hash",
      tagline: "Encode each window as a base-27 number and update it in O(1): subtract the leaving digit, append the new one.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "base, power = 27, 27 ** (minSize - 1)",
        "freq, window = {}, {}",
        "h = left = 0",
        "for right, ch in enumerate(s):",
        "    if right - left == minSize:",
        "        h -= value(s[left]) * power",
        "        drop s[left] from window; left += 1",
        "    h = h * base + value(ch)",
        "    window[ch] += 1",
        "    if window is full and len(window) <= maxLetters:",
        "        freq[h] += 1",
        "return max(freq.values() or [0])",
      ],
      code: `def max_freq(s, max_letters, min_size, max_size):
    base = 27
    power = base ** (min_size - 1)
    freq, window = {}, {}
    h = left = 0
    for right, ch in enumerate(s):
        if right - left == min_size:
            old = s[left]
            h -= (ord(old) - 96) * power
            window[old] -= 1
            if window[old] == 0:
                del window[old]
            left += 1
        h = h * base + (ord(ch) - 96)
        window[ch] = window.get(ch, 0) + 1
        if right - left + 1 == min_size and len(window) <= max_letters:
            freq[h] = freq.get(h, 0) + 1
    return max(freq.values(), default=0)`,
      steps: [
        {
          title: "Hash a window as a number",
          body:
            "Instead of slicing the window and hashing the string, treat it as a number in base 27: `a = 1, b = 2, ..., z = 26`. Then `\"aab\"` is `1·27² + 1·27 + 2`.\n\nThe magic: when the window slides, that number can be updated in O(1) - subtract the leaving digit, multiply by 27, add the new digit. `power = 27^(minSize-1) = 729` is the weight of the leaving digit.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 0: "active" },
              pointers: [{ name: "right", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "base", value: "27" },
                { name: "power", value: "729" },
                { name: "h", value: "0" },
              ],
            },
            { kind: "hash", label: "freq (hash → count)", entries: [], emptyHint: "nothing counted yet" },
          ],
        },
        {
          title: "right = 0, 1: h = 1, then 28",
          body:
            "Append `'a'` (value 1): `h = 0·27 + 1 = 1`. Append `'a'` again: `h = 1·27 + 1 = 28`.\n\nThe window is still shorter than 3, so nothing is counted.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 0: "visited", 1: "active" },
              window: { from: 0, to: 1 },
              pointers: [{ name: "right", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "0", op: "×27 +", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "×27 +", right: "1", result: "28" },
            { kind: "vars", items: [{ name: "h", value: "28", state: "new" }] },
          ],
        },
        {
          title: "right = 2: h = 758",
          body:
            "Append `'b'` (value 2): `h = 28·27 + 2 = 758`. The window `[0..2]` is now full - the hash 758 *is* `\"aab\"`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              window: { from: 0, to: 2 },
              pointers: [{ name: "right", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "28", op: "×27 +", right: "2", result: "758" },
            { kind: "vars", items: [{ name: "h", value: "758", state: "new" }] },
          ],
        },
        {
          title: "2 letters → freq[758] = 1",
          body:
            "The letter set is `{a, b}` - 2 ≤ `maxLetters` - so this hash is counted: `freq[758] = 1`.\n\nOnly the hash is stored, never the substring itself.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            { kind: "hash", label: "window", entries: [{ key: "a", value: "2" }, { key: "b", value: "1" }] },
            { kind: "hash", label: "freq (hash → count)", entries: [{ key: "758", value: "1", state: "new" }] },
          ],
        },
        {
          title: "right = 3: h becomes 784",
          body:
            "The window is full, so first remove the leaving digit: `758 − 1·729 = 29`. Then append `'a'`: `29·27 + 1 = 784`.\n\n784 encodes `\"aba\"` - one subtraction and one multiply-add instead of re-reading three characters.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "active" },
              window: { from: 1, to: 3 },
              pointers: [{ name: "right", index: 3, tone: "mint" }],
            },
            { kind: "calc", label: "drop s[0] = 'a'", left: "758", op: "−", right: "1·729", result: "29" },
            { kind: "calc", label: "append 'a'", left: "29", op: "×27 +", right: "1", result: "784" },
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "758", value: "1" },
                { key: "784", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "right = 4: h becomes 1487",
          body:
            "Drop `s[1] = 'a'`: `784 − 729 = 55`. Append `'b'`: `55·27 + 2 = 1487` - the hash of `\"bab\"`, counted as 1.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 1: "out", 2: "visited", 3: "visited", 4: "active" },
              window: { from: 2, to: 4 },
              pointers: [{ name: "right", index: 4, tone: "mint" }],
            },
            { kind: "calc", label: "drop s[1] = 'a'", left: "784", op: "−", right: "1·729", result: "55" },
            { kind: "calc", label: "append 'b'", left: "55", op: "×27 +", right: "2", result: "1487" },
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "758", value: "1" },
                { key: "784", value: "1" },
                { key: "1487", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "right = 5: 786, but 3 letters",
          body:
            "Drop `'b'`: `1487 − 2·729 = 29`. Append `'c'`: `29·27 + 3 = 786` - the hash of `\"abc\"`.\n\nThis window has 3 distinct letters, so it is not counted.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 2: "out", 3: "visited", 4: "visited", 5: "active" },
              window: { from: 3, to: 5 },
              pointers: [{ name: "right", index: 5, tone: "mint" }],
            },
            { kind: "calc", label: "drop s[2] = 'b'", left: "1487", op: "−", right: "2·729", result: "29" },
            { kind: "calc", label: "append 'c'", left: "29", op: "×27 +", right: "3", result: "786" },
            { kind: "calc", left: "3", op: ">", right: "2", result: "true", verdict: "too-big", verdictText: "distinct letters > maxLetters → skip" },
          ],
        },
        {
          title: "right = 6: 1540, still skipped",
          body:
            "Drop `'a'`: `786 − 729 = 57`. Append `'a'`: `57·27 + 1 = 1540` - the hash of `\"bca\"`. Again 3 distinct letters, so no count.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 3: "out", 4: "visited", 5: "visited", 6: "active" },
              window: { from: 4, to: 6 },
              pointers: [{ name: "right", index: 6, tone: "mint" }],
            },
            { kind: "calc", label: "drop s[3] = 'a'", left: "786", op: "−", right: "1·729", result: "57" },
            { kind: "calc", label: "append 'a'", left: "57", op: "×27 +", right: "1", result: "1540" },
          ],
        },
        {
          title: "right = 7: 2215 for 'caa'",
          body:
            "Drop `'b'`: `1540 − 2·729 = 82`. Append `'a'`: `82·27 + 1 = 2215` - `\"caa\"`, 2 letters, counted.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 4: "out", 5: "visited", 6: "visited", 7: "active" },
              window: { from: 5, to: 7 },
              pointers: [{ name: "right", index: 7, tone: "mint" }],
            },
            { kind: "calc", label: "drop s[4] = 'b'", left: "1540", op: "−", right: "2·729", result: "82" },
            { kind: "calc", label: "append 'a'", left: "82", op: "×27 +", right: "1", result: "2215" },
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "758", value: "1" },
                { key: "784", value: "1" },
                { key: "1487", value: "1" },
                { key: "2215", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "right = 8: back to 758 → 2",
          body:
            "Drop `'c'`: `2215 − 3·729 = 28`. Append `'b'`: `28·27 + 2 = 758` - the hash of `\"aab\"` again, so `freq[758]` becomes 2.\n\nThe maximum count is 2. Every window cost O(1) arithmetic, so the scan is O(n).",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "a", "b", "c", "a", "a", "b"],
              states: { 5: "out", 6: "visited", 7: "visited", 8: "active" },
              window: { from: 6, to: 8 },
              pointers: [{ name: "right", index: 8, tone: "mint" }],
            },
            { kind: "calc", label: "drop s[5] = 'c'", left: "2215", op: "−", right: "3·729", result: "28" },
            { kind: "calc", label: "append 'b'", left: "28", op: "×27 +", right: "2", result: "758" },
            {
              kind: "hash",
              label: "freq",
              entries: [
                { key: "758", value: "2", state: "found" },
                { key: "784", value: "1" },
                { key: "1487", value: "1" },
                { key: "2215", value: "1" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
