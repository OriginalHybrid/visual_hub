import type { Lesson } from "../../lib/types";

export const addBoldTagInString: Lesson = {
  question: 616,
  statement:
    "Given a string `s` and a list of `words`, wrap every substring of `s` that equals one of the words in `<b>...</b>`. Matches that overlap or touch are combined into one bold run, and everything else stays plain.",
  example: {
    input: 's = "abcxyz123", words = ["abc", "123"]',
    output: '"<b>abc</b>xyz<b>123</b>"',
    explanation: "abc (indexes 0-2) and 123 (indexes 6-8) are bolded; xyz stays plain.",
  },
  tags: ["Array", "Hash Table", "String", "Trie"],
  approaches: [
    {
      id: "mark-matches",
      name: "Mark every match",
      tagline: "Flag each index covered by any word, then wrap each run of flagged indexes.",
      time: "O(n · d · l)",
      space: "O(n)",
      pseudocode: [
        "mark = [False] * len(s)",
        "for word in words:",
        "    start = s.find(word)",
        "    while start != -1:",
        "        mark[start : start + len(word)] = [True] * len(word)",
        "        start = s.find(word, start + 1)",
        "result = []",
        "for i in range(len(s)):",
        "    if mark[i] and (i == 0 or not mark[i-1]):",
        "        result.append('<b>')",
        "    result.append(s[i])",
        "    if mark[i] and (i == len(s)-1 or not mark[i+1]):",
        "        result.append('</b>')",
        "return ''.join(result)",
      ],
      code: `def add_bold_tag(s, words):
    mark = [False] * len(s)
    for word in words:
        start = s.find(word)
        while start != -1:
            for j in range(start, start + len(word)):
                mark[j] = True
            start = s.find(word, start + 1)
    result = []
    for i in range(len(s)):
        if mark[i] and (i == 0 or not mark[i - 1]):
            result.append("<b>")
        result.append(s[i])
        if mark[i] and (i == len(s) - 1 or not mark[i + 1]):
            result.append("</b>")
    return "".join(result)`,
      steps: [
        {
          title: "Nothing marked yet",
          body:
            "The plan is two phases: first decide **which indexes** of `s` belong to some word, then wrap each run of marked indexes in one `<b>...</b>` pair.\n\n`mark` starts all False - no index is bold yet.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "x", "y", "z", "1", "2", "3"],
            },
            {
              kind: "array",
              label: "mark",
              values: [0, 0, 0, 0, 0, 0, 0, 0, 0],
              indexLabels: ["a", "b", "c", "x", "y", "z", "1", "2", "3"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted", 8: "muted" },
              caption: "1 = this index belongs to a match",
            },
            {
              kind: "vars",
              items: [
                { name: "words", value: "abc, 123" },
                { name: "marked", value: "none" },
              ],
            },
          ],
        },
        {
          title: "abc found at index 0",
          body:
            "Take the first word, `abc`. `s.find('abc')` returns 0 - the earliest occurrence starts at index 0.\n\nThose three characters are about to be marked.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "x", "y", "z", "1", "2", "3"],
              states: { 0: "active", 1: "active", 2: "active" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "word", value: "abc" },
                { name: "start", value: "0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Mark indexes 0-2",
          body:
            "The slice `mark[0:3]` becomes True. Every index touched by `abc` is now flagged, no matter how many words cover it later.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "x", "y", "z", "1", "2", "3"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "array",
              label: "mark",
              values: [1, 1, 1, 0, 0, 0, 0, 0, 0],
              indexLabels: ["a", "b", "c", "x", "y", "z", "1", "2", "3"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
          ],
        },
        {
          title: "Search again from index 1",
          body:
            "`s.find('abc', 1)` looks for another abc starting later. There is none, so it returns `-1` and the while loop ends - `abc` is fully processed.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "x", "y", "z", "1", "2", "3"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "-1", state: "muted" },
                { name: "loop", value: "done" },
              ],
            },
          ],
        },
        {
          title: "123 found at index 6",
          body:
            "The next word is `123`. Its first occurrence starts at index 6, so the same marking loop runs again - this time on the last three characters.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "x", "y", "z", "1", "2", "3"],
              states: { 0: "found", 1: "found", 2: "found", 6: "active", 7: "active", 8: "active" },
              window: { from: 6, to: 8 },
            },
            {
              kind: "vars",
              items: [
                { name: "word", value: "123" },
                { name: "start", value: "6", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Mark indexes 6-8",
          body:
            "Now `mark` has two separate runs: 0-2 and 6-8. Overlapping words would simply set an already-True cell to True again - that is why marking handles overlaps for free.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "x", "y", "z", "1", "2", "3"],
              states: { 0: "found", 1: "found", 2: "found", 6: "found", 7: "found", 8: "found" },
            },
            {
              kind: "array",
              label: "mark",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1],
              indexLabels: ["a", "b", "c", "x", "y", "z", "1", "2", "3"],
              states: { 0: "found", 1: "found", 2: "found", 6: "found", 7: "found", 8: "found" },
            },
          ],
        },
        {
          title: "i = 0: open a tag",
          body:
            "Phase two scans left to right. At `i = 0`, `mark[0]` is True and there is no left neighbour - a run starts here - so `<b>` is appended before the character.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "mark",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1],
              indexLabels: ["a", "b", "c", "x", "y", "z", "1", "2", "3"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "result", values: ["<b>"] },
          ],
        },
        {
          title: "i = 2: the run ends",
          body:
            "`mark[2]` is True but `mark[3]` is not, so `</b>` is appended right after `c`. Indexes x, y, z are unmarked and get copied as plain characters.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "mark",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1],
              indexLabels: ["a", "b", "c", "x", "y", "z", "1", "2", "3"],
              states: { 2: "active", 3: "muted" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "array", label: "result", values: ["<b>", "a", "b", "c", "</b>"] },
          ],
        },
        {
          title: "i = 6: open again",
          body:
            "At index 6 the situation flips: `mark[6]` is True and `mark[5]` is False, so this is the start of a second run and another `<b>` goes in.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "mark",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1],
              indexLabels: ["a", "b", "c", "x", "y", "z", "1", "2", "3"],
              states: { 6: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "array", label: "result", values: ["<b>", "a", "b", "c", "</b>", "x", "y", "z", "<b>"] },
          ],
        },
        {
          title: "i = 8: close at the end",
          body:
            "Index 8 is the last character, so the run must close: `</b>`. Every marked run now has exactly one pair of tags around it.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "mark",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1],
              indexLabels: ["a", "b", "c", "x", "y", "z", "1", "2", "3"],
              states: { 8: "active" },
              pointers: [{ name: "i", index: 8 }],
            },
            { kind: "array", label: "result", values: ["<b>", "a", "b", "c", "</b>", "x", "y", "z", "<b>", "1", "2", "3", "</b>"] },
          ],
        },
        {
          title: "Join the pieces",
          body:
            "Concatenating `result` gives the final string. Each word occurrence costs a `find` plus a marking pass, and the wrap scan is linear.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            { kind: "answer", label: "return", value: "<b>abc</b>xyz<b>123</b>", sub: "two bold runs, one pair of tags each" },
          ],
        },
      ],
    },
    {
      id: "merge-intervals",
      name: "Merge intervals",
      tagline: "Collect each match as an interval, sort them, and merge anything that overlaps or touches.",
      time: "O(n · d · l + k log k)",
      space: "O(k)",
      pseudocode: [
        "intervals = []",
        "for word in words:",
        "    for start in range(len(s) - len(word) + 1):",
        "        if s.startswith(word, start):",
        "            intervals.append((start, start + len(word)))",
        "intervals.sort()",
        "merged = []",
        "for start, end in intervals:",
        "    if merged and start <= merged[-1][1]:",
        "        merged[-1][1] = max(merged[-1][1], end)",
        "    else:",
        "        merged.append([start, end])",
        "result, last = [], 0",
        "for start, end in merged:",
        "    result.append(s[last:start] + '<b>' + s[start:end] + '</b>')",
        "    last = end",
        "return ''.join(result) + s[last:]",
      ],
      code: `def add_bold_tag(s, words):
    intervals = []
    for word in words:
        for start in range(len(s) - len(word) + 1):
            if s.startswith(word, start):
                intervals.append((start, start + len(word)))
    intervals.sort()
    merged = []
    for start, end in intervals:
        if merged and start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])
    result, last = [], 0
    for start, end in merged:
        result.append(s[last:start] + "<b>" + s[start:end] + "</b>")
        last = end
    return "".join(result) + s[last:]`,
      steps: [
        {
          title: "aa matches at index 0",
          body:
            "This approach records every match as a half-open interval `[start, end)` and merges them afterwards. We trace LeetCode's second example, `s = 'aaabbb'` with `words = ['aa', 'b']`, because its matches overlap - exactly what merging is for.\n\nAt start 0, `s.startswith('aa', 0)` is true, so we record `(0, 2)`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b", "b"],
              states: { 0: "compare", 1: "compare" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "word", value: "aa" },
                { name: "intervals", value: "(0, 2)" },
              ],
            },
          ],
        },
        {
          title: "aa matches again at index 1",
          body:
            "Shift the start by one: `aa` also begins at index 1. Now we have `(0, 2)` and `(1, 3)` - index 1 is covered twice.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b", "b"],
              states: { 1: "compare", 2: "compare" },
              window: { from: 1, to: 2 },
            },
            {
              kind: "vars",
              items: [
                { name: "word", value: "aa" },
                { name: "intervals", value: "(0, 2)  (1, 3)" },
              ],
            },
          ],
        },
        {
          title: "b matches at 3, 4 and 5",
          body:
            "The single letter `b` occurs three times, adding `(3, 4)`, `(4, 5)` and `(5, 6)`. Five intervals are collected - many of them overlapping.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b", "b"],
              states: { 3: "found", 4: "found", 5: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "word", value: "b" },
                { name: "intervals", value: "(0,2) (1,3) (3,4) (4,5) (5,6)" },
              ],
            },
          ],
        },
        {
          title: "Sort by start",
          body:
            "After `intervals.sort()` the list is ordered by start: `(0,2), (1,3), (3,4), (4,5), (5,6)`. Now any overlap is between neighbours, so one linear pass can merge them all.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "sorted", value: "(0,2) (1,3) (3,4) (4,5) (5,6)" },
                { name: "merged", value: "[]", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "1 ≤ 2: overlap → merge",
          body:
            "Compare the next start (1) with the current end (2). Since `1 ≤ 2`, the two intervals share index 1, so extend the current one to `max(2, 3) = 3`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "≤",
              right: "2",
              result: "true",
              verdict: "match",
              verdictText: "overlap → merge",
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b", "b"],
              states: { 0: "active", 1: "active", 2: "active" },
              window: { from: 0, to: 2 },
            },
            { kind: "vars", items: [{ name: "merged", value: "(0, 3)" }] },
          ],
        },
        {
          title: "3 ≤ 3: touching → merge too",
          body:
            "The next interval starts exactly where the current one ends. Bold runs that merely touch would render as `</b><b>`, and the problem says consecutive matches combine - so `start <= end` (not `<`) is the right test.\n\n`max(3, 4) = 4`.",
          pseudoLine: 10,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why ≤ and not <",
            text: "Overlap means start < end, but touching runs (start == end) must also merge into one tag pair.",
          },
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "≤",
              right: "3",
              result: "true",
              verdict: "match",
              verdictText: "touching → merge",
            },
            { kind: "vars", items: [{ name: "merged", value: "(0, 4)" }] },
          ],
        },
        {
          title: "4 and 5 stretch it to (0, 6)",
          body:
            "Two more merges: `4 ≤ 4` extends to 5, then `5 ≤ 5` extends to 6. Everything collapsed into a single interval `(0, 6)` covering the whole string.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: "≤",
              right: "4",
              result: "true",
              verdict: "match",
              verdictText: "merge twice → end = 6",
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "vars", items: [{ name: "merged", value: "(0, 6)", state: "found" }] },
          ],
        },
        {
          title: "Wrap the merged interval",
          body:
            "Finally walk the merged intervals and copy `s[last:start]` unchanged, then `<b>` + `s[start:end]` + `</b>`. Here `s[0:6] = aaabbb` and `last` was 0, so the plain prefix is empty.",
          pseudoLine: 15,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "vars", items: [{ name: "result", value: "<b>aaabbb</b>" }] },
          ],
        },
        {
          title: "Append the tail",
          body:
            "`last` is now 6, the end of the string, so `s[6:]` is empty. Return the joined result.\n\nSorting dominates once the matches are collected, and overlaps need no special casing afterwards.",
          pseudoLine: 17,
          codeLine: 18,
          visual: [
            { kind: "answer", label: "return", value: "<b>aaabbb</b>", sub: "one merged interval covers 0..6" },
          ],
        },
      ],
    },
    {
      id: "trie",
      name: "Trie + bold runs",
      tagline: "Store the words in a trie, walk it from every index, and mark the furthest word end in one pass.",
      time: "O(W + n · l)",
      space: "O(W)",
      pseudocode: [
        "trie = {}",
        "for word in words:",
        "    node = trie",
        "    for ch in word:",
        "        node = node.setdefault(ch, {})",
        "    node['#'] = True",
        "bold = [False] * len(s)",
        "for i in range(len(s)):",
        "    node, end = trie, -1",
        "    for j in range(i, len(s)):",
        "        if s[j] not in node:",
        "            break",
        "        node = node[s[j]]",
        "        if '#' in node:",
        "            end = j",
        "    bold[i:end + 1] = [True] * (end - i + 1)",
        "result = []",
        "for i, ch in enumerate(s):",
        "    if bold[i] and (i == 0 or not bold[i-1]):",
        "        result.append('<b>')",
        "    result.append(ch)",
        "    if bold[i] and (i == len(s)-1 or not bold[i+1]):",
        "        result.append('</b>')",
        "return ''.join(result)",
      ],
      code: `def add_bold_tag(s, words):
    trie = {}
    for word in words:
        node = trie
        for ch in word:
            node = node.setdefault(ch, {})
        node["#"] = True
    bold = [False] * len(s)
    for i in range(len(s)):
        node, end = trie, -1
        for j in range(i, len(s)):
            if s[j] not in node:
                break
            node = node[s[j]]
            if "#" in node:
                end = j
        bold[i:end + 1] = [True] * (end - i + 1)
    result = []
    for i, ch in enumerate(s):
        if bold[i] and (i == 0 or not bold[i - 1]):
            result.append("<b>")
        result.append(ch)
        if bold[i] and (i == len(s) - 1 or not bold[i + 1]):
            result.append("</b>")
    return "".join(result)`,
      steps: [
        {
          title: "Insert abc into the trie",
          body:
            "A trie shares prefixes: a word is a path from the root, and `#` marks a node where a word ends.\n\nInsert `abc`: root → a → b → c, then tag the c node with `#`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "trie (path → children)",
              entries: [
                { key: "root", value: "a" },
                { key: "a", value: "b" },
                { key: "ab", value: "c" },
                { key: "abc", value: "#", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Insert 123",
          body:
            "`123` shares nothing with `abc`, so it grows its own branch: root → 1 → 2 → 3 with `#` at the end.\n\nNow a walk from any index can match either word by following characters.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "trie (path → children)",
              entries: [
                { key: "root", value: "a 1" },
                { key: "a", value: "b" },
                { key: "ab", value: "c" },
                { key: "abc", value: "#" },
                { key: "1", value: "2", state: "new" },
                { key: "12", value: "3", state: "new" },
                { key: "123", value: "#", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 0: walk a → b → c",
          body:
            "For every start index, walk `s` down the trie as long as the next character is a child.\n\nFrom i = 0: a is under root, b under a, c under ab - three successful steps.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "x", "y", "z", "1", "2", "3"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "hash",
              label: "trie (path → children)",
              entries: [
                { key: "a", value: "b", state: "active" },
                { key: "ab", value: "c", state: "active" },
                { key: "abc", value: "#", state: "active" },
              ],
            },
          ],
        },
        {
          title: "A word ends at j = 2",
          body:
            "The node `abc` contains `#`, meaning a word ends exactly at index 2. Record `end = 2` - the furthest end seen from start 0.\n\nKeeping only the furthest end is enough: a shorter word starting at 0 would end inside the same span and be bolded anyway.",
          pseudoLine: 15,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "trie (path → children)",
              entries: [
                { key: "abc", value: "#", state: "found" },
                { key: "123", value: "#" },
              ],
            },
            { kind: "vars", items: [{ name: "end", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Mark bold[0:3]",
          body:
            "The matched span is `i..end`, so indexes 0, 1 and 2 become bold. Note `end` may be -1: then the slice is empty and nothing changes.",
          pseudoLine: 16,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "bold",
              values: [1, 1, 1, 0, 0, 0, 0, 0, 0],
              indexLabels: ["a", "b", "c", "x", "y", "z", "1", "2", "3"],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "1 = belongs to a bold run",
            },
          ],
        },
        {
          title: "i = 1..5: every walk breaks at the root",
          body:
            "At i = 1 the character is `b`, but the root only has children a and 1 - the walk stops immediately and `end` stays -1. The same happens for c, x, y and z.\n\nEach start costs only as many steps as the longest matching prefix.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "x", "y", "z", "1", "2", "3"],
              states: { 0: "found", 1: "active", 2: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "hash",
              label: "trie (path → children)",
              entries: [{ key: "root", value: "a 1", state: "muted" }],
            },
            { kind: "vars", items: [{ name: "end", value: "-1", state: "muted" }] },
          ],
        },
        {
          title: "i = 6: walk 1 → 2 → 3",
          body:
            "From index 6 the path 1 → 2 → 3 exists, and the `123` node has `#` at j = 8. So `end = 8` and indexes 6-8 get marked.",
          pseudoLine: 15,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "x", "y", "z", "1", "2", "3"],
              states: { 6: "visited", 7: "visited", 8: "active" },
              pointers: [{ name: "j", index: 8 }],
            },
            {
              kind: "hash",
              label: "trie (path → children)",
              entries: [
                { key: "1", value: "2", state: "active" },
                { key: "12", value: "3", state: "active" },
                { key: "123", value: "#", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "end", value: "8", state: "found" }] },
          ],
        },
        {
          title: "Mark bold[6:9]",
          body:
            "The second run is complete. The trie found every word occurrence without rescanning the words, and the bold array already encodes all overlaps.",
          pseudoLine: 16,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "bold",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1],
              indexLabels: ["a", "b", "c", "x", "y", "z", "1", "2", "3"],
              states: { 0: "found", 1: "found", 2: "found", 6: "found", 7: "found", 8: "found" },
            },
          ],
        },
        {
          title: "Wrap the runs",
          body:
            "The final scan is the same as before: open at 0, close after 2, open at 6, close after 8.\n\nEvery trie walk is bounded by the longest word, so matching is fast even when the word list is huge.",
          pseudoLine: 19,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "bold",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1],
              indexLabels: ["a", "b", "c", "x", "y", "z", "1", "2", "3"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "array", label: "result (so far)", values: ["<b>", "a", "b", "c", "</b>"] },
          ],
        },
        {
          title: "Close the second run",
          body:
            "The second run ends at the last index, so the final `</b>` is appended. Every bold index now sits inside exactly one tag pair.",
          pseudoLine: 22,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "bold",
              values: [1, 1, 1, 0, 0, 0, 1, 1, 1],
              indexLabels: ["a", "b", "c", "x", "y", "z", "1", "2", "3"],
              states: { 8: "active" },
              pointers: [{ name: "i", index: 8 }],
            },
            { kind: "array", label: "result", values: ["<b>", "a", "b", "c", "</b>", "x", "y", "z", "<b>", "1", "2", "3", "</b>"] },
          ],
        },
        {
          title: "Return the wrapped string",
          body:
            "Joining the pieces gives the answer.\n\nTrie + one linear wrap: O(W + n · l) time for word storage W and longest word l.",
          pseudoLine: 24,
          codeLine: 25,
          visual: [
            { kind: "answer", label: "return", value: "<b>abc</b>xyz<b>123</b>", sub: "O(W + n · l) time · O(W) space" },
          ],
        },
      ],
    },
  ],
};
