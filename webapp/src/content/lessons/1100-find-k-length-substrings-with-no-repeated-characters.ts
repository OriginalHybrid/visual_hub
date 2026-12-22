import type { Lesson } from "../../lib/types";

const S_CHARS = ["h", "a", "v", "e", "f", "u", "n", "o", "n", "l", "e", "e", "t", "c", "o", "d", "e"];

export const findKLengthSubstrings: Lesson = {
  question: 1100,
  statement:
    "Given a string `s` and an integer `k`, return how many substrings of length exactly `k` contain no repeated characters. Substrings starting at different positions count separately, even when they look the same.",
  example: {
    input: 's = "havefunonleetcode", k = 5',
    output: "6",
    explanation: "The windows starting at 0, 1, 2, 3, 11 and 12 are repeat-free - 6 in total.",
  },
  tags: ["String", "Sliding Window", "Hash Table"],
  approaches: [
    {
      id: "check-every-window",
      name: "Check every window",
      tagline: "Cut out each length-k window and count it only if its set of characters kept all k of them.",
      time: "O(n·k)",
      space: "O(k)",
      pseudocode: [
        "count = 0",
        "for start from 0 to len(s) - k:",
        "    window = s[start : start + k]",
        "    if len(set(window)) == k:",
        "        count += 1",
        "return count",
      ],
      code: `def num_k_len_substr_no_repeats(s, k):
    count = 0
    for start in range(len(s) - k + 1):
        window = s[start:start + k]
        if len(set(window)) == k:
            count += 1
    return count`,
      steps: [
        {
          title: "13 windows to check",
          body:
            "A length-k substring is fixed by its start index, so there are `len(s) - k + 1 = 17 - 5 + 1 = 13` windows: starts 0 through 12.\n\nThe literal plan: cut each window out, build its set of characters, and count it only if the set kept all 5 characters.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              window: { from: 0, to: 4 },
              caption: "the first window covers indices 0..4",
            },
            {
              kind: "vars",
              items: [
                { name: "len(s)", value: "17" },
                { name: "k", value: "5" },
                { name: "windows", value: "13" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Window 0: havef",
          body:
            "`start = 0` cuts `s[0:5]` = `\"havef\"`. Put the characters in a set: h, a, v, e, f - nothing collides, so the set holds 5 entries.\n\nBuilding the set is the computation; the comparison with `k` comes next.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
              pointers: [{ name: "start", index: 0 }],
              window: { from: 0, to: 4 },
            },
            {
              kind: "hash",
              label: "set(window)",
              entries: [
                { key: "h", value: "✓" },
                { key: "a", value: "✓" },
                { key: "v", value: "✓" },
                { key: "e", value: "✓" },
                { key: "f", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "window", value: '"havef"' }, { name: "distinct", value: "5" }] },
          ],
        },
        {
          title: "5 distinct == k → count = 1",
          body:
            "Compare the set size with `k`: `5 == 5` is true, so the counter increments to 1.\n\nThis is the first valid window.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              pointers: [{ name: "start", index: 0, tone: "mint" }],
              window: { from: 0, to: 4 },
            },
            {
              kind: "hash",
              label: "set(window)",
              entries: [
                { key: "h", value: "✓", state: "found" },
                { key: "a", value: "✓", state: "found" },
                { key: "v", value: "✓", state: "found" },
                { key: "e", value: "✓", state: "found" },
                { key: "f", value: "✓", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "5",
              op: "==",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "all 5 characters distinct",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Starts 1-3 also pass",
          body:
            "Shifting one cell right drops one character and adds one: `avefu`, `vefun`, `efuno` - each still has 5 distinct characters. Each one increments `count`, so after start 3 the counter is 4.\n\nThe array shows the last of them, start 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 3: "active", 4: "active", 5: "active", 6: "active", 7: "active" },
              pointers: [{ name: "start", index: 3 }],
              window: { from: 3, to: 7 },
            },
            {
              kind: "hash",
              label: "set(window)",
              entries: [
                { key: "e", value: "✓" },
                { key: "f", value: "✓" },
                { key: "u", value: "✓" },
                { key: "n", value: "✓" },
                { key: "o", value: "✓" },
              ],
            },
            {
              kind: "calc",
              left: "5",
              op: "==",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "start 3 is repeat-free too",
            },
            { kind: "vars", items: [{ name: "start", value: "3" }, { name: "count", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Start 4: funon repeats n",
          body:
            "`s[4:9]` = `\"funon\"`. The character n sits at index 6 and again at index 8 - both are highlighted. A set stores n only once, so it has 4 entries.\n\n`4 == 5` is false: no repeat-free window here, `count` stays 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 4: "active", 5: "active", 6: "compare", 7: "active", 8: "compare" },
              pointers: [{ name: "start", index: 4 }],
              window: { from: 4, to: 8 },
              connectors: [{ from: 6, to: 8, label: "n again", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "set(window)",
              entries: [
                { key: "f", value: "✓" },
                { key: "u", value: "✓" },
                { key: "n", value: "already here", state: "found" },
                { key: "o", value: "✓" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "==",
              right: "5",
              result: "False",
              verdict: "too-small",
              verdictText: "4 < 5 → a character repeated",
            },
            { kind: "vars", items: [{ name: "count", value: "4" }] },
          ],
        },
        {
          title: "Starts 5-10 fail as well",
          body:
            "Six more windows: starts 5-6 repeat n again (indices 6 and 8), and starts 7-10 all contain e twice (indices 10 and 11). Every set falls short of 5, so `count` does not move.\n\nThe widget shows start 8, `\"nleet\"`: n, l, e, t - 4 distinct.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 8: "active", 9: "active", 10: "compare", 11: "compare", 12: "active" },
              pointers: [{ name: "start", index: 8 }],
              window: { from: 8, to: 12 },
              connectors: [{ from: 10, to: 11, label: "e again", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "set(window)",
              entries: [
                { key: "n", value: "✓" },
                { key: "l", value: "✓" },
                { key: "e", value: "already here", state: "found" },
                { key: "t", value: "✓" },
              ],
            },
            {
              kind: "calc",
              left: "4",
              op: "==",
              right: "5",
              result: "False",
              verdict: "too-small",
              verdictText: "4 < 5 → not counted",
            },
            { kind: "vars", items: [{ name: "count", value: "4" }] },
          ],
        },
        {
          title: "Start 11: etcode passes",
          body:
            "`s[11:16]` = `\"etcode\"`: e, t, c, o, d - five different characters. `5 == 5` is true, so `count` becomes 5.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 11: "active", 12: "active", 13: "active", 14: "active", 15: "active" },
              pointers: [{ name: "start", index: 11 }],
              window: { from: 11, to: 15 },
            },
            {
              kind: "hash",
              label: "set(window)",
              entries: [
                { key: "e", value: "✓" },
                { key: "t", value: "✓" },
                { key: "c", value: "✓" },
                { key: "o", value: "✓" },
                { key: "d", value: "✓" },
              ],
            },
            {
              kind: "calc",
              left: "5",
              op: "==",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "5 distinct characters",
            },
            { kind: "vars", items: [{ name: "count", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Start 12: tcode passes",
          body:
            "The last window is `s[12:17]` = `\"tcode\"` - again 5 distinct characters. `count` reaches 6.\n\nNo window is left.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 12: "active", 13: "active", 14: "active", 15: "active", 16: "active" },
              pointers: [{ name: "start", index: 12 }],
              window: { from: 12, to: 16 },
            },
            {
              kind: "hash",
              label: "set(window)",
              entries: [
                { key: "t", value: "✓" },
                { key: "c", value: "✓" },
                { key: "o", value: "✓" },
                { key: "d", value: "✓" },
                { key: "e", value: "✓" },
              ],
            },
            {
              kind: "calc",
              left: "5",
              op: "==",
              right: "5",
              result: "True",
              verdict: "match",
              verdictText: "last window is valid",
            },
            { kind: "vars", items: [{ name: "count", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Return 6",
          body:
            "All 13 windows were checked: 6 were repeat-free, 7 contained a repeat. Return `count = 6`.\n\nEach window rebuilds a set of up to k characters, so the cost is O(n·k) - fine for small inputs, wasteful for long ones.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "six repeat-free windows of length 5" }],
        },
      ],
    },
    {
      id: "sliding-window-set",
      name: "Sliding window (set)",
      tagline: "Keep one repeat-free window, shrink it only on a collision, and count whenever it is at least k long.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "count, left = 0, 0",
        "window = set()",
        "for right, ch in enumerate(s):",
        "    while ch in window:",
        "        window.remove(s[left])",
        "        left += 1",
        "    window.add(ch)",
        "    if right - left + 1 >= k:",
        "        count += 1",
        "return count",
      ],
      code: `def num_k_len_substr_no_repeats(s, k):
    count, left = 0, 0
    window = set()
    for right, ch in enumerate(s):
        while ch in window:
            window.remove(s[left])
            left += 1
        window.add(ch)
        if right - left + 1 >= k:
            count += 1
    return count`,
      steps: [
        {
          title: "One window instead of thirteen",
          body:
            "Keep a single growing window `[left..right]` that never contains a repeat. When a new character collides, shrink from the left until it is gone.\n\nWhy counting works: if the longest repeat-free window ending at `right` has length ≥ k, then exactly one k-length window ending there is repeat-free - so a single count per `right` is correct.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "window", entries: [], emptyHint: "no characters yet" },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "right = 4: window havef → count 1",
          body:
            "The first five characters are all new, so they enter one by one: the window is `\"havef\"`, length `4 - 0 + 1 = 5`.\n\n`5 >= k` is true, so `count` becomes 1.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "h", value: "✓" },
                { key: "a", value: "✓" },
                { key: "v", value: "✓" },
                { key: "e", value: "✓" },
                { key: "f", value: "✓" },
              ],
            },
            {
              kind: "calc",
              label: "right - left + 1",
              left: "4",
              op: "−",
              right: "0",
              result: "5",
              verdict: "match",
              verdictText: "5 >= k → count",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "right = 7: length 8 → count 4",
          body:
            "Three more characters - u, n, o - extend the window with no repeats: length `7 - 0 + 1 = 8`.\n\nRights 5, 6 and 7 each satisfied `length >= 5`, so `count` climbed 1 → 2 → 3 → 4.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 7, tone: "mint" },
              ],
              window: { from: 0, to: 7 },
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "h", value: "✓" },
                { key: "a", value: "✓" },
                { key: "v", value: "✓" },
                { key: "e", value: "✓" },
                { key: "f", value: "✓" },
                { key: "u", value: "✓" },
                { key: "n", value: "✓" },
                { key: "o", value: "✓" },
              ],
            },
            {
              kind: "calc",
              label: "right - left + 1",
              left: "7",
              op: "−",
              right: "0",
              result: "8",
              verdict: "match",
              verdictText: "8 >= 5 → count",
            },
            { kind: "vars", items: [{ name: "count", value: "4", state: "found" }] },
          ],
        },
        {
          title: "right = 8: n repeats → shrink",
          body:
            "`s[8] = 'n'` is already in the window - it was added at index 6, and both n cells are highlighted. The `while` loop removes characters from the left until n is gone: h, a, v, e, f, u, n - seven removals - so `left` walks 0 → 7.\n\nOnly then can the new n be added.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 6: "compare", 8: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 8, tone: "mint" },
              ],
              window: { from: 0, to: 7 },
              connectors: [{ from: 6, to: 8, label: "n is inside", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "h", value: "✓" },
                { key: "a", value: "✓" },
                { key: "v", value: "✓" },
                { key: "e", value: "✓" },
                { key: "f", value: "✓" },
                { key: "u", value: "✓" },
                { key: "n", value: "collision!", state: "found" },
                { key: "o", value: "✓" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0 → 7" },
                { name: "removed", value: "h a v e f u n" },
              ],
            },
          ],
        },
        {
          title: "After the shrink: on, length 2",
          body:
            "With `left = 7` the window is just `{o}`, then n is added: `\"on\"`, length `8 - 7 + 1 = 2`.\n\n`2 >= 5` is false, so nothing is counted.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "out", 7: "visited", 8: "active" },
              pointers: [
                { name: "left", index: 7 },
                { name: "right", index: 8, tone: "mint" },
              ],
              window: { from: 7, to: 8 },
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "o", value: "✓" },
                { key: "n", value: "✓", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "right - left + 1",
              left: "8",
              op: "−",
              right: "7",
              result: "2",
              verdict: "too-small",
              verdictText: "2 < 5 → no count",
            },
            { kind: "vars", items: [{ name: "count", value: "4" }] },
          ],
        },
        {
          title: "right = 9, 10: length 4, no count",
          body:
            "l and e are new, so the window grows to `\"onle\"`: length `10 - 7 + 1 = 4`.\n\nStill below k - `count` stays 4.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "out", 7: "visited", 8: "visited", 9: "visited", 10: "active" },
              pointers: [
                { name: "left", index: 7 },
                { name: "right", index: 10, tone: "mint" },
              ],
              window: { from: 7, to: 10 },
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "o", value: "✓" },
                { key: "n", value: "✓" },
                { key: "l", value: "✓" },
                { key: "e", value: "✓" },
              ],
            },
            {
              kind: "calc",
              label: "right - left + 1",
              left: "10",
              op: "−",
              right: "7",
              result: "4",
              verdict: "too-small",
              verdictText: "4 < 5 → no count",
            },
            { kind: "vars", items: [{ name: "count", value: "4" }] },
          ],
        },
        {
          title: "right = 11: e repeats → shrink to 11",
          body:
            "`s[11] = 'e'` collides with the e at index 10. Remove o, n, l, e - four removals - so `left` moves 7 → 11. Then add the new e: the window is `{e}`, length 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 10: "compare", 11: "compare" },
              pointers: [
                { name: "left", index: 7 },
                { name: "right", index: 11, tone: "mint" },
              ],
              window: { from: 7, to: 10 },
              connectors: [{ from: 10, to: 11, label: "e is inside", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "o", value: "✓" },
                { key: "n", value: "✓" },
                { key: "l", value: "✓" },
                { key: "e", value: "collision!", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "7 → 11" },
                { name: "removed", value: "o n l e" },
                { name: "window after", value: "{e}" },
              ],
            },
          ],
        },
        {
          title: "right = 15: etcod → count 5",
          body:
            "Rights 12-15 add t, c, o, d one at a time - the old o at index 7 is outside the window, so it is not a repeat. Window `\"etcod\"`, length `15 - 11 + 1 = 5`.\n\n`5 >= 5` is true, so `count` becomes 5.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "out", 7: "out", 8: "out", 9: "out", 10: "out", 11: "visited", 12: "visited", 13: "visited", 14: "visited", 15: "active" },
              pointers: [
                { name: "left", index: 11 },
                { name: "right", index: 15, tone: "mint" },
              ],
              window: { from: 11, to: 15 },
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "e", value: "✓" },
                { key: "t", value: "✓" },
                { key: "c", value: "✓" },
                { key: "o", value: "✓" },
                { key: "d", value: "✓" },
              ],
            },
            {
              kind: "calc",
              label: "right - left + 1",
              left: "15",
              op: "−",
              right: "11",
              result: "5",
              verdict: "match",
              verdictText: "5 >= k → count",
            },
            { kind: "vars", items: [{ name: "count", value: "5", state: "found" }] },
          ],
        },
        {
          title: "right = 16: swap e for e → count 6",
          body:
            "The last e collides with the e at index 11. Remove that one (`left` 11 → 12) and add the new e at 16: the window is `\"tcode\"`, length `16 - 12 + 1 = 5`.\n\n`5 >= 5` is true, so `count` reaches 6.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 11: "out", 12: "visited", 13: "visited", 14: "visited", 15: "visited", 16: "active" },
              pointers: [
                { name: "left", index: 12 },
                { name: "right", index: 16, tone: "mint" },
              ],
              window: { from: 12, to: 16 },
              connectors: [{ from: 11, to: 16, label: "same e", tone: "muted" }],
            },
            {
              kind: "hash",
              label: "window",
              entries: [
                { key: "t", value: "✓" },
                { key: "c", value: "✓" },
                { key: "o", value: "✓" },
                { key: "d", value: "✓" },
                { key: "e", value: "✓", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "right - left + 1",
              left: "16",
              op: "−",
              right: "12",
              result: "5",
              verdict: "match",
              verdictText: "5 >= k → count",
            },
            { kind: "vars", items: [{ name: "count", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Return 6",
          body:
            "The scan is over and `count = 6`.\n\nEach character enters the window once and leaves it at most once, so the total work is O(n) - a huge improvement over re-checking every window.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "O(n) time · O(k) space" }],
        },
      ],
    },
    {
      id: "last-index-jump",
      name: "Last-index jump",
      tagline: "Remember where each character was last seen and jump left straight past the duplicate.",
      time: "O(n)",
      space: "O(min(n, alphabet))",
      pseudocode: [
        "count, left = 0, 0",
        "last = {}                    # char -> last index",
        "for right, ch in enumerate(s):",
        "    if ch in last and last[ch] >= left:",
        "        left = last[ch] + 1",
        "    last[ch] = right",
        "    if right - left + 1 >= k:",
        "        count += 1",
        "return count",
      ],
      code: `def num_k_len_substr_no_repeats(s, k):
    count, left = 0, 0
    last = {}
    for right, ch in enumerate(s):
        if ch in last and last[ch] >= left:
            left = last[ch] + 1
        last[ch] = right
        if right - left + 1 >= k:
            count += 1
    return count`,
      steps: [
        {
          title: "Remember the last index of each character",
          body:
            "The set version removes characters one at a time. This version asks a sharper question: *where was this character last seen?* Then `left` jumps right past it in one move.\n\n`last` maps character → last index seen. It starts empty.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              pointers: [{ name: "right", index: 0, tone: "mint" }],
            },
            { kind: "hash", label: "last", entries: [], emptyHint: "nothing seen yet" },
            { kind: "vars", items: [{ name: "left", value: "0" }, { name: "count", value: "0" }] },
          ],
        },
        {
          title: "right = 4: length 5 → count 1",
          body:
            "The first five characters are all new, so no jump happens and the window is `\"havef\"`, length `4 - 0 + 1 = 5`.\n\n`5 >= k` is true → `count = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 0, to: 4 },
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "h", value: "0" },
                { key: "a", value: "1" },
                { key: "v", value: "2" },
                { key: "e", value: "3" },
                { key: "f", value: "4" },
              ],
            },
            {
              kind: "calc",
              label: "right - left + 1",
              left: "4",
              op: "−",
              right: "0",
              result: "5",
              verdict: "match",
              verdictText: "5 >= k → count",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "right = 7: length 8 → count 4",
          body:
            "u, n and o extend the window: length `7 - 0 + 1 = 8`. Rights 5-7 each crossed the threshold, so `count` becomes 4.\n\n`last` now holds 8 characters.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 7, tone: "mint" },
              ],
              window: { from: 0, to: 7 },
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "h", value: "0" },
                { key: "a", value: "1" },
                { key: "v", value: "2" },
                { key: "e", value: "3" },
                { key: "f", value: "4" },
                { key: "u", value: "5" },
                { key: "n", value: "6" },
                { key: "o", value: "7" },
              ],
            },
            {
              kind: "calc",
              label: "right - left + 1",
              left: "7",
              op: "−",
              right: "0",
              result: "8",
              verdict: "match",
              verdictText: "8 >= k → count",
            },
            { kind: "vars", items: [{ name: "count", value: "4", state: "found" }] },
          ],
        },
        {
          title: "right = 8: n was last seen at 6",
          body:
            "`s[8] = 'n'` and `last['n'] = 6` - the old n at index 6 is highlighted next to the new one.\n\nBefore acting, compare: is `6 >= left = 0`? Yes - the old n is still inside the window, so it must be jumped over.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 6: "found", 8: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 8, tone: "mint" },
              ],
              connectors: [{ from: 6, to: 8, label: "n again", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "h", value: "0" },
                { key: "a", value: "1" },
                { key: "v", value: "2" },
                { key: "e", value: "3" },
                { key: "f", value: "4" },
                { key: "u", value: "5" },
                { key: "n", value: "6", state: "found" },
                { key: "o", value: "7" },
              ],
            },
            {
              kind: "calc",
              left: "6",
              op: "≥",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "last['n'] is inside the window",
            },
          ],
        },
        {
          title: "Jump: left = 6 + 1 = 7",
          body:
            "Assign `left = last['n'] + 1 = 7`. The window is now `[7..8]` = `\"on\"`, length `8 - 7 + 1 = 2`.\n\n`2 >= 5` is false, so nothing is counted. One jump replaced seven removals.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "left = last['n'] + 1",
              left: "6",
              op: "+",
              right: "1",
              result: "7",
              verdict: "match",
              verdictText: "jump just past the old n",
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "out", 7: "visited", 8: "active" },
              pointers: [
                { name: "left", index: 7 },
                { name: "right", index: 8, tone: "mint" },
              ],
              window: { from: 7, to: 8 },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "7", state: "active" },
                { name: "length", value: "2" },
                { name: "count", value: "4" },
              ],
            },
          ],
        },
        {
          title: "right = 10: old e is outside → no jump",
          body:
            "`last['e'] = 3`, but `left` is already 7. Compare: `3 >= 7` is false - that e was left behind long ago, so it must not drag `left` backwards.\n\nThe window becomes `\"onle\"`, length 4: still below k, no count.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 3: "out", 7: "visited", 8: "visited", 9: "visited", 10: "active" },
              pointers: [
                { name: "left", index: 7 },
                { name: "right", index: 10, tone: "mint" },
              ],
              window: { from: 7, to: 10 },
              connectors: [{ from: 3, to: 10, label: "stale e", tone: "muted" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "≥",
              right: "7",
              result: "False",
              verdict: "too-small",
              verdictText: "3 < 7 → keep left",
            },
            {
              kind: "vars",
              items: [
                { name: "last['e']", value: "10", state: "new" },
                { name: "length", value: "4" },
                { name: "count", value: "4" },
              ],
            },
          ],
        },
        {
          title: "right = 11: e at 10 is inside → left = 11",
          body:
            "The next e: `last['e'] = 10` and `10 >= 7` is true, so `left = 10 + 1 = 11`.\n\nThe window collapses to `\"e\"`, length 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "left = last['e'] + 1",
              left: "10",
              op: "+",
              right: "1",
              result: "11",
              verdict: "match",
              verdictText: "jump past the e at 10",
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 10: "out", 11: "active" },
              pointers: [
                { name: "left", index: 11 },
                { name: "right", index: 11, tone: "mint" },
              ],
              window: { from: 11, to: 11 },
            },
            { kind: "vars", items: [{ name: "length", value: "1" }, { name: "count", value: "4" }] },
          ],
        },
        {
          title: "right = 15: length 5 → count 5",
          body:
            "t, c, o, d arrive with no collisions (the o at 7 is stale), so the window is `[11..15]` = `\"etcod\"`, length 5.\n\n`5 >= k` → `count = 5`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "out", 7: "out", 8: "out", 9: "out", 10: "out", 11: "visited", 12: "visited", 13: "visited", 14: "visited", 15: "active" },
              pointers: [
                { name: "left", index: 11 },
                { name: "right", index: 15, tone: "mint" },
              ],
              window: { from: 11, to: 15 },
            },
            {
              kind: "calc",
              label: "right - left + 1",
              left: "15",
              op: "−",
              right: "11",
              result: "5",
              verdict: "match",
              verdictText: "5 >= k → count",
            },
            { kind: "vars", items: [{ name: "count", value: "5", state: "found" }] },
          ],
        },
        {
          title: "right = 16: e at 11 is inside → left = 12",
          body:
            "The final e: `last['e'] = 11` and `11 >= 11` is true, so `left = 11 + 1 = 12`.\n\nThe window becomes `[12..16]` = `\"tcode\"`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "left = last['e'] + 1",
              left: "11",
              op: "+",
              right: "1",
              result: "12",
              verdict: "match",
              verdictText: "jump past the e at 11",
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: S_CHARS,
              states: { 11: "out", 12: "visited", 13: "visited", 14: "visited", 15: "visited", 16: "active" },
              pointers: [
                { name: "left", index: 12 },
                { name: "right", index: 16, tone: "mint" },
              ],
              window: { from: 12, to: 16 },
            },
          ],
        },
        {
          title: "Length 5 again → count 6",
          body:
            "`16 - 12 + 1 = 5`, so the last window also counts: `count` becomes 6.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "right - left + 1",
              left: "16",
              op: "−",
              right: "12",
              result: "5",
              verdict: "match",
              verdictText: "5 >= k → count",
            },
            { kind: "vars", items: [{ name: "count", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Return 6",
          body:
            "Every character is processed once and each jump is O(1) - the whole scan is O(n) with no per-character removals.\n\nThe extra `last` map is bounded by the alphabet size (or n), so space is O(min(n, alphabet)).",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "O(n) time · O(min(n, alphabet)) space" }],
        },
      ],
    },
  ],
};
