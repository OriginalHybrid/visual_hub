import type { Lesson } from "../../lib/types";

export const boldWordsInString: Lesson = {
  question: 758,
  statement:
    "Given an array of keywords `words` and a string `s`, bold every occurrence of every keyword inside `s`. Wrap bold characters in `<b>...</b>`, and merge overlapping or touching occurrences into a single bold span. Return the resulting string.",
  example: {
    input: 'words = ["ab","bc"], s = "aabcd"',
    output: '"a<b>abc</b>d"',
    explanation:
      '"ab" covers indices 1-2 and "bc" covers 2-3 - they overlap at 2, so one tag pair wraps "abc".',
  },
  tags: ["Array", "Hash Table", "String", "Trie"],
  approaches: [
    {
      id: "every-substring",
      name: "Check every substring",
      tagline:
        "Mark a character bold whenever any substring starting there equals a keyword - then rebuild the string.",
      time: "O(n³)",
      space: "O(n)",
      pseudocode: [
        "word_set = set(words)",
        "marked = [False] * len(s)",
        "for i in range(len(s)):",
        "    for j in range(i + 1, len(s) + 1):",
        "        if s[i:j] in word_set:",
        "            marked[i:j] = [True] * (j - i)",
        "walk s, wrap each marked run in <b></b>",
      ],
      code: `def bold_words(words, s):
    word_set = set(words)
    marked = [False] * len(s)
    for i in range(len(s)):
        for j in range(i + 1, len(s) + 1):
            if s[i:j] in word_set:
                marked[i:j] = [True] * (j - i)
    result = []
    for i, ch in enumerate(s):
        if marked[i] and (i == 0 or not marked[i - 1]):
            result.append("<b>")
        result.append(ch)
        if marked[i] and (i == len(s) - 1 or not marked[i + 1]):
            result.append("</b>")
    return "".join(result)`,
      steps: [
        {
          title: "Two phases: mark, then wrap",
          body:
            "A character is bold if it belongs to **any** occurrence of **any** keyword - so first compute one boolean per character, then rebuild the string inserting tags around runs.\n\n`word_set` turns each substring test into a single set lookup; `marked` starts all False.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "d"],
            },
            {
              kind: "hash",
              label: "word_set",
              entries: [
                { key: '"ab"', value: "keyword" },
                { key: '"bc"', value: "keyword" },
              ],
            },
            {
              kind: "array",
              label: "marked",
              values: [0, 0, 0, 0, 0],
              caption: "0 = plain, 1 = bold",
            },
          ],
        },
        {
          title: "i = 0: five slices, no hits",
          body:
            "For start `i = 0` the inner loop tries `j = 1..5`: the slices `a`, `aa`, `aab`, `aabc`, `aabcd`. None of them is in the set - five lookups, five misses, nothing marked.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s[0:j] for j = 1..5",
              values: ["a", "aa", "aab", "aabc", "aabcd"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
              caption: "every slice from index 0 - none is a keyword",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "hits", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 'ab' hits → mark 1..2",
          body:
            "At `i = 1` the slices are `a`, `ab`, `abc`, `abcd`. The second one is a keyword. Compute the slice end: `1 + 2 = 3`, so `marked[1:3]` becomes True - indices 1 and 2.\n\nThe hit is highlighted in the set.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "d"],
              states: { 1: "active", 2: "active" },
              window: { from: 1, to: 2 },
            },
            {
              kind: "hash",
              label: "word_set",
              entries: [
                { key: '"ab"', value: "hit", state: "found" },
                { key: '"bc"', value: "keyword" },
              ],
            },
            {
              kind: "array",
              label: "marked",
              values: [0, 1, 1, 0, 0],
              states: { 1: "found", 2: "found" },
            },
            { kind: "calc", label: "slice end = i + len", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "i = 2: 'bc' hits → mark 2..3",
          body:
            "At `i = 2`: `b` misses but `bc` hits. `2 + 2 = 4` → mark indices 2 and 3.\n\nIndex 2 is already True from `ab`; setting it again changes nothing, so overlapping words merge for free.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "d"],
              states: { 2: "active", 3: "active" },
              window: { from: 2, to: 3 },
            },
            {
              kind: "hash",
              label: "word_set",
              entries: [
                { key: '"ab"', value: "done", state: "muted" },
                { key: '"bc"', value: "hit", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "marked",
              values: [0, 1, 1, 1, 0],
              states: { 2: "found", 3: "found" },
            },
            { kind: "calc", label: "slice end = i + len", left: "2", op: "+", right: "2", result: "4" },
          ],
        },
        {
          title: "i = 3, 4: nothing more",
          body:
            "The remaining slices are `c`, `cd`, `d` - no keyword. Final flags: `[F, T, T, T, F]`, one bold run from index 1 to index 3.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "d"],
              states: { 0: "muted", 1: "found", 2: "found", 3: "found", 4: "muted" },
            },
            {
              kind: "array",
              label: "marked",
              values: [0, 1, 1, 1, 0],
              states: { 1: "found", 2: "found", 3: "found" },
              caption: "one run: 1..3",
            },
          ],
        },
        {
          title: "Rebuild: open at 1, close after 3",
          body:
            "Walk the flags left to right. Open `<b>` before a marked character whose left neighbour is unmarked (`i = 1`), and close `</b>` after a marked character whose right neighbour is unmarked (`i = 3`).\n\nConcatenating the pieces gives the result.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "marked",
              values: [0, 1, 1, 1, 0],
              states: { 1: "active", 3: "active" },
              caption: "index 1 opens a run, index 3 closes it",
            },
            {
              kind: "vars",
              items: [
                { name: "open before", value: "1" },
                { name: "close after", value: "3" },
              ],
            },
            {
              kind: "array",
              label: "pieces",
              values: ["a", "<b>", "abc", "</b>", "d"],
              states: { 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Return the rebuilt string",
          body:
            "Cost: O(n²) slices, each O(n) to build and hash - O(n³) worst case. Marking by keyword occurrences needs far fewer lookups.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '"a<b>abc</b>d"',
              sub: "brute force, but correct",
            },
          ],
        },
      ],
    },
    {
      id: "find-and-mark-intervals",
      name: "Find + mark intervals",
      tagline:
        "For each keyword use s.find to jump between its occurrences and mark their index ranges - no substring enumeration.",
      time: "O(n · d · l)",
      space: "O(n)",
      pseudocode: [
        "marked = [False] * len(s)",
        "for word in words:",
        "    pos = s.find(word)",
        "    while pos != -1:",
        "        marked[pos:pos + len(word)] = [True] * len(word)",
        "        pos = s.find(word, pos + 1)",
        "walk s, wrap each marked run in <b></b>",
      ],
      code: `def bold_words(words, s):
    marked = [False] * len(s)
    for word in words:
        pos = s.find(word)
        while pos != -1:
            marked[pos:pos + len(word)] = [True] * len(word)
            pos = s.find(word, pos + 1)
    result = []
    for i, ch in enumerate(s):
        if marked[i] and (i == 0 or not marked[i - 1]):
            result.append("<b>")
        result.append(ch)
        if marked[i] and (i == len(s) - 1 or not marked[i + 1]):
            result.append("</b>")
    return "".join(result)`,
      steps: [
        {
          title: "For each word, find its occurrences",
          body:
            "Swap the loops: instead of testing every substring, take each keyword and jump between its occurrences with `s.find`. `find` returns the next index where the word matches, or -1.\n\n`marked` starts all False.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "d"],
            },
            {
              kind: "hash",
              label: "words",
              entries: [
                { key: '"ab"', value: "keyword" },
                { key: '"bc"', value: "keyword" },
              ],
            },
            { kind: "array", label: "marked", values: [0, 0, 0, 0, 0] },
          ],
        },
        {
          title: "word 'ab': found at 1 → mark 1..2",
          body:
            "`s.find('ab')` scans from the left and stops at index 1 - the first place `ab` matches. Mark `[1, 1 + 2)`, i.e. indices 1 and 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "d"],
              states: { 1: "active", 2: "active" },
              window: { from: 1, to: 2 },
              pointers: [{ name: "pos", index: 1 }],
            },
            {
              kind: "hash",
              label: "words",
              entries: [
                { key: '"ab"', value: "searching", state: "active" },
                { key: '"bc"', value: "keyword" },
              ],
            },
            { kind: "array", label: "marked", values: [0, 1, 1, 0, 0], states: { 1: "found", 2: "found" } },
            { kind: "calc", label: "mark end", left: "1", op: "+", right: "2", result: "3" },
          ],
        },
        {
          title: "Next search from 2 → −1",
          body:
            "The while loop asks for the next occurrence starting at `pos + 1 = 2`: `s.find('ab', 2)` has no further match and returns -1, so this word is done.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "d"],
              states: { 1: "visited", 2: "visited" },
              pointers: [{ name: "from", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "next pos", value: "−1", state: "muted" },
                { name: "marked", value: "[0, 1, 1, 0, 0]" },
              ],
            },
          ],
        },
        {
          title: "word 'bc': found at 2 → mark 2..3",
          body:
            "Move to the next word: `s.find('bc') = 2`. Mark `[2, 2 + 2)` - indices 2 and 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "d"],
              states: { 2: "active", 3: "active" },
              window: { from: 2, to: 3 },
              pointers: [{ name: "pos", index: 2 }],
            },
            {
              kind: "hash",
              label: "words",
              entries: [
                { key: '"ab"', value: "done", state: "muted" },
                { key: '"bc"', value: "searching", state: "active" },
              ],
            },
            { kind: "array", label: "marked", values: [0, 1, 1, 1, 0], states: { 2: "found", 3: "found" } },
            { kind: "calc", label: "mark end", left: "2", op: "+", right: "2", result: "4" },
          ],
        },
        {
          title: "No more 'bc' → marking done",
          body:
            "`s.find('bc', 3)` returns -1. Every occurrence of every word has been marked exactly once - the final flags are `[F, T, T, T, F]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "marked",
              values: [0, 1, 1, 1, 0],
              states: { 1: "found", 2: "found", 3: "found" },
              caption: "no words left to search",
            },
            {
              kind: "hash",
              label: "words",
              entries: [
                { key: '"ab"', value: "done", state: "muted" },
                { key: '"bc"', value: "done", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Rebuild the string",
          body:
            "Now walk the flags: open `<b>` at index 1 (marked, left neighbour unmarked) and close `</b>` after index 3 (marked, right neighbour unmarked).\n\nExactly the same rebuild as before - only the marking got cheaper.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "marked",
              values: [0, 1, 1, 1, 0],
              states: { 1: "active", 3: "active" },
            },
            {
              kind: "array",
              label: "pieces",
              values: ["a", "<b>", "abc", "</b>", "d"],
              states: { 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Return the rebuilt string",
          body:
            "Same output with much less work: each `find` scans forward, and each occurrence is marked once. With d words of average length l the cost is O(n · d · l) instead of O(n³).",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '"a<b>abc</b>d"',
              sub: "mark ranges, then wrap runs",
            },
          ],
        },
      ],
    },
    {
      id: "trie-walk",
      name: "Trie + forward walk",
      tagline:
        "Share all keyword prefixes in one trie, then from every index walk forward once and remember the furthest word end.",
      time: "O(n · l)",
      space: "O(t)",
      pseudocode: [
        "trie = {}                       # node = children map",
        "for word in words:",
        "    walk word from the root, creating nodes",
        "    mark the final node with '#'",
        "marked = [False] * len(s)",
        "for i in range(len(s)):",
        "    node, end = trie, -1",
        "    for j from i to len(s) - 1:",
        "        if s[j] not in node: break",
        "        node = node[s[j]]",
        "        if '#' in node: end = j",
        "    mark i .. end",
        "wrap every maximal run of marked characters in <b></b>",
      ],
      code: `def bold_words(words, s):
    trie = {}
    for word in words:
        node = trie
        for ch in word:
            node = node.setdefault(ch, {})
        node["#"] = True
    marked = [False] * len(s)
    for i in range(len(s)):
        node, end = trie, -1
        for j in range(i, len(s)):
            if s[j] not in node:
                break
            node = node[s[j]]
            if "#" in node:
                end = j
        marked[i:end + 1] = [True] * (end - i + 1)
    result = []
    for i, ch in enumerate(s):
        if marked[i] and (i == 0 or not marked[i - 1]):
            result.append("<b>")
        result.append(ch)
        if marked[i] and (i == len(s) - 1 or not marked[i + 1]):
            result.append("</b>")
    return "".join(result)`,
      steps: [
        {
          title: "Share prefixes in a trie",
          body:
            "Instead of searching each word separately, insert them into a trie: one node per prefix, and `#` marks the end of a word. After inserting `ab` and `bc` the root has children `a` and `b`, node `a` has child `b`, node `b` has child `c`.\n\nWalking forward from any index is now one character test per step - and every time we pass a `#`, a word ends here.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "trie (node → children)",
              entries: [
                { key: "root", value: "{ a, b }" },
                { key: "a", value: "{ b }" },
                { key: "ab", value: "{ # }", state: "new" },
                { key: "b", value: "{ c }" },
                { key: "bc", value: "{ # }", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "words",
              values: ["ab", "bc"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "i = 0: 'a' then dead end",
          body:
            "Walk from `i = 0`: `j = 0`, character `a` is a child of the root → node `a`. At `j = 1` the character is another `a`, but node `a` only has child `b` → break.\n\nNo `#` was ever seen, so `end` stays -1 and nothing is marked.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "d"],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "trie",
              entries: [
                { key: "root", value: "{ a, b }", state: "found" },
                { key: "a", value: "{ b }", state: "active" },
                { key: "ab", value: "{ # }" },
                { key: "b", value: "{ c }" },
                { key: "bc", value: "{ # }" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "end", value: "−1", state: "muted" },
                { name: "marked", value: "[0, 0, 0, 0, 0]" },
              ],
            },
          ],
        },
        {
          title: "i = 1: walk 'a' → 'b', end = 2",
          body:
            "`j = 1`: `a` → node a. `j = 2`: `b` → node ab, which contains `#`, so `end = 2`. `j = 3`: `c` is not a child of ab → break.\n\nMark 1..2.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "d"],
              states: { 1: "visited", 2: "found", 3: "compare" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 3, tone: "mint" }],
              window: { from: 1, to: 2 },
            },
            {
              kind: "hash",
              label: "trie",
              entries: [
                { key: "root", value: "{ a, b }", state: "found" },
                { key: "a", value: "{ b }", state: "found" },
                { key: "ab", value: "{ # }", state: "found" },
                { key: "b", value: "{ c }" },
                { key: "bc", value: "{ # }" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "end", value: "2", state: "new" },
                { name: "marked", value: "[0, 1, 1, 0, 0]" },
              ],
            },
          ],
        },
        {
          title: "i = 2: walk 'b' → 'c', end = 3",
          body:
            "`j = 2`: `b` → node b. `j = 3`: `c` → node bc with `#` → `end = 3`. `j = 4`: `d` is not a child of bc → break.\n\nMark 2..3.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "d"],
              states: { 2: "visited", 3: "found", 4: "compare" },
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 4, tone: "mint" }],
              window: { from: 2, to: 3 },
            },
            {
              kind: "hash",
              label: "trie",
              entries: [
                { key: "root", value: "{ a, b }", state: "found" },
                { key: "a", value: "{ b }" },
                { key: "ab", value: "{ # }" },
                { key: "b", value: "{ c }", state: "found" },
                { key: "bc", value: "{ # }", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "end", value: "3", state: "new" },
                { name: "marked", value: "[0, 1, 1, 1, 0]" },
              ],
            },
          ],
        },
        {
          title: "i = 3, 4: no path at the root",
          body:
            "From 3, `c` is not a root child → break. From 4, `d` is not either. `end = -1` both times, so nothing changes.\n\nEach start scans at most the length of the longest word, so the whole scan is O(n · l) - no substring is ever built.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "b", "c", "d"],
              states: { 1: "found", 2: "found", 3: "found", 4: "compare" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "hash",
              label: "trie",
              entries: [
                { key: "root", value: "{ a, b }", state: "active" },
                { key: "a", value: "{ b }", state: "muted" },
                { key: "ab", value: "{ # }", state: "muted" },
                { key: "b", value: "{ c }", state: "muted" },
                { key: "bc", value: "{ # }", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "marked",
              values: [0, 1, 1, 1, 0],
              states: { 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Rebuild the string",
          body:
            "Same flags, same rebuild: open `<b>` at index 1, close `</b>` after index 3.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "marked",
              values: [0, 1, 1, 1, 0],
              states: { 1: "active", 3: "active" },
            },
            {
              kind: "array",
              label: "pieces",
              values: ["a", "<b>", "abc", "</b>", "d"],
              states: { 1: "found", 2: "found", 3: "found" },
            },
          ],
        },
        {
          title: "Return the rebuilt string",
          body:
            "The trie makes the cost O(n · l) time (l = longest keyword) with O(t) space for the t trie nodes - the same bound as the reference solution.",
          pseudoLine: 13,
          codeLine: 25,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '"a<b>abc</b>d"',
              sub: "O(n · l) time · O(t) space",
            },
          ],
        },
      ],
    },
  ],
};
