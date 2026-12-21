import type { Lesson } from "../../lib/types";

export const minimumWindowSubstring: Lesson = {
  question: 76,
  statement:
    "Given strings `s` and `t`, return the shortest substring of `s` that contains every character of `t`, including duplicates. If no such substring exists, return `\"\"`.",
  example: {
    input: 's = "ADOBECODEBANC", t = "ABC"',
    output: '"BANC"',
    explanation: 'The window "BANC" (indices 9-12) contains A, B and C, and no shorter window does.',
  },
  tags: ["Hash Table", "String", "Sliding Window"],
  approaches: [
    {
      id: "every-substring",
      name: "Check every substring",
      tagline: "Enumerate every window, count its characters, keep the shortest one that covers t.",
      time: "O(n² · k)",
      space: "O(k)",
      pseudocode: [
        "need = Counter(t)",
        "best = ''",
        "for i in range(n):",
        "    for j in range(i, n):",
        "        window = Counter(s[i..j])",
        "        if window covers need:",
        "            if best is empty or j - i + 1 < len(best):",
        "                best = s[i..j]",
        "            break",
        "return best",
      ],
      code: `def min_window(s, t):
    need = Counter(t)
    best = ""
    for i in range(len(s)):
        for j in range(i, len(s)):
            window = Counter(s[i:j + 1])
            if all(window[c] >= need[c] for c in need):
                if best == "" or j - i + 1 < len(best):
                    best = s[i:j + 1]
                break
    return best`,
      steps: [
        {
          title: "Need A, B, C - start at i = 0",
          body:
            "The most literal idea: every substring of `s` is a candidate. For each start `i`, grow the end `j` until the window contains all of `t`, then keep it if it is the shortest so far.\n\n`need = Counter(\"ABC\")` is the checklist - one A, one B, one C.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "hash", label: "need", entries: [{ key: "A", value: "1" }, { key: "B", value: "1" }, { key: "C", value: "1" }] },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "best", value: '""' }, { name: "best length", value: "0" }] },
          ],
        },
        {
          title: 'j = 0: window is just "A"',
          body:
            "Fix `i = 0` and let `j` grow from 0. The window `s[0..0]` holds one character, and its Counter is `{A: 1}`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 0, tone: "mint" }],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "window", entries: [{ key: "A", value: "1" }] },
          ],
        },
        {
          title: "B and C are missing → grow j",
          body:
            "Compare the window with `need`: A has 1 of 1, but B and C are still at 0. `all(window[c] >= need[c])` is False, so this is not a cover - just extend `j`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "need vs window",
              entries: [
                { key: "A", value: "1 ≥ 1 ✓", state: "found" },
                { key: "B", value: "0 < 1", state: "active" },
                { key: "C", value: "0 < 1", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "missing", value: "B, C" }, { name: "covered?", value: "no", state: "muted" }] },
          ],
        },
        {
          title: 'j = 5: "ADOBEC" finally covers',
          body:
            "B appears at index 3 and C at index 5. The window `s[0..5]` counts A1 B1 C1 D1 E1 O1 - every needed character is present now (extra characters do not hurt).",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 5, tone: "mint" }],
              window: { from: 0, to: 5 },
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "A", value: "1", state: "found" },
                { key: "B", value: "1", state: "found" },
                { key: "C", value: "1", state: "found" },
                { key: "D", value: "1" },
                { key: "E", value: "1" },
                { key: "O", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Cover → length 6 → record",
          body:
            "The first cover is `j - i + 1 = 5 - 0 + 1 = 6` characters long. `best` is empty, so it is stored immediately: `best = \"ADOBEC\"`.\n\nThen `break`: a longer window starting at the same `i` can only be worse.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 5, tone: "mint" }],
              window: { from: 0, to: 5 },
            },
            {
              kind: "calc",
              label: "candidate",
              left: "window length",
              op: "=",
              right: "5 − 0 + 1",
              result: "6",
              verdict: "match",
              verdictText: "first cover → best = ADOBEC",
            },
          ],
        },
        {
          title: "i = 1: next cover is 10 long",
          body:
            "The outer loop advances to `i = 1` and reruns the whole inner scan. The first cover from there is `DOBECODEBA` at `j = 10`.\n\nLength 10 is not shorter than 6, so `best` keeps `ADOBEC`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "active" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 10, tone: "mint" }],
              window: { from: 1, to: 10 },
            },
            {
              kind: "calc",
              label: "candidate",
              left: "window length",
              op: "=",
              right: "10 − 1 + 1",
              result: "10",
              verdict: "too-big",
              verdictText: "10 > 6 → keep ADOBEC",
            },
          ],
        },
        {
          title: 'i = 9: "BANC" wins - length 4',
          body:
            "The starts in between only inch forward: `i = 5` ties at 6 (`CODEBA`), `i = 7` ties again (`DEBANC`), and `i = 8` finds `EBANC` (5). Then `i = 9` covers at `j = 12` with `BANC`, length 4.\n\n4 < 5, so `best` becomes `BANC`. Starts 10-12 can never reach a B again, so nothing can beat it.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"],
              states: { 9: "found", 10: "found", 11: "found", 12: "found" },
              pointers: [{ name: "i", index: 9 }, { name: "j", index: 12, tone: "mint" }],
              window: { from: 9, to: 12 },
              caption: "best history: 6 (ADOBEC) → 5 (EBANC) → 4 (BANC)",
            },
            {
              kind: "calc",
              label: "candidate",
              left: "window length",
              op: "=",
              right: "12 − 9 + 1",
              result: "4",
              verdict: "match",
              verdictText: "4 < 5 → new best",
            },
          ],
        },
        {
          title: 'Return "BANC"',
          body:
            "All 13 starts are exhausted and `best` holds the shortest cover seen: `BANC`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: '"BANC"', sub: "O(n² · k) time · O(k) space" },
          ],
        },
      ],
    },
    {
      id: "sliding-window-recount",
      name: "Sliding window (recount)",
      tagline: "One window that never restarts: grow right, shrink left while it still covers t.",
      time: "O(n · k)",
      space: "O(k)",
      pseudocode: [
        "need = Counter(t)",
        "window = Counter()",
        "left, best = 0, ''",
        "for right, ch in enumerate(s):",
        "    window[ch] += 1",
        "    while window covers need:",
        "        if best is empty or right - left + 1 < len(best):",
        "            best = s[left..right]",
        "        window[s[left]] -= 1",
        "        left += 1",
        "return best",
      ],
      code: `def min_window(s, t):
    need = Counter(t)
    window = Counter()
    left, best = 0, ""
    for right, ch in enumerate(s):
        window[ch] += 1
        while all(window[c] >= need[c] for c in need):
            if best == "" or right - left + 1 < len(best):
                best = s[left:right + 1]
            window[s[left]] -= 1
            left += 1
    return best`,
      steps: [
        {
          title: "Grow right, shrink left",
          body:
            "Instead of restarting at every `i`, keep **one** window alive: `right` adds one character at a time, and while the window still covers `t`, record it and move `left` forward.\n\nThe coverage test is still the honest `all(window[c] >= need[c])` comparison - we will make that cheaper later.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "hash", label: "need", entries: [{ key: "A", value: "1" }, { key: "B", value: "1" }, { key: "C", value: "1" }] },
            { kind: "hash", label: "window", entries: [], emptyHint: "empty" },
            { kind: "vars", items: [{ name: "left", value: "0" }, { name: "best", value: '""' }] },
          ],
        },
        {
          title: "right = 5: window counts",
          body:
            "Expanding from `right = 0`, every character is added to `window`. By `right = 5` the window `ADOBEC` counts A1 B1 C1 D1 E1 O1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 5, tone: "mint" }],
              window: { from: 0, to: 5 },
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "A", value: "1" },
                { key: "B", value: "1" },
                { key: "C", value: "1" },
                { key: "D", value: "1" },
                { key: "E", value: "1" },
                { key: "O", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Every need count is met",
          body:
            "Check the coverage one key at a time: A 1 ≥ 1, B 1 ≥ 1, C 1 ≥ 1. All three pass, so the `while` condition is True and its body starts.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "need vs window",
              entries: [
                { key: "A", value: "1 ≥ 1 ✓", state: "found" },
                { key: "B", value: "1 ≥ 1 ✓", state: "found" },
                { key: "C", value: "1 ≥ 1 ✓", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "covered?", value: "yes · 3 of 3", state: "found" }] },
          ],
        },
        {
          title: "Record 6, then try to shrink",
          body:
            "The window `[0..5]` has length 6 - with `best` empty it is recorded as `ADOBEC`. Now remove `s[left] = A` and advance `left` to see whether the window still covers without it.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"],
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 5, tone: "mint" }],
              window: { from: 0, to: 5 },
            },
            { kind: "calc", label: "candidate", left: "window length", op: "=", right: "5 − 0 + 1", result: "6", verdictText: "best is empty → record" },
            { kind: "vars", items: [{ name: "best", value: "ADOBEC", state: "found" }, { name: "best length", value: "6" }] },
          ],
        },
        {
          title: "Removing A breaks it → stop",
          body:
            "After `window[A] -= 1` the count is 0. Rechecking: A 0 < 1 fails, so the `while` exits with `left = 1` and the window `DOBEC`.\n\nEvery shrink step rescans all needed characters - that rescan is what the next approach removes.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
              pointers: [{ name: "left", index: 1 }, { name: "right", index: 5, tone: "mint" }],
              window: { from: 1, to: 5 },
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "A", value: "0", state: "muted" },
                { key: "B", value: "1" },
                { key: "C", value: "1" },
                { key: "D", value: "1" },
                { key: "E", value: "1" },
                { key: "O", value: "1" },
              ],
            },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdict: "too-small", verdictText: "0 < need 1 → not a cover" },
          ],
        },
        {
          title: "right = 10: A returns, shrink runs",
          body:
            "The window grows again until another A arrives at index 10: counts A1 B2 C1 D2 E2 O2 - covered. The `while` loop now removes D, O, B, E one at a time, rechecking after each removal; removing C would finally break it, so it stops at `left = 5`.\n\nThe window `CODEBA` has length 6 - a tie, not shorter - so `best` is unchanged.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "visited" },
              pointers: [{ name: "left", index: 5 }, { name: "right", index: 10, tone: "mint" }],
              window: { from: 5, to: 10 },
              caption: "recorded lengths during the shrink: 10, 9, 8, 7, 6 - none beats 6",
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "A", value: "1" },
                { key: "B", value: "1" },
                { key: "C", value: "1" },
                { key: "D", value: "1" },
                { key: "E", value: "1" },
                { key: "O", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "ADOBEC" }, { name: "best length", value: "6" }] },
          ],
        },
        {
          title: "right = 12: shrink finds BANC",
          body:
            "N at 11 cannot help. At `right = 12` the window `[6..12]` covers again, and the shrink loop records lengths 7, 6, 5, 4 as it removes O, D, E, B.\n\nThe last two are improvements: `EBANC` (5), then `BANC` (4). Removing B drops B to 0, so the loop ends at `left = 10`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"],
              states: { 6: "out", 7: "out", 8: "out", 9: "found", 10: "found", 11: "found", 12: "found" },
              pointers: [{ name: "left", index: 9 }, { name: "right", index: 12, tone: "mint" }],
              window: { from: 9, to: 12 },
              caption: "after recording 4, B is removed and left stops at 10",
            },
            {
              kind: "hash",
              label: "window at [9..12]",
              entries: [
                { key: "A", value: "1" },
                { key: "B", value: "1", state: "found" },
                { key: "C", value: "1" },
                { key: "N", value: "1" },
              ],
            },
            { kind: "calc", left: "window length", op: "=", right: "12 − 9 + 1", result: "4", verdict: "match", verdictText: "4 < 5 < 6 → best = BANC" },
          ],
        },
        {
          title: "Return BANC",
          body:
            "`right` ran past the end and the window has nothing left to give - `best` is the shortest cover.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: '"BANC"', sub: "O(n · k) time · O(k) space" }],
        },
      ],
    },
    {
      id: "sliding-window-have",
      name: "Sliding window (have / required)",
      tagline: "Count matched characters instead of rescanning t, so validity is a single O(1) test.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "need = Counter(t)",
        "window = Counter()",
        "required, have = len(need), 0",
        "left, best = 0, ''",
        "for right, ch in enumerate(s):",
        "    window[ch] += 1",
        "    if window[ch] == need[ch]: have += 1",
        "    while have == required:",
        "        if best is empty or shorter: best = s[left..right]",
        "        window[s[left]] -= 1",
        "        if window[s[left]] < need[s[left]]: have -= 1",
        "        left += 1",
        "return best",
      ],
      code: `def min_window(s, t):
    need = Counter(t)
    window = Counter()
    required, have = len(need), 0
    left, best = 0, ""
    for right, ch in enumerate(s):
        window[ch] += 1
        if window[ch] == need[ch]:
            have += 1
        while have == required:
            if best == "" or right - left + 1 < len(best):
                best = s[left:right + 1]
            window[s[left]] -= 1
            if window[s[left]] < need[s[left]]:
                have -= 1
            left += 1
    return best`,
      steps: [
        {
          title: "Track have instead of rescanning",
          body:
            "The expensive part was rechecking every needed character. Replace it with two counters: `required` = how many distinct characters `t` has, and `have` = how many of them the window currently satisfies.\n\n`have` changes only when a character's count crosses its target, which makes the validity test `have == required` a single O(1) comparison.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "hash", label: "need", entries: [{ key: "A", value: "1" }, { key: "B", value: "1" }, { key: "C", value: "1" }] },
            { kind: "hash", label: "window", entries: [], emptyHint: "empty" },
            {
              kind: "vars",
              items: [
                { name: "required", value: "3" },
                { name: "have", value: "0" },
                { name: "left", value: "0" },
                { name: "best", value: '""' },
              ],
            },
          ],
        },
        {
          title: "right = 0: A reaches its target",
          body:
            "Add A: `window[A]` becomes 1, exactly `need[A]`. The `if window[ch] == need[ch]` fires, so `have` goes from 0 to 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"],
              states: { 0: "active" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 0, tone: "mint" }],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "window", entries: [{ key: "A", value: "1", state: "found" }] },
            { kind: "hash", label: "need", entries: [{ key: "A", value: "1", state: "found" }, { key: "B", value: "1" }, { key: "C", value: "1" }] },
            { kind: "vars", items: [{ name: "have", value: "1", state: "active" }] },
          ],
        },
        {
          title: "right = 5: B and C complete it",
          body:
            "B at index 3 and C at index 5 each reach their target too: `have` climbs 2, then 3. Since `required = 3`, the window `[0..5]` is now valid.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 5, tone: "mint" }],
              window: { from: 0, to: 5 },
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "A", value: "1", state: "found" },
                { key: "B", value: "1", state: "found" },
                { key: "C", value: "1", state: "found" },
                { key: "D", value: "1" },
                { key: "E", value: "1" },
                { key: "O", value: "1" },
              ],
            },
            { kind: "calc", label: "validity", left: "3", op: "=", right: "3", result: "True", verdict: "match", verdictText: "have = required → valid window" },
          ],
        },
        {
          title: "Record ADOBEC (6)",
          body:
            "The `while` body records the window while it is still valid: `[0..5]`, length 6. `best` was empty, so it becomes `ADOBEC`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 5, tone: "mint" }],
              window: { from: 0, to: 5 },
            },
            { kind: "calc", label: "candidate", left: "window length", op: "=", right: "5 − 0 + 1", result: "6", verdict: "match", verdictText: "best is empty → record" },
          ],
        },
        {
          title: "Shrink: removing A drops have to 2",
          body:
            "Before moving `left`, the window's A is removed: `window[A]` goes 1 → 0. Since 0 < `need[A] = 1`, `have` drops to 2 and the `while` loop stops immediately.\n\n`left` is now 1: one removal proved the window is no longer valid, and the recorded best is safe.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
              pointers: [{ name: "left", index: 1 }, { name: "right", index: 5, tone: "mint" }],
              window: { from: 1, to: 5 },
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "A", value: "0", state: "muted" },
                { key: "B", value: "1" },
                { key: "C", value: "1" },
                { key: "D", value: "1" },
                { key: "E", value: "1" },
                { key: "O", value: "1" },
              ],
            },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdict: "too-small", verdictText: "0 < need 1 → have 3 → 2" },
          ],
        },
        {
          title: "right = 10: A comes back → have = 3",
          body:
            "The window keeps growing: O, D, E, B... B's second copy does **not** raise `have` (2 ≠ 1) - `have` counts satisfied characters, not copies. Then A at index 10 makes `window[A] = 1` again, equal to its target, so `have` returns to 3.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "active" },
              pointers: [{ name: "left", index: 1 }, { name: "right", index: 10, tone: "mint" }],
              window: { from: 1, to: 10 },
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "A", value: "1", state: "found" },
                { key: "B", value: "2" },
                { key: "C", value: "1", state: "found" },
                { key: "D", value: "2" },
                { key: "E", value: "2" },
                { key: "O", value: "2" },
              ],
            },
            { kind: "calc", label: "window[A] == need[A]", left: "1", op: "=", right: "1", result: "True", verdict: "match", verdictText: "have back to 3" },
          ],
        },
        {
          title: "Shrink the surplus: left 1 → 6",
          body:
            "With `have = 3` the `while` body runs: it records `[1..10]` (length 10), then removes D. D's count 2 → 1 is still ≥ its need (0), so `have` stays 3 and the loop repeats.\n\nO, B and E are also surplus, so `left` walks to 6. Lengths 10, 9, 8, 7, 6 are all recorded - none beats 6. Removing C would finally break it.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "visited" },
              pointers: [{ name: "left", index: 6 }, { name: "right", index: 10, tone: "mint" }],
              window: { from: 6, to: 10 },
              caption: "recorded while shrinking: 10, 9, 8, 7, 6",
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "A", value: "1" },
                { key: "B", value: "1" },
                { key: "C", value: "0", state: "muted" },
                { key: "D", value: "1" },
                { key: "E", value: "1" },
                { key: "O", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "left", value: "6" }, { name: "have", value: "2" }, { name: "best", value: "ADOBEC" }] },
          ],
        },
        {
          title: "right = 12: C again → have = 3",
          body:
            "N at 11 is ignored (not needed). C at 12 brings `window[C]` to 1 = target, so `have` is 3 again and the window `[6..12]` is valid.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"],
              states: { 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "visited", 11: "visited", 12: "active" },
              pointers: [{ name: "left", index: 6 }, { name: "right", index: 12, tone: "mint" }],
              window: { from: 6, to: 12 },
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "A", value: "1" },
                { key: "B", value: "1" },
                { key: "C", value: "1", state: "found" },
                { key: "D", value: "1" },
                { key: "E", value: "1" },
                { key: "N", value: "1" },
                { key: "O", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "have", value: "3", state: "found" }, { name: "required", value: "3" }] },
          ],
        },
        {
          title: "The final shrink: 7 → 6 → 5 → 4",
          body:
            "Recording `[6..12]` gives 7 (no), removing O gives 6 (tie), removing D gives 5 → `EBANC` becomes best, removing E gives 4 → `BANC` becomes best.\n\nRemoving B finally drops `have` to 2, ending the loop with `left = 10`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["A", "D", "O", "B", "E", "C", "O", "D", "E", "B", "A", "N", "C"],
              states: { 9: "found", 10: "found", 11: "found", 12: "found" },
              pointers: [{ name: "best start", index: 9, tone: "mint" }, { name: "right", index: 12 }],
              window: { from: 9, to: 12 },
              caption: "left stopped at 10 after removing B",
            },
            {
              kind: "hash",
              label: "window at [9..12]",
              entries: [
                { key: "A", value: "1" },
                { key: "B", value: "1", state: "found" },
                { key: "C", value: "1" },
                { key: "N", value: "1" },
              ],
            },
            { kind: "calc", left: "window length", op: "=", right: "12 − 9 + 1", result: "4", verdict: "match", verdictText: "4 < 6 → shortest yet" },
            { kind: "vars", items: [{ name: "best", value: "BANC", state: "found" }, { name: "history", value: "6 → 5 → 4" }] },
          ],
        },
        {
          title: "Return BANC",
          body:
            "The string is exhausted. `best = \"BANC\"` is the shortest window covering `ABC`, found in one pass with O(1) work per character.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [{ kind: "answer", label: "return", value: '"BANC"', sub: "O(n) time · O(k) space" }],
        },
      ],
    },
  ],
};
