import type { Lesson } from "../../lib/types";

export const findAllAnagrams: Lesson = {
  question: 438,
  statement:
    "Given two strings `s` and `p`, return an array of all the start indices of `p`'s anagrams in `s`. An anagram is a substring of `s` that uses exactly the same characters as `p` with the same frequencies. The answer may be in any order.",
  example: {
    input: 's = "cbaebabacd", p = "abc"',
    output: "[0, 6]",
    explanation: 's[0:3] = "cba" and s[6:9] = "bac" both use a, b and c exactly once.',
  },
  tags: ["Hash Table", "String", "Sliding Window"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every start, rebuild the window's letter counts from scratch and compare with p.",
      time: "O(n·m)",
      space: "O(m)",
      pseudocode: [
        "need = Counter(p)",
        "m = len(p)",
        "result = []",
        "for i in range(len(s) - m + 1):",
        "    window = Counter(s[i:i+m])",
        "    if window == need:",
        "        result.append(i)",
        "return result",
      ],
      code: `from collections import Counter

def findAnagrams(s, p):
    need = Counter(p)
    m = len(p)
    result = []
    for i in range(len(s) - m + 1):
        window = Counter(s[i:i + m])
        if window == need:
            result.append(i)
    return result`,
      steps: [
        {
          title: "Count p once",
          body:
            "An anagram of `p` uses exactly the same letters with the same frequencies, so count `p` once: `need = {a: 1, b: 1, c: 1}`.\n\nThen try every window of length `m = 3` - there are 8 of them in a 10-character string - and rebuild each window's counts from scratch.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "e", "b", "a", "b", "a", "c", "d"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
            },
            { kind: "hash", label: "need", entries: [{ key: "a", value: "1" }, { key: "b", value: "1" }, { key: "c", value: "1" }] },
            { kind: "vars", items: [{ name: "m", value: "3" }, { name: "windows", value: "10 − 3 + 1 = 8" }] },
          ],
        },
        {
          title: 'i = 0: "cba" matches',
          body:
            'Take the slice `s[0:3] = "cba"` and count it: c, b and a once each.\n\nCompared with `need` the counts agree exactly, so this window is an anagram - record 0.',
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "e", "b", "a", "b", "a", "c", "d"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "active", 1: "active", 2: "active" },
              window: { from: 0, to: 2 },
            },
            { kind: "hash", label: "window", entries: [{ key: "c", value: "1" }, { key: "b", value: "1" }, { key: "a", value: "1" }] },
            { kind: "hash", label: "need", entries: [{ key: "a", value: "1" }, { key: "b", value: "1" }, { key: "c", value: "1" }] },
            {
              kind: "vars",
              items: [
                { name: "window == need", value: "True", state: "found" },
                { name: "result", value: "[0]" },
              ],
            },
          ],
        },
        {
          title: 'i = 1: "bae" has an extra e',
          body:
            '`s[1:4] = "bae"` counts b, a and e. Against {a: 1, b: 1, c: 1}: `e` is extra and `c` is missing.\n\nNo match - move the window one step right.',
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "e", "b", "a", "b", "a", "c", "d"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 1: "active", 2: "active", 3: "active" },
              window: { from: 1, to: 3 },
            },
            { kind: "hash", label: "window", entries: [{ key: "b", value: "1" }, { key: "a", value: "1" }, { key: "e", value: "1", state: "found" }] },
            { kind: "hash", label: "need", entries: [{ key: "a", value: "1" }, { key: "b", value: "1" }, { key: "c", value: "1" }] },
            {
              kind: "vars",
              items: [
                { name: "window == need", value: "False", state: "muted" },
                { name: "result", value: "[0]" },
              ],
            },
          ],
        },
        {
          title: 'i = 2: "aeb" - still no c',
          body:
            'The window shifts by one: `s[2:5] = "aeb"` - a, e and b again.\n\nSame mismatch: no c, so `window == need` is False.',
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "e", "b", "a", "b", "a", "c", "d"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 2: "active", 3: "active", 4: "active" },
              window: { from: 2, to: 4 },
            },
            { kind: "hash", label: "window", entries: [{ key: "a", value: "1" }, { key: "e", value: "1" }, { key: "b", value: "1" }] },
            { kind: "hash", label: "need", entries: [{ key: "a", value: "1" }, { key: "b", value: "1" }, { key: "c", value: "1" }] },
            {
              kind: "vars",
              items: [
                { name: "window == need", value: "False", state: "muted" },
                { name: "result", value: "[0]" },
              ],
            },
          ],
        },
        {
          title: 'i = 3: "eba" - no match',
          body:
            '`s[3:6] = "eba"` gives e, b and a once each.\n\nStill missing c, so nothing is recorded.',
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "e", "b", "a", "b", "a", "c", "d"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 3: "active", 4: "active", 5: "active" },
              window: { from: 3, to: 5 },
            },
            { kind: "hash", label: "window", entries: [{ key: "e", value: "1" }, { key: "b", value: "1" }, { key: "a", value: "1" }] },
            { kind: "hash", label: "need", entries: [{ key: "a", value: "1" }, { key: "b", value: "1" }, { key: "c", value: "1" }] },
            {
              kind: "vars",
              items: [
                { name: "window == need", value: "False", state: "muted" },
                { name: "result", value: "[0]" },
              ],
            },
          ],
        },
        {
          title: 'i = 4: "bab" - b twice',
          body:
            '`s[4:7] = "bab"`: b appears twice and a once - and there is no c at all.\n\nA repeated letter is just as disqualifying as a missing one.',
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "e", "b", "a", "b", "a", "c", "d"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 4: "active", 5: "active", 6: "active" },
              window: { from: 4, to: 6 },
            },
            { kind: "hash", label: "window", entries: [{ key: "b", value: "2", state: "found" }, { key: "a", value: "1" }] },
            { kind: "hash", label: "need", entries: [{ key: "a", value: "1" }, { key: "b", value: "1" }, { key: "c", value: "1" }] },
            {
              kind: "vars",
              items: [
                { name: "window == need", value: "False", state: "muted" },
                { name: "result", value: "[0]" },
              ],
            },
          ],
        },
        {
          title: 'i = 5: "aba" - a twice',
          body:
            '`s[5:8] = "aba"`: a twice, b once, no c.\n\nNo match.',
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "e", "b", "a", "b", "a", "c", "d"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 5: "active", 6: "active", 7: "active" },
              window: { from: 5, to: 7 },
            },
            { kind: "hash", label: "window", entries: [{ key: "a", value: "2", state: "found" }, { key: "b", value: "1" }] },
            { kind: "hash", label: "need", entries: [{ key: "a", value: "1" }, { key: "b", value: "1" }, { key: "c", value: "1" }] },
            {
              kind: "vars",
              items: [
                { name: "window == need", value: "False", state: "muted" },
                { name: "result", value: "[0]" },
              ],
            },
          ],
        },
        {
          title: 'i = 6: "bac" matches',
          body:
            '`s[6:9] = "bac"` counts b, a and c once each.\n\nExactly `need` → record 6.',
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "e", "b", "a", "b", "a", "c", "d"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 6: "found", 7: "found", 8: "found" },
              window: { from: 6, to: 8 },
            },
            { kind: "hash", label: "window", entries: [{ key: "b", value: "1" }, { key: "a", value: "1" }, { key: "c", value: "1" }] },
            { kind: "hash", label: "need", entries: [{ key: "a", value: "1" }, { key: "b", value: "1" }, { key: "c", value: "1" }] },
            {
              kind: "vars",
              items: [
                { name: "window == need", value: "True", state: "found" },
                { name: "result", value: "[0, 6]" },
              ],
            },
          ],
        },
        {
          title: 'i = 7: "acd" - no match',
          body:
            'The last window is `s[7:10] = "acd"`: a, c and d - `d` is extra, b is missing.\n\nThe loop over the 8 windows is complete.',
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "e", "b", "a", "b", "a", "c", "d"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 7: "active", 8: "active", 9: "active" },
              window: { from: 7, to: 9 },
            },
            { kind: "hash", label: "window", entries: [{ key: "a", value: "1" }, { key: "c", value: "1" }, { key: "d", value: "1", state: "found" }] },
            { kind: "hash", label: "need", entries: [{ key: "a", value: "1" }, { key: "b", value: "1" }, { key: "c", value: "1" }] },
            {
              kind: "vars",
              items: [
                { name: "window == need", value: "False", state: "muted" },
                { name: "result", value: "[0, 6]" },
              ],
            },
          ],
        },
        {
          title: "Return [0, 6]",
          body:
            "Two windows matched, starting at 0 and 6.\n\nEvery window was recounted from scratch - O(n·m) time. The next approach reuses the previous window's counts instead.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "e", "b", "a", "b", "a", "c", "d"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "found", 1: "found", 2: "found", 6: "found", 7: "found", 8: "found" },
            },
            { kind: "answer", label: "return", value: "[0, 6]", sub: '"cba" and "bac"' },
          ],
        },
      ],
    },
    {
      id: "sliding-counts",
      name: "Sliding window counts",
      tagline: "Keep one counter and update it as the window moves: add the new right letter, drop the old left one.",
      time: "O(n·k)",
      space: "O(k)",
      pseudocode: [
        "need = Counter(p)",
        "m = len(p); window = Counter(); result = []",
        "for right, ch in enumerate(s):",
        "    window[ch] += 1",
        "    if right >= m:",
        "        drop = s[right - m]",
        "        window[drop] -= 1",
        "        if window[drop] == 0: del window[drop]",
        "    if window == need: result.append(right - m + 1)",
        "return result",
      ],
      code: `from collections import Counter

def findAnagrams(s, p):
    need = Counter(p)
    m = len(p)
    window = Counter()
    result = []
    for right, ch in enumerate(s):
        window[ch] += 1
        if right >= m:
            drop = s[right - m]
            window[drop] -= 1
            if window[drop] == 0:
                del window[drop]
        if window == need:
            result.append(right - m + 1)
    return result`,
      steps: [
        {
          title: "Slide instead of rebuild",
          body:
            "Rebuilding a Counter for every slice repeats work: consecutive windows share `m − 1` characters. Keep one `window` and update it - add the new right character, drop the character that just left on the left.\n\n`need = {a: 1, b: 1, c: 1}` and the window starts empty.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "e", "b", "a", "b", "a", "c", "d"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
            },
            { kind: "hash", label: "need", entries: [{ key: "a", value: "1" }, { key: "b", value: "1" }, { key: "c", value: "1" }] },
            { kind: "hash", label: "window", entries: [], emptyHint: "empty" },
            { kind: "vars", items: [{ name: "m", value: "3" }, { name: "result", value: "[]" }] },
          ],
        },
        {
          title: "right = 2: cba matches → record 0",
          body:
            "Rights 0 and 1 added c and b. Now add a: the window is `[0..2] = \"cba\"` with {c: 1, b: 1, a: 1}.\n\nCompare before recording: it equals `need`, so the start index `right − m + 1 = 2 − 3 + 1 = 0` is appended.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "e", "b", "a", "b", "a", "c", "d"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "right", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            { kind: "hash", label: "window", entries: [{ key: "c", value: "1" }, { key: "b", value: "1" }, { key: "a", value: "1" }] },
            { kind: "hash", label: "need", entries: [{ key: "a", value: "1" }, { key: "b", value: "1" }, { key: "c", value: "1" }] },
            { kind: "calc", label: "start index", left: "2 − 3", op: "+", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "window == need", value: "True", state: "found" }, { name: "result", value: "[0]" }] },
          ],
        },
        {
          title: "right = 3: add e, drop c → no match",
          body:
            "Add `s[3] = e`, then `right >= m` so drop `s[0] = c`: the window slides to `[1..3] = \"bae\"` with {b: 1, a: 1, e: 1}.\n\nAgainst `need`: e is extra and c is missing - no match.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "e", "b", "a", "b", "a", "c", "d"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            { kind: "hash", label: "window", entries: [{ key: "b", value: "1" }, { key: "a", value: "1" }, { key: "e", value: "1", state: "found" }] },
            { kind: "hash", label: "need", entries: [{ key: "a", value: "1" }, { key: "b", value: "1" }, { key: "c", value: "1" }] },
            { kind: "vars", items: [{ name: "window == need", value: "False", state: "muted" }, { name: "result", value: "[0]" }] },
          ],
        },
        {
          title: "right = 4: b in, b out - counts unchanged",
          body:
            "Add `s[4] = b` → b becomes 2, then drop `s[1] = b` → back to 1. The window is `[2..4] = \"aeb\"` with the same counts as before.\n\nOne letter in, one out - and the verdict stays the same: no match.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "e", "b", "a", "b", "a", "c", "d"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 1: "out", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 2, to: 4 },
            },
            { kind: "hash", label: "window", entries: [{ key: "a", value: "1" }, { key: "e", value: "1" }, { key: "b", value: "1" }] },
            { kind: "hash", label: "need", entries: [{ key: "a", value: "1" }, { key: "b", value: "1" }, { key: "c", value: "1" }] },
            { kind: "vars", items: [{ name: "window == need", value: "False", state: "muted" }, { name: "result", value: "[0]" }] },
          ],
        },
        {
          title: "right = 7: aba has two a's → no match",
          body:
            "Add `s[7] = a` and drop `s[4] = b`: the window `[5..7] = \"aba\"` has {a: 2, b: 1}.\n\nTwo a's and no c - no match.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "e", "b", "a", "b", "a", "c", "d"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 5: "visited", 6: "visited", 7: "active" },
              pointers: [
                { name: "left", index: 5 },
                { name: "right", index: 7, tone: "mint" },
              ],
              window: { from: 5, to: 7 },
            },
            { kind: "hash", label: "window", entries: [{ key: "a", value: "2", state: "found" }, { key: "b", value: "1" }] },
            { kind: "hash", label: "need", entries: [{ key: "a", value: "1" }, { key: "b", value: "1" }, { key: "c", value: "1" }] },
            { kind: "vars", items: [{ name: "window == need", value: "False", state: "muted" }, { name: "result", value: "[0]" }] },
          ],
        },
        {
          title: "right = 8: bac matches → record 6",
          body:
            "Add `s[8] = c` and drop `s[5] = a`: the window `[6..8] = \"bac\"` is {b: 1, a: 1, c: 1}.\n\nEqual to `need` → record `8 − 3 + 1 = 6`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "e", "b", "a", "b", "a", "c", "d"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 6: "found", 7: "found", 8: "found" },
              pointers: [
                { name: "left", index: 6 },
                { name: "right", index: 8, tone: "mint" },
              ],
              window: { from: 6, to: 8 },
            },
            { kind: "hash", label: "window", entries: [{ key: "b", value: "1" }, { key: "a", value: "1" }, { key: "c", value: "1" }] },
            { kind: "hash", label: "need", entries: [{ key: "a", value: "1" }, { key: "b", value: "1" }, { key: "c", value: "1" }] },
            { kind: "calc", label: "start index", left: "8 − 3", op: "+", right: "1", result: "6" },
            { kind: "vars", items: [{ name: "window == need", value: "True", state: "found" }, { name: "result", value: "[0, 6]" }] },
          ],
        },
        {
          title: "right = 9: add d, drop b → no match",
          body:
            "The last slide: `s[9] = d` enters and `s[6] = b` leaves → {a: 1, c: 1, d: 1}.\n\nNot equal to `need`; `right` reaches the end of `s`.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "e", "b", "a", "b", "a", "c", "d"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 6: "out", 7: "visited", 8: "visited", 9: "active" },
              pointers: [
                { name: "left", index: 7 },
                { name: "right", index: 9, tone: "mint" },
              ],
              window: { from: 7, to: 9 },
            },
            { kind: "hash", label: "window", entries: [{ key: "a", value: "1" }, { key: "c", value: "1" }, { key: "d", value: "1", state: "found" }] },
            { kind: "hash", label: "need", entries: [{ key: "a", value: "1" }, { key: "b", value: "1" }, { key: "c", value: "1" }] },
            { kind: "vars", items: [{ name: "window == need", value: "False", state: "muted" }, { name: "result", value: "[0, 6]" }] },
          ],
        },
        {
          title: "Return [0, 6]",
          body:
            "Updating the window is O(1), but comparing the whole counter at every step costs O(k), where `k` is the number of distinct characters - O(n·k) total.\n\nThe last approach maintains the comparison itself, so each step only needs O(1).",
          pseudoLine: 10,
          codeLine: 17,
          visual: [{ kind: "answer", label: "return", value: "[0, 6]", sub: "O(n·k) time · O(k) space" }],
        },
      ],
    },
    {
      id: "budget-shrink",
      name: "Budget + shrink",
      tagline: "Spend p's counts as letters enter; when a count goes negative, shrink from the left until the budget is balanced.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "need = [0] * 26; for ch in p: need[ch] += 1",
        "result = []; left = 0",
        "for right, ch in enumerate(s):",
        "    need[ch] -= 1",
        "    while need[ch] < 0:",
        "        need[s[left]] += 1",
        "        left += 1",
        "    if right - left + 1 == len(p):",
        "        result.append(left)",
        "return result",
      ],
      code: `def findAnagrams(s, p):
    need = [0] * 26
    for ch in p:
        need[ord(ch) - ord('a')] += 1
    result = []
    left = 0
    for right, ch in enumerate(s):
        idx = ord(ch) - ord('a')
        need[idx] -= 1
        while need[idx] < 0:
            need[ord(s[left]) - ord('a')] += 1
            left += 1
        if right - left + 1 == len(p):
            result.append(left)
    return result`,
      steps: [
        {
          title: "Counts as a budget",
          body:
            "Keep `need` = the counts of `p` still unspent. Adding a character to the window spends one unit: `need[ch] -= 1`.\n\nIf a count goes negative the window holds too many of that character, so shrink from the left until the budget is non-negative again. `left` only ever moves forward.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "e", "b", "a", "b", "a", "c", "d"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
            },
            { kind: "hash", label: "need", entries: [{ key: "a", value: "1" }, { key: "b", value: "1" }, { key: "c", value: "1" }] },
            { kind: "vars", items: [{ name: "left", value: "0" }, { name: "result", value: "[]" }] },
          ],
        },
        {
          title: "right = 0: spend c → need[c] = 0",
          body:
            "Add `c`: `need[c] = 1 − 1 = 0`. Nothing is negative, so nothing shrinks - the window is `[0..0]`.\n\nIts length 1 is not 3, so nothing is recorded.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "e", "b", "a", "b", "a", "c", "d"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "need", entries: [{ key: "a", value: "1" }, { key: "b", value: "1" }, { key: "c", value: "0" }] },
            { kind: "vars", items: [{ name: "window length", value: "1" }, { name: "result", value: "[]" }] },
          ],
        },
        {
          title: "right = 2: all counts spent → record 0",
          body:
            "Right 1 added `b` → need[b] = 0. Now right 2 adds `a` → need[a] = 0: every count is exactly 0.\n\nCompute the length first: `2 − 0 + 1 = 3 = len(p)`, so `left = 0` is recorded.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "e", "b", "a", "b", "a", "c", "d"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "hash", label: "need", entries: [{ key: "a", value: "0" }, { key: "b", value: "0" }, { key: "c", value: "0" }] },
            { kind: "calc", label: "window length", left: "2 − 0", op: "+", right: "1", result: "3", verdict: "match", verdictText: "= len(p)" },
            { kind: "vars", items: [{ name: "result", value: "[0]" }] },
          ],
        },
        {
          title: "right = 3: need[e] = −1 → shrink four times",
          body:
            "`e` is not in `p`, so `need[e] = −1`. The while loop removes from the left until it is 0 again:\n\nremove c → need[c] = 1, left = 1; remove b → need[b] = 1, left = 2; remove a → need[a] = 1, left = 3; remove e → need[e] = 0, left = 4. The window is empty.",
          pseudoLine: 5,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why this is still O(n)",
            text: "left moves forward only, and every index is removed at most once - the while loop totals O(n) over the whole string.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "e", "b", "a", "b", "a", "c", "d"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "active" },
              pointers: [{ name: "left", index: 4 }],
            },
            {
              kind: "hash",
              label: "removed from left",
              entries: [
                { key: "c", value: "need 0→1 · left 1" },
                { key: "b", value: "need 0→1 · left 2" },
                { key: "a", value: "need 0→1 · left 3" },
                { key: "e", value: "need −1→0 · left 4", state: "found" },
              ],
            },
            { kind: "hash", label: "need after shrinking", entries: [{ key: "a", value: "1" }, { key: "b", value: "1" }, { key: "c", value: "1" }, { key: "e", value: "0", state: "muted" }] },
            { kind: "vars", items: [{ name: "left", value: "4", state: "active" }, { name: "result", value: "[0]" }] },
          ],
        },
        {
          title: "right = 6: b over budget → drop a b",
          body:
            "Rights 4 and 5 (`b`, `a`) spend back to 0. Right 6 is another `b`: `need[b] = −1`.\n\nRemove `s[4] = b` → `need[b] = 0`, `left = 5`. Window `[5..6] = \"ab\"`, length 2.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "e", "b", "a", "b", "a", "c", "d"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 4: "out", 5: "visited", 6: "active" },
              pointers: [
                { name: "left", index: 5 },
                { name: "right", index: 6, tone: "mint" },
              ],
              window: { from: 5, to: 6 },
            },
            { kind: "hash", label: "need", entries: [{ key: "a", value: "0" }, { key: "b", value: "0" }, { key: "c", value: "1" }] },
            { kind: "calc", label: "window length", left: "6 − 5", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "left", value: "5", state: "active" }, { name: "result", value: "[0]" }] },
          ],
        },
        {
          title: "right = 7: a over budget → left = 6",
          body:
            "Adding `a` gives `need[a] = −1`, so remove `s[5] = a`: `need[a] = 0`, `left = 6`.\n\nWindow `[6..7] = \"ba\"`, length 2 - still not 3.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "e", "b", "a", "b", "a", "c", "d"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 5: "out", 6: "visited", 7: "active" },
              pointers: [
                { name: "left", index: 6 },
                { name: "right", index: 7, tone: "mint" },
              ],
              window: { from: 6, to: 7 },
            },
            { kind: "hash", label: "need", entries: [{ key: "a", value: "0" }, { key: "b", value: "0" }, { key: "c", value: "1" }] },
            { kind: "calc", label: "window length", left: "7 − 6", op: "+", right: "1", result: "2" },
            { kind: "vars", items: [{ name: "left", value: "6", state: "active" }, { name: "result", value: "[0]" }] },
          ],
        },
        {
          title: "right = 8: spend c → length 3 → record 6",
          body:
            "Add `c`: `need[c] = 0`. No count is negative, so the window is `[6..8] = \"bac\"`.\n\nLength `8 − 6 + 1 = 3` equals `len(p)` → append `left = 6`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["c", "b", "a", "e", "b", "a", "b", "a", "c", "d"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 6: "found", 7: "found", 8: "found" },
              pointers: [
                { name: "left", index: 6 },
                { name: "right", index: 8, tone: "mint" },
              ],
              window: { from: 6, to: 8 },
            },
            { kind: "hash", label: "need", entries: [{ key: "a", value: "0" }, { key: "b", value: "0" }, { key: "c", value: "0" }] },
            { kind: "calc", label: "window length", left: "8 − 6", op: "+", right: "1", result: "3", verdict: "match", verdictText: "= len(p)" },
            { kind: "vars", items: [{ name: "result", value: "[0, 6]" }] },
          ],
        },
        {
          title: "Return [0, 6]",
          body:
            "Each character enters once and leaves at most once, so the while loop totals O(n): O(n) time and O(1) space for the 26 counters.\n\nThe anagram windows at 0 and 6 were each recorded exactly once.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "[0, 6]", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
