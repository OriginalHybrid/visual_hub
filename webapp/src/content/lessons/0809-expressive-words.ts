import type { Lesson } from "../../lib/types";

export const expressiveWords: Lesson = {
  question: 809,
  statement:
    "Sometimes people stretch letters to add emphasis: `hello` becomes `heeellooo`. Given the stretched string `s` and a list `words`, return how many words can be stretched into `s` - a word qualifies when both have the same letter groups in order, and each group in `s` either matches the word's count exactly or is at least 3 and at least the word's count.",
  example: {
    input: 's = "heeellooo", words = ["hello","hi","helo"]',
    output: "1",
    explanation:
      '"hello" stretches into "heeellooo" (e→eee, o→ooo). "hi" has the wrong letters and "helo" has one l where s needs exactly two.',
  },
  tags: ["String", "Two Pointers", "Array"],
  approaches: [
    {
      id: "regex-expansion",
      name: "Regex expansion",
      tagline: "Turn s into a pattern: exact repeats for short runs, bounded ranges for long ones.",
      time: "O(len(s) + total word length)",
      space: "O(len(s))",
      pseudocode: [
        "pattern = \"^\"",
        "for each run (ch, c) in s:",
        "    if c < 3: append escape(ch) * c",
        "    else:     append escape(ch) + \"{1,\" + c + \"}\"",
        "pattern += \"$\"",
        "count = 0",
        "for word in words:",
        "    if pattern matches word: count += 1",
        "return count",
      ],
      code: `import re

def expressive_words(s, words):
    parts = []
    i = 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i]:
            j += 1
        c = j - i
        ch = re.escape(s[i])
        parts.append(ch * c if c < 3 else ch + "{1," + str(c) + "}")
        i = j
    pattern = re.compile("^" + "".join(parts) + "$")
    return sum(1 for w in words if pattern.match(w))`,
      steps: [
        {
          title: "Read s as runs",
          body:
            "Only **groups of equal letters** matter. Walk `s` with `i`; `j` slides right while the letter stays the same, so `c = j - i` is the length of that run.\n\nFor `heeellooo`: `h`×1, `e`×3, `l`×2, `o`×3.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["h", "e", "e", "e", "l", "l", "o", "o", "o"],
              states: { 0: "active", 1: "found", 2: "found", 3: "found", 4: "compare", 5: "compare", 6: "visited", 7: "visited", 8: "visited" },
              caption: "each color is one run: h·1, e·3, l·2, o·3",
            },
            {
              kind: "hash",
              label: "runs of s",
              entries: [
                { key: "h", value: "1" },
                { key: "e", value: "3" },
                { key: "l", value: "2" },
                { key: "o", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Runs of 1-2 must match exactly",
          body:
            "A run of length 1 or 2 in `s` cannot be an expression: stretching always produces at least 3 copies. So the word must have exactly the same count.\n\n`h`×1 becomes `h`, `l`×2 becomes `ll`.",
          pseudoLine: 3,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["h", "e", "e", "e", "l", "l", "o", "o", "o"],
              states: { 0: "active", 4: "active", 5: "active" },
              caption: "short runs: nothing was stretched to reach them",
            },
            {
              kind: "vars",
              items: [
                { name: "h × 1", value: "h" },
                { name: "l × 2", value: "ll" },
              ],
            },
          ],
        },
        {
          title: "Runs of 3+ become ranges",
          body:
            "A run of 3 or more is the expressive one: it can hold the word's own copies, 1 up to the full count, so it becomes a bounded range `{1,c}`.\n\n`e`×3 becomes `e{1,3}`, `o`×3 becomes `o{1,3}`.",
          pseudoLine: 4,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["h", "e", "e", "e", "l", "l", "o", "o", "o"],
              states: { 1: "active", 2: "active", 3: "active", 6: "active", 7: "active", 8: "active" },
              caption: "long runs: the word may contribute 1..c copies",
            },
            {
              kind: "vars",
              items: [
                { name: "e × 3", value: "e{1,3}" },
                { name: "o × 3", value: "o{1,3}" },
              ],
            },
          ],
        },
        {
          title: "Assemble the pattern",
          body:
            "Join the pieces in order and anchor both ends: `^he{1,3}llo{1,3}$`. Any word matching this pattern can be stretched into `s`.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["h", "e", "e", "e", "l", "l", "o", "o", "o"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited" },
            },
            {
              kind: "vars",
              label: "pattern",
              items: [{ name: "^he{1,3}llo{1,3}$", value: "ready", state: "found" }],
            },
          ],
        },
        {
          title: 'Test "hello" → match',
          body:
            "`hello` is h·1 e·1 l·2 o·1. Every group lands in range: `h` = 1, `e` ∈ 1..3, `ll` = 2, `o` ∈ 1..3.\n\nSo `hello` is stretchable and the count grows to 1.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "hello",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "hash",
              label: "group checks",
              entries: [
                { key: "h", value: "1 = 1 ✓", state: "found" },
                { key: "e", value: "1 in 1..3 ✓", state: "found" },
                { key: "l", value: "2 = 2 ✓", state: "found" },
                { key: "o", value: "1 in 1..3 ✓", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: 'Test "hi" → wrong letter',
          body:
            "`hi` is h·1 i·1. The `h` group matches, but the pattern expects `e{1,3}` next and the word offers `i`.\n\nSame letters in the same order is required - `hi` fails.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "hi",
              chars: true,
              values: ["h", "i"],
              states: { 0: "found", 1: "compare" },
            },
            {
              kind: "hash",
              label: "group checks",
              entries: [
                { key: "h", value: "1 = 1 ✓", state: "found" },
                { key: "i", value: "pattern expects e", state: "active" },
              ],
            },
          ],
        },
        {
          title: 'Test "helo" → l too short',
          body:
            "`helo` is h·1 e·1 l·1 o·1. The letters are right, but `s` has `ll` (a run of 2) and short runs must match exactly - the word has only one `l`.\n\nNo match, and `o` is never even reached.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "helo",
              chars: true,
              values: ["h", "e", "l", "o"],
              states: { 0: "found", 1: "found", 2: "compare", 3: "muted" },
            },
            {
              kind: "hash",
              label: "group checks",
              entries: [
                { key: "h", value: "1 = 1 ✓", state: "found" },
                { key: "e", value: "1 in 1..3 ✓", state: "found" },
                { key: "l", value: "1 ≠ 2 · not stretchable", state: "active" },
                { key: "o", value: "not reached", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 1 match",
          body: "Only `hello` can be stretched, so the count is 1.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["hello", "hi", "helo"],
              states: { 0: "found", 1: "out", 2: "out" },
            },
            { kind: "answer", label: "return", value: "1", sub: '"hello" is the only stretchable word' },
          ],
        },
      ],
    },
    {
      id: "rle-compare",
      name: "Run-length encode + compare",
      tagline: "Encode both strings into (letter, count) pairs, then compare letters and counts.",
      time: "O(len(s) + total word length)",
      space: "O(len(s) + max word length)",
      pseudocode: [
        "base = run lengths of s",
        "count = 0",
        "for word in words:",
        "    other = run lengths of word",
        "    if letters of other != letters of base: skip word",
        "    for each pair (c1, c2) of counts:",
        "        ok if c1 == c2 or c1 >= max(c2, 3)",
        "    if every pair ok: count += 1",
        "return count",
      ],
      code: `from itertools import groupby

def runs(t):
    return [(ch, len(list(g))) for ch, g in groupby(t)]

def expressive_words(s, words):
    base = runs(s)
    count = 0
    for word in words:
        other = runs(word)
        if [ch for ch, _ in other] != [ch for ch, _ in base]:
            continue
        if all(c1 == c2 or c1 >= max(c2, 3)
               for (_, c1), (_, c2) in zip(base, other)):
            count += 1
    return count`,
      steps: [
        {
          title: "Encode s into runs",
          body:
            "`groupby` yields every maximal block of equal letters. Keep each letter with its length: `[(h,1), (e,3), (l,2), (o,3)]`.\n\nThis list is the reference shape every word must follow.",
          pseudoLine: 1,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["h", "e", "e", "e", "l", "l", "o", "o", "o"],
              states: { 0: "active", 1: "found", 2: "found", 3: "found", 4: "compare", 5: "compare", 6: "visited", 7: "visited", 8: "visited" },
            },
            {
              kind: "hash",
              label: "base",
              entries: [
                { key: "h", value: "1" },
                { key: "e", value: "3" },
                { key: "l", value: "2" },
                { key: "o", value: "3" },
              ],
            },
          ],
        },
        {
          title: 'Encode "hello" into runs',
          body:
            "Same encoder on the word: `[(h,1), (e,1), (l,2), (o,1)]`. Now both sides are just lists of pairs - no more index juggling.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "hello",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 0: "active", 1: "found", 2: "compare", 3: "compare", 4: "visited" },
            },
            {
              kind: "hash",
              label: "other",
              entries: [
                { key: "h", value: "1" },
                { key: "e", value: "1" },
                { key: "l", value: "2" },
                { key: "o", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Compare the letters first",
          body:
            "If the letters differ at any position, no amount of stretching helps - skip the word immediately.\n\n`[h, e, l, o]` vs `[h, e, l, o]` → identical, so continue to the counts.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "base letters", value: "h e l o" },
                { name: "word letters", value: "h e l o" },
                { name: "equal?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pair h: 1 vs 1 → equal",
          body:
            "For each aligned pair, `c1` is the count in `s` and `c2` the count in the word. Equal counts always pass - nothing needs stretching.\n\n`h`: 1 = 1 ✓.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "hello",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "pair", value: "h" },
                { name: "c1", value: "1" },
                { name: "c2", value: "1" },
                { name: "verdict", value: "equal ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pair e: 3 vs 1 → stretch",
          body:
            "Counts differ, so the stretch rule applies: the run in `s` must be at least 3 (expression happened) and at least as long as the word's run.\n\nCompute the threshold first: `max(c2, 3) = max(1, 3) = 3`. Then `c1 = 3 ≥ 3` → ok.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "hello",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "pair", value: "e" },
                { name: "c1", value: "3" },
                { name: "c2", value: "1" },
                { name: "max(c2, 3)", value: "3" },
                { name: "c1 ≥ that?", value: "3 ≥ 3 → yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pair l: 2 vs 2 → equal",
          body:
            "`l`: 2 = 2 ✓. Equal counts bypass the stretch rule entirely - even though 2 is below 3, nothing was stretched.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "hello",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 2: "active", 3: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "pair", value: "l" },
                { name: "c1", value: "2" },
                { name: "c2", value: "2" },
                { name: "verdict", value: "equal ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pair o: 3 vs 1 → stretch",
          body:
            "`o`: `max(1, 3) = 3` and `3 ≥ 3` → ok. Every pair passed, so `hello` will be counted.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "hello",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 4: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "pair", value: "o" },
                { name: "c1", value: "3" },
                { name: "c2", value: "1" },
                { name: "max(c2, 3)", value: "3" },
                { name: "c1 ≥ that?", value: "3 ≥ 3 → yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "count = 1",
          body:
            "All four pairs passed, so the counter grows by one. Stretching `hello` gives exactly `heeellooo`: e→eee is 1→3 and o→ooo is 1→3.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "hello vs s",
              entries: [
                { key: "h", value: "1 = 1 ✓", state: "found" },
                { key: "e", value: "3 ≥ max(1, 3) ✓", state: "found" },
                { key: "l", value: "2 = 2 ✓", state: "found" },
                { key: "o", value: "3 ≥ max(1, 3) ✓", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: 'Test "hi": letters differ',
          body:
            "`hi` encodes to `[(h,1), (i,1)]`. The letter list `[h, i]` differs from `[h, e, l, o]`, so `continue` skips the word before any counting.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "hi runs",
              entries: [
                { key: "h", value: "1" },
                { key: "i", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "letters", value: "h i ≠ h e l o", state: "active" },
                { name: "count", value: "1" },
              ],
            },
          ],
        },
        {
          title: 'Test "helo": pair l fails',
          body:
            "Letters match, but the `l` pair is `c1 = 2, c2 = 1`: counts differ, `max(1, 3) = 3`, and `2 ≥ 3` is false.\n\nOne bad pair rejects the whole word.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "helo vs s",
              entries: [
                { key: "h", value: "1 = 1 ✓", state: "found" },
                { key: "e", value: "3 ≥ 3 ✓", state: "found" },
                { key: "l", value: "2 < max(1, 3) = 3 ✗", state: "active" },
                { key: "o", value: "not reached", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return count = 1",
          body: "Only `hello` survived, so the answer is 1.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["hello", "hi", "helo"],
              states: { 0: "found", 1: "out", 2: "out" },
            },
            { kind: "answer", label: "return", value: "1", sub: "one stretchable word" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers, run by run",
      tagline: "Walk both strings together, count each run in place, and apply the rule before moving on.",
      time: "O(len(s) + total word length)",
      space: "O(1)",
      pseudocode: [
        "for each word:",
        "    i = j = 0",
        "    while s and word both have characters left:",
        "        if s[i] != word[j]: word fails",
        "        c1 = run length of s starting at i",
        "        c2 = run length of word starting at j",
        "        if c1 != c2 and (c1 < 3 or c1 < c2): word fails",
        "        i += c1, j += c2",
        "    word succeeds only if both strings are exhausted",
        "return number of successful words",
      ],
      code: `def expressive_words(s, words):
    def stretchable(word):
        i = j = 0
        while i < len(s) and j < len(word):
            if s[i] != word[j]:
                return False
            i2, j2 = i, j
            while i2 < len(s) and s[i2] == s[i]:
                i2 += 1
            while j2 < len(word) and word[j2] == word[j]:
                j2 += 1
            c1, c2 = i2 - i, j2 - j
            if c1 != c2 and (c1 < 3 or c1 < c2):
                return False
            i, j = i2, j2
        return i == len(s) and j == len(word)
    return sum(stretchable(w) for w in words)`,
      steps: [
        {
          title: "hello: line up the first letters",
          body:
            "`i` walks `s`, `j` walks the word. The first check is the cheapest: if the current letters differ, the word can never match - the group order is fixed.\n\n`s[0] = h` and `word[0] = h` → same, continue.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["h", "e", "e", "e", "l", "l", "o", "o", "o"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "hello",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
          ],
        },
        {
          title: "Count the h runs: 1 and 1",
          body:
            "Measure each run: `i2` and `j2` slide while the letter repeats, giving `c1 = 1`, `c2 = 1`.\n\nEqual counts need no stretching, so both pointer pairs jump past the run.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["h", "e", "e", "e", "l", "l", "o", "o", "o"],
              window: { from: 0, to: 0 },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "hello",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              window: { from: 0, to: 0 },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "c1", value: "1" },
                { name: "c2", value: "1" },
                { name: "verdict", value: "equal → advance", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Count the e runs: 3 and 1",
          body:
            "Next letter is `e`: `s` has `eee` (c1 = 3) while the word has a single `e` (c2 = 1).\n\nJust the two counts - the rule comes next.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["h", "e", "e", "e", "l", "l", "o", "o", "o"],
              states: { 1: "active", 2: "active", 3: "active" },
              window: { from: 1, to: 3 },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "hello",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 1: "active" },
              window: { from: 1, to: 1 },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "c1", value: "3" },
                { name: "c2", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Apply the rule: 3 vs 1 is allowed",
          body:
            "A pair is legal when counts are equal, or when `s` has at least 3 and at least as many as the word: `c1 ≥ 3` and `c1 ≥ c2`.\n\nHere `3 ≥ 3` and `3 ≥ 1`, so the `e` group is stretchable. Advance to `l`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "c1", value: "3" },
                { name: "c2", value: "1" },
                { name: "c1 ≥ 3", value: "yes" },
                { name: "c1 ≥ c2", value: "yes" },
                { name: "verdict", value: "stretch ok", state: "found" },
              ],
            },
          ],
        },
        {
          title: "l runs: 2 vs 2 → equal",
          body:
            "`s` has `ll` and the word has `ll`: `c1 = c2 = 2`, so the rule passes without any stretch.\n\nEqual always wins, even below 3 - nothing was expressed here.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["h", "e", "e", "e", "l", "l", "o", "o", "o"],
              window: { from: 4, to: 5 },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "hello",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              window: { from: 2, to: 3 },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "c1", value: "2" },
                { name: "c2", value: "2" },
                { name: "verdict", value: "equal → advance", state: "found" },
              ],
            },
          ],
        },
        {
          title: "o runs: 3 vs 1 → stretch ok",
          body:
            "Last group: `ooo` vs `o`. `3 ≥ 3` and `3 ≥ 1` → ok. Both pointer pairs land exactly at the end of their strings.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["h", "e", "e", "e", "l", "l", "o", "o", "o"],
              window: { from: 6, to: 8 },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "array",
              label: "hello",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              window: { from: 4, to: 4 },
              pointers: [{ name: "j", index: 4, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "c1", value: "3" },
                { name: "c2", value: "1" },
                { name: "verdict", value: "stretch ok", state: "found" },
              ],
            },
          ],
        },
        {
          title: "hello: both strings exhausted",
          body:
            "The loop stops when either string runs out. `hello` succeeds only because `i` and `j` both landed exactly at the end - a leftover tail in either would fail.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["h", "e", "e", "e", "l", "l", "o", "o", "o"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found" },
            },
            {
              kind: "array",
              label: "hello",
              chars: true,
              values: ["h", "e", "l", "l", "o"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "9 = len(s)" },
                { name: "j", value: "5 = len(word)" },
                { name: "verdict", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "hi: h matches, then i ≠ e",
          body:
            "`hi` starts fine - `h` vs `h`, both runs 1. But next `s[i] = e` while `word[j] = i`: different letters, so return False immediately.\n\nNo run counting is needed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["h", "e", "e", "e", "l", "l", "o", "o", "o"],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "hi",
              chars: true,
              values: ["h", "i"],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
          ],
        },
        {
          title: "helo: l run 2 vs 1 → fail",
          body:
            "`h` and `e` pass (`e`: 3 vs 1 is a legal stretch). Then `l`: `c1 = 2`, `c2 = 1` - counts differ and `c1 = 2 < 3`, so the rule rejects.\n\nThe run in `s` is too short to be an expression.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["h", "e", "e", "e", "l", "l", "o", "o", "o"],
              window: { from: 4, to: 5 },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "helo",
              chars: true,
              values: ["h", "e", "l", "o"],
              window: { from: 2, to: 2 },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "c1", value: "2" },
                { name: "c2", value: "1" },
                { name: "c1 ≥ 3", value: "no", state: "active" },
                { name: "verdict", value: "fail", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return 1",
          body: "Only `hello` passed every group and ended cleanly, so the function returns 1.",
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["hello", "hi", "helo"],
              states: { 0: "found", 1: "out", 2: "out" },
            },
            { kind: "answer", label: "return", value: "1", sub: "O(total length) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
