import type { Lesson } from "../../lib/types";

export const findCommonCharacters: Lesson = {
  question: 1002,
  statement:
    "Given an array of strings `words`, return an array of all characters that show up in **all** strings within `words`, including duplicates: a character that occurs twice in every word must appear twice in the answer. You may return the answer in any order.",
  example: {
    input: 'words = ["bella", "label", "roller"]',
    output: '["e", "l", "l"]',
    explanation:
      '"e" appears once in every word and "l" appears twice in every word. "b" and "a" appear in "bella" and "label" but not in "roller".',
  },
  tags: ["Array", "String", "Hash Table"],
  approaches: [
    {
      id: "count-each-candidate",
      name: "Count every candidate",
      tagline:
        "Take each distinct letter of the first word and count it in every word - keep the smallest count.",
      time: "O(k · N)",
      space: "O(1)",
      pseudocode: [
        "for ch in sorted(set(words[0])):",
        "    common = min(w.count(ch) for w in words)",
        "    result.extend(ch * common)",
        "return result",
      ],
      code: `def common_chars(words):
    result = []
    for ch in sorted(set(words[0])):
        common = min(w.count(ch) for w in words)
        result.extend(ch * common)
    return result`,
      steps: [
        {
          title: "Candidates come from the first word",
          body:
            "A letter that never appears in `words[0]` cannot be common to every word, so only the distinct letters of the first word need checking: `sorted(set(\"bella\"))` = `['a', 'b', 'e', 'l']`.\n\nEach candidate will be counted in every word; the smallest count decides how many copies to append.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: 'words[0] = "bella"',
              chars: true,
              values: ["b", "e", "l", "l", "a"],
              caption: "distinct letters, sorted: a, b, e, l",
            },
            { kind: "vars", items: [{ name: "candidates", value: "a, b, e, l" }] },
            { kind: "stack", label: "result", items: [] },
          ],
        },
        {
          title: "Count 'a' in every word",
          body:
            '"bella" has 1, "label" has 1, but "roller" has 0 - computed as `min(1, 1, 0) = 0`.\n\nA letter is common only if every word contains it, so a minimum of 0 discards \'a\'.',
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: 'words[0] = "bella"',
              chars: true,
              values: ["b", "e", "l", "l", "a"],
              states: { 4: "active" },
            },
            {
              kind: "hash",
              label: 'word.count("a")',
              entries: [
                { key: "bella", value: "1" },
                { key: "label", value: "1" },
                { key: "roller", value: "0", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "common", value: "min(1, 1, 0) = 0" }] },
            { kind: "stack", label: "result", items: [] },
          ],
        },
        {
          title: "Count 'b' in every word",
          body:
            '"bella" has 1, "label" has 1, "roller" has 0 → `min(1, 1, 0) = 0` again.\n\nThe "roller" row is the killer - there is no `b` in it.',
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: 'words[0] = "bella"',
              chars: true,
              values: ["b", "e", "l", "l", "a"],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: 'word.count("b")',
              entries: [
                { key: "bella", value: "1" },
                { key: "label", value: "1" },
                { key: "roller", value: "0", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "common", value: "min(1, 1, 0) = 0" }] },
            { kind: "stack", label: "result", items: [] },
          ],
        },
        {
          title: "Count 'e': present in all three",
          body:
            '"bella" has 1, "label" has 1, "roller" has 1 → `min(1, 1, 1) = 1`.\n\nAll three words agree, so \'e\' survives with count 1. We only append after this computation.',
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: 'words[0] = "bella"',
              chars: true,
              values: ["b", "e", "l", "l", "a"],
              states: { 1: "active" },
            },
            {
              kind: "hash",
              label: 'word.count("e")',
              entries: [
                { key: "bella", value: "1" },
                { key: "label", value: "1" },
                { key: "roller", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "common", value: "min(1, 1, 1) = 1" }] },
            { kind: "stack", label: "result", items: [] },
          ],
        },
        {
          title: "Append 'e' once",
          body:
            "`result.extend('e' * 1)` adds one cell to the result stack.\n\nThe decision used the count from the previous step: 1 copy.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "vars", items: [{ name: "ch * common", value: "'e' * 1" }] },
            { kind: "stack", label: "result", items: [{ value: "e", state: "found" }], topLabel: "top" },
          ],
        },
        {
          title: "Count 'l': 2 in every word",
          body:
            '"bella" has 2, "label" has 2, "roller" has 2 → `min(2, 2, 2) = 2`.\n\nDuplicates matter: count 2 means two copies will be appended, not just one.',
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: 'words[0] = "bella"',
              chars: true,
              values: ["b", "e", "l", "l", "a"],
              states: { 2: "active", 3: "active" },
            },
            {
              kind: "hash",
              label: 'word.count("l")',
              entries: [
                { key: "bella", value: "2" },
                { key: "label", value: "2" },
                { key: "roller", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "common", value: "min(2, 2, 2) = 2" }] },
            { kind: "stack", label: "result", items: [{ value: "e" }] },
          ],
        },
        {
          title: "Append 'l' twice",
          body:
            "`result.extend('l' * 2)` pushes two cells - the count is the number of copies, not a yes/no.\n\nThe stack now reads e, l, l.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "vars", items: [{ name: "ch * common", value: "'l' * 2" }] },
            {
              kind: "stack",
              label: "result",
              items: [{ value: "e" }, { value: "l", state: "found" }, { value: "l", state: "found" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Return result",
          body:
            "The loop is finished: `e` was common once and `l` twice; `a` and `b` died on the 0 counts.\n\nEach candidate is counted in each word, so the cost is `O(k · N)` for `k` distinct letters and `N` total characters.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["bella", "label", "roller"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: '["e", "l", "l"]', sub: "any order is accepted" },
          ],
        },
      ],
    },
    {
      id: "counter-intersection",
      name: "Counter intersection",
      tagline:
        "Start from the first word's letter counts and intersect them with each next word - counts can only shrink.",
      time: "O(N)",
      space: "O(1)",
      pseudocode: [
        "common = Counter(words[0])",
        "for word in words[1:]:",
        "    common = common & Counter(word)   # min count per letter",
        "return list(common.elements())",
      ],
      code: `def common_chars(words):
    common = Counter(words[0])
    for word in words[1:]:
        common &= Counter(word)
    return list(common.elements())`,
      steps: [
        {
          title: "Seed with the first word",
          body:
            '`Counter("bella")` counts letters: `{b: 1, e: 1, l: 2, a: 1}`.\n\nThis is the running intersection - every later word can only lower a count, never raise it.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "words", values: ["bella", "label", "roller"], states: { 0: "active" } },
            {
              kind: "hash",
              label: "common",
              entries: [
                { key: "b", value: "1" },
                { key: "e", value: "1" },
                { key: "l", value: "2" },
                { key: "a", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Count the next word: label",
          body:
            '`Counter("label")` = `{l: 2, a: 1, b: 1, e: 1}`.\n\nNow two count tables exist and they must be intersected.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["bella", "label", "roller"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "hash",
              label: 'Counter("label")',
              entries: [
                { key: "l", value: "2" },
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "e", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Intersect: keep the smaller count",
          body:
            "For each shared letter, `&` keeps the minimum: `b: min(1, 1) = 1`, `e: min(1, 1) = 1`, `l: min(2, 2) = 2`, `a: min(1, 1) = 1`.\n\nEvery minimum is at least 1, so nothing is dropped and `common` is unchanged.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              label: "pairwise min",
              items: [
                { name: "b", value: "min(1, 1) = 1" },
                { name: "e", value: "min(1, 1) = 1" },
                { name: "l", value: "min(2, 2) = 2" },
                { name: "a", value: "min(1, 1) = 1" },
              ],
            },
            {
              kind: "hash",
              label: "common (after &)",
              entries: [
                { key: "b", value: "1", state: "found" },
                { key: "e", value: "1", state: "found" },
                { key: "l", value: "2", state: "found" },
                { key: "a", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Count the last word: roller",
          body:
            '`Counter("roller")` = `{r: 2, o: 1, l: 2, e: 1}`.\n\nNotice what is missing: no `b` and no `a` - absent letters count as 0 in the intersection.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["bella", "label", "roller"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "hash",
              label: 'Counter("roller")',
              entries: [
                { key: "r", value: "2" },
                { key: "o", value: "1" },
                { key: "l", value: "2" },
                { key: "e", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Two minimums collapse to 0",
          body:
            "Compare the surviving letters: `b: min(1, 0) = 0`, `a: min(1, 0) = 0`, while `e: min(1, 1) = 1` and `l: min(2, 2) = 2`.\n\nThis step only computes the numbers - the next step applies them.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              label: "pairwise min",
              items: [
                { name: "b", value: "min(1, 0) = 0", state: "muted" },
                { name: "a", value: "min(1, 0) = 0", state: "muted" },
                { name: "e", value: "min(1, 1) = 1" },
                { name: "l", value: "min(2, 2) = 2" },
              ],
            },
            {
              kind: "hash",
              label: "common (before &)",
              entries: [
                { key: "b", value: "1" },
                { key: "e", value: "1" },
                { key: "l", value: "2" },
                { key: "a", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Zero-count letters are removed",
          body:
            "`&` deletes entries whose minimum is 0: `b` and `a` vanish. What remains is `common = {e: 1, l: 2}`.\n\nA zero means \"some word lacks this letter\", and that can never recover.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "common (after &)",
              entries: [
                { key: "e", value: "1", state: "found" },
                { key: "l", value: "2", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "b, a", value: "dropped (0)", state: "muted" }] },
          ],
        },
        {
          title: "elements() expands the counts",
          body:
            "`elements()` yields each letter as many times as its count: `e` once, `l` twice → `['e', 'l', 'l']`.\n\nThis is exactly the duplicate-aware answer the problem wants.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "stack",
              label: "list(common.elements())",
              items: [
                { value: "e", state: "found" },
                { value: "l", state: "found" },
                { value: "l", state: "found" },
              ],
              topLabel: "top",
            },
            {
              kind: "answer",
              label: "return",
              value: '["e", "l", "l"]',
              sub: "order may differ - any order is accepted",
            },
          ],
        },
      ],
    },
    {
      id: "min-counter",
      name: "Min counter (26 slots)",
      tagline: "One fixed array of 26 minimums: count each word, then fold it in with a per-letter min.",
      time: "O(N)",
      space: "O(1)",
      pseudocode: [
        "min_count = [inf] * 26",
        "for word in words:",
        "    count the letters of word",
        "    min_count[i] = min(min_count[i], count[i]) for each i",
        "for each letter i:",
        "    append chr(97 + i), min_count[i] times",
        "return result",
      ],
      code: `def common_chars(words):
    min_count = [float('inf')] * 26
    for word in words:
        count = [0] * 26
        for ch in word:
            count[ord(ch) - ord('a')] += 1
        for i in range(26):
            min_count[i] = min(min_count[i], count[i])
    result = []
    for i in range(26):
        result.extend(chr(ord('a') + i) * min_count[i])
    return result`,
      steps: [
        {
          title: "26 slots, all at infinity",
          body:
            "One slot per lowercase letter tracks the smallest count seen so far. Starting at `inf` means the first word's counts are always taken as-is.\n\nOnly letters that occur in the example words are drawn once they matter - every other slot ends up at 0 and contributes nothing.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [{ kind: "hash", label: "min_count[26]", entries: [], emptyHint: "all 26 slots = ∞" }],
        },
        {
          title: "Count bella into the slots",
          body:
            'The inner loop increments `count[ord(ch) - ord(\'a\')]` for every character: "bella" gives `{b: 1, e: 1, l: 2, a: 1}`.\n\nNothing is merged yet - this is just the per-word tally.',
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "words", values: ["bella", "label", "roller"], states: { 0: "active" } },
            {
              kind: "hash",
              label: 'count of "bella"',
              entries: [
                { key: "b", value: "1" },
                { key: "e", value: "1" },
                { key: "l", value: "2" },
                { key: "a", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Merge: min(∞, count) = count",
          body:
            "Each slot is updated with `min(min_count[i], count[i])`. Since every slot is still `∞`, each becomes the first word's count: `a: min(∞, 1) = 1`, `b: 1`, `e: 1`, `l: min(∞, 2) = 2`.\n\n`min_count` now holds the intersection of one word.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              label: "merge",
              items: [
                { name: "a", value: "min(∞, 1) = 1" },
                { name: "b", value: "min(∞, 1) = 1" },
                { name: "e", value: "min(∞, 1) = 1" },
                { name: "l", value: "min(∞, 2) = 2" },
              ],
            },
            {
              kind: "hash",
              label: "min_count",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "e", value: "1" },
                { key: "l", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Count label",
          body:
            '"label" tallies to `{l: 2, a: 1, b: 1, e: 1}` - the same multiset as "bella", just in a different order.',
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["bella", "label", "roller"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "hash",
              label: 'count of "label"',
              entries: [
                { key: "l", value: "2" },
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "e", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Merge label: nothing shrinks",
          body:
            "`a: min(1, 1) = 1`, `b: min(1, 1) = 1`, `e: min(1, 1) = 1`, `l: min(2, 2) = 2`.\n\nEvery minimum equals the old value, so `min_count` is unchanged.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              label: "merge",
              items: [
                { name: "a", value: "min(1, 1) = 1" },
                { name: "b", value: "min(1, 1) = 1" },
                { name: "e", value: "min(1, 1) = 1" },
                { name: "l", value: "min(2, 2) = 2" },
              ],
            },
            {
              kind: "hash",
              label: "min_count",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
                { key: "e", value: "1" },
                { key: "l", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Count roller",
          body:
            '"roller" gives `{r: 2, o: 1, l: 2, e: 1}`.\n\nThere is no `a` and no `b` in it - those slots will be compared against 0.',
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "words",
              values: ["bella", "label", "roller"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            {
              kind: "hash",
              label: 'count of "roller"',
              entries: [
                { key: "r", value: "2" },
                { key: "o", value: "1" },
                { key: "l", value: "2" },
                { key: "e", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Merge roller: a and b hit 0",
          body:
            "`a: min(1, 0) = 0`, `b: min(1, 0) = 0`, `o: min(0, 1) = 0`, `r: min(0, 2) = 0`, but `e: min(1, 1) = 1` and `l: min(2, 2) = 2`.\n\nOnly `e` and `l` keep a positive count.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              label: "merge",
              items: [
                { name: "a", value: "min(1, 0) = 0", state: "muted" },
                { name: "b", value: "min(1, 0) = 0", state: "muted" },
                { name: "e", value: "min(1, 1) = 1" },
                { name: "l", value: "min(2, 2) = 2" },
              ],
            },
            {
              kind: "hash",
              label: "min_count",
              entries: [
                { key: "e", value: "1", state: "found" },
                { key: "l", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Emit each letter its count times",
          body:
            "Walk the 26 slots in order and extend the result with `chr(97 + i) * min_count[i]`: `e` once, `l` twice, everything with 0 adds nothing.\n\nSlot order makes the output alphabetical, which is fine - any order is accepted.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "stack",
              label: "result",
              items: [
                { value: "e", state: "found" },
                { value: "l", state: "found" },
                { value: "l", state: "found" },
              ],
              topLabel: "top",
            },
          ],
        },
        {
          title: "Return result",
          body:
            "Every word is counted once and merged over 26 fixed slots: `O(N)` time for `N` total characters, `O(1)` extra space.\n\nThe answer is `['e', 'l', 'l']`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: '["e", "l", "l"]', sub: "O(N) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
