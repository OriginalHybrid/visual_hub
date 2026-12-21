import type { Lesson } from "../../lib/types";

export const longestSubstringKDistinct: Lesson = {
  question: 340,
  statement:
    "Given a string `s` and an integer `k`, return the length of the longest substring of `s` that contains at most `k` distinct characters. A substring is a contiguous slice of `s` - order matters and characters can repeat inside it.",
  example: {
    input: 's = "eceba", k = 2',
    output: "3",
    explanation: 'The longest valid substring is "ece" - it has 2 distinct characters. Growing it to "eceb" would add a third.',
  },
  tags: ["String", "Sliding Window", "Hash Table"],
  approaches: [
    {
      id: "every-substring",
      name: "Check every substring",
      tagline: "For each start, grow the end while the set of characters stays within k.",
      time: "O(n²)",
      space: "O(min(n, alphabet))",
      pseudocode: [
        "best = 0",
        "for i in range(n):",
        "    seen = set()",
        "    for j in range(i, n):",
        "        seen.add(s[j])",
        "        if len(seen) > k: break",
        "        best = max(best, j - i + 1)",
        "return best",
      ],
      code: `def length_of_longest_substring_k_distinct(s, k):
    best = 0
    for i in range(len(s)):
        seen = set()
        for j in range(i, len(s)):
            seen.add(s[j])
            if len(seen) > k:
                break
            best = max(best, j - i + 1)
    return best`,
      steps: [
        {
          title: "i = 0, j = 0: add 'e'",
          body:
            "Fix a start `i`, then let `j` grow to the right. Every new character joins the set `seen`, and a set counts each character once.\n\nAfter adding `s[0] = 'e'`, `seen = {'e'}`: **1** distinct character, which is at most `k = 2`. The window `[0..0]` is valid, so `best` becomes 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "seen", entries: [{ key: "e", value: "✓", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "distinct", value: "1" },
                { name: "k", value: "2" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "j = 1: add 'c' → 2 distinct",
          body:
            "`seen = {'e', 'c'}` - still at most 2. The window `[0..1]` has length 2, so `best = max(1, 2) = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "e", value: "✓" },
                { key: "c", value: "✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "distinct", value: "2" }, { name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "j = 2: 'e' repeats",
          body:
            "`s[2] = 'e'` is already in the set, so `seen` does not grow: adding a duplicate leaves the distinct count at 2.\n\nThe window is now `'ece'`, length 3 - `best = max(2, 3) = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Why a set is the right tool",
            text: "A set ignores repeats, which is exactly what \"distinct characters\" means. The distinct count is just len(seen).",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "e", value: "✓", state: "active" },
                { key: "c", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "distinct", value: "2" }, { name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "j = 3: add 'b' → 3 distinct",
          body:
            "A third character appears: `seen = {'e', 'c', 'b'}`.\n\nBefore deciding anything, just count: `len(seen) = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "e", value: "✓" },
                { key: "c", value: "✓" },
                { key: "b", value: "✓", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "distinct", value: "3", state: "active" }, { name: "k", value: "2" }] },
          ],
        },
        {
          title: "3 > 2 → break",
          body:
            "Now the check fires: `len(seen) = 3 > k = 2`. Every longer window starting at `i = 0` would still contain these three characters, so the inner loop stops here.\n\n`best` stays 3 - the last valid window was `'ece'`.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "break, not continue",
            text: "Growing the window can only add characters. Once there are too many distinct ones, no longer window from this start can be valid.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
              caption: "window 'eceb' holds 3 distinct characters",
            },
            {
              kind: "calc",
              left: "3",
              op: ">",
              right: "2",
              result: "true",
              verdict: "too-big",
              verdictText: "3 distinct > k = 2 → stop growing",
            },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "i = 1: reset and grow again",
          body:
            "The outer loop moves to `i = 1` and empties `seen`. Growing from there gives `'c'`, `'e'`, `'b'` - 3 distinct at `j = 3`, so it breaks again.\n\nThe longest valid window from `i = 1` is `'ce'` or `'eb'`, length 2: `best` stays 3.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "c", value: "✓" },
                { key: "e", value: "✓" },
                { key: "b", value: "✓" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: ">",
              right: "2",
              result: "true",
              verdict: "too-big",
              verdictText: "break again",
            },
          ],
        },
        {
          title: "No start beats 3 → return",
          body:
            "The remaining starts are shorter suffixes: `i = 2` reaches `'eb'` (2), `i = 3` reaches `'ba'` (2), `i = 4` is `'a'` (1). None beats 3.\n\nEvery start was tried and every window examined - correct, but quadratic.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
              caption: "the winning substring",
            },
            { kind: "answer", label: "return", value: "3", sub: "'ece' · O(n²) time" },
          ],
        },
      ],
    },
    {
      id: "sliding-window",
      name: "Sliding window (dict)",
      tagline: "One window that never restarts: grow right, shrink left only while it holds more than k characters.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "count = {}; left = 0; best = 0",
        "for right, ch in enumerate(s):",
        "    count[ch] = count.get(ch, 0) + 1",
        "    while len(count) > k:",
        "        count[s[left]] -= 1",
        "        if count[s[left]] == 0: del count[s[left]]",
        "        left += 1",
        "    best = max(best, right - left + 1)",
        "return best",
      ],
      code: `def length_of_longest_substring_k_distinct(s, k):
    count = {}
    left, best = 0, 0
    for right, ch in enumerate(s):
        count[ch] = count.get(ch, 0) + 1
        while len(count) > k:
            count[s[left]] -= 1
            if count[s[left]] == 0:
                del count[s[left]]
            left += 1
        best = max(best, right - left + 1)
    return best`,
      steps: [
        {
          title: "right = 0: add 'e'",
          body:
            "Keep **one** window `[left..right]` plus a dictionary `count` of how often each character occurs inside it.\n\nAdd `s[0] = 'e'`: `count = {'e': 1}`, so 1 distinct character. Not more than `k = 2`, so the while loop is skipped and `best = 1`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "count", entries: [{ key: "e", value: "1", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "distinct", value: "1" },
                { name: "k", value: "2" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "right = 1: add 'c'",
          body:
            "`count = {'e': 1, 'c': 1}` - 2 distinct, still within the budget. The window `[0..1]` has length 2, so `best = 2`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "e", value: "1" },
                { key: "c", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "distinct", value: "2" }, { name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "right = 2: 'e' again",
          body:
            "`'e'` is already inside, so its count becomes 2 - but `len(count)` stays 2. The window `'ece'` has length 3: `best = 3`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "e", value: "2", state: "active" },
                { key: "c", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "distinct", value: "2" }, { name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "right = 3: add 'b' → 3 distinct",
          body:
            "A brand new character: `count = {'e': 2, 'c': 1, 'b': 1}`.\n\nCount the keys before deciding anything: **3 distinct**.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "e", value: "2" },
                { key: "c", value: "1" },
                { key: "b", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "distinct", value: "3", state: "active" }, { name: "k", value: "2" }] },
          ],
        },
        {
          title: "3 > 2 → enter the while",
          body:
            "The condition `len(count) > k` is checked with the count we just computed: `3 > 2` is true. The window must shrink from the left until it is valid again.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "compare", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            {
              kind: "calc",
              left: "3",
              op: ">",
              right: "2",
              result: "true",
              verdict: "too-big",
              verdictText: "3 distinct > k = 2 → shrink",
            },
          ],
        },
        {
          title: "Remove 'e': 2 → 1",
          body:
            "Drop the leftmost character: `count['e'] = 2 - 1 = 1`. It is not 0, so `'e'` stays in the dictionary and the distinct count is still 3.\n\n`left` moves to 1, and the while condition is checked again.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "e", value: "1", state: "active" },
                { key: "c", value: "1" },
                { key: "b", value: "1" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
              verdictText: "not 0 · keep 'e' · still 3 distinct",
            },
          ],
        },
        {
          title: "Remove 'c': 1 → 0 → delete",
          body:
            "`count['c'] = 1 - 1 = 0`, so the `del` line removes `'c'` entirely and the distinct count falls to 2.\n\nNow `2 > 2` is false: the window `[2..3] = 'eb'` is valid, length 2. `best` stays 3.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "out", 1: "out", 2: "visited", 3: "visited" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 2, to: 3 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "e", value: "1" },
                { key: "b", value: "1" },
              ],
              emptyHint: "'c' was deleted",
            },
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "0 → del 'c' · distinct 3 → 2",
            },
            { kind: "vars", items: [{ name: "left", value: "2", state: "active" }, { name: "best", value: "3" }] },
          ],
        },
        {
          title: "right = 4: add 'a' → 3 distinct",
          body:
            "The last character: `count = {'e': 1, 'b': 1, 'a': 1}` - 3 distinct again, one over the budget.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 2, to: 4 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "e", value: "1" },
                { key: "b", value: "1" },
                { key: "a", value: "1", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "3",
              op: ">",
              right: "2",
              result: "true",
              verdict: "too-big",
              verdictText: "shrink once more",
            },
          ],
        },
        {
          title: "Shrink once more: drop 'e'",
          body:
            "`count['e'] = 1 - 1 = 0` → `'e'` is deleted, `left` becomes 3, and the window `[3..4] = 'ba'` has length 2.\n\n`best` is still 3 - the `'ece'` window was never beaten.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 2: "out", 3: "visited", 4: "visited" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 3, to: 4 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "b", value: "1" },
                { key: "a", value: "1" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "0 → del 'e'",
            },
            { kind: "vars", items: [{ name: "left", value: "3" }, { name: "distinct", value: "2" }, { name: "best", value: "3" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "Each character enters the window once and leaves it at most once, so the while loop's total work over the whole run is O(n).\n\n`best` is 3.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted" },
              window: { from: 0, to: 2 },
              caption: "the longest valid window",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(k) space" },
          ],
        },
      ],
    },
    {
      id: "no-shrink",
      name: "Window that never shrinks",
      tagline: "Replace the while with an if: the window keeps its best length and slides instead of shrinking.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "if k == 0: return 0",
        "count = {}; left = 0",
        "for right, ch in enumerate(s):",
        "    count[ch] = count.get(ch, 0) + 1",
        "    if len(count) > k:            # if, not while",
        "        count[s[left]] -= 1",
        "        if count[s[left]] == 0: del count[s[left]]",
        "        left += 1",
        "return len(s) - left",
      ],
      code: `def length_of_longest_substring_k_distinct(s, k):
    if k == 0:
        return 0
    count = {}
    left = 0
    for right, ch in enumerate(s):
        count[ch] = count.get(ch, 0) + 1
        if len(count) > k:
            count[s[left]] -= 1
            if count[s[left]] == 0:
                del count[s[left]]
            left += 1
    return len(s) - left`,
      steps: [
        {
          title: "k = 2 - guard skipped",
          body:
            "One edge case first: with `k = 0` no non-empty substring can be valid, so the answer is 0. Here `k = 2`, so we continue.\n\nThe guard also covers strings with at most `k` distinct characters: the window never overflows and the answer is the whole string.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "count", value: "{}" },
                { name: "left", value: "0" },
              ],
            },
          ],
        },
        {
          title: "right = 0: add 'e'",
          body:
            "The window machinery is the same as before: `count = {'e': 1}`, 1 distinct, window `[0..0]` length 1.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "count", entries: [{ key: "e", value: "1", state: "new" }] },
          ],
        },
        {
          title: "right = 1: add 'c'",
          body:
            "`count = {'e': 1, 'c': 1}` - 2 distinct, exactly the budget. The window grows to length 2.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "e", value: "1" },
                { key: "c", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "right = 2: 'e' again - length 3",
          body:
            "`'e'` repeats, so `count = {'e': 2, 'c': 1}` and the distinct count stays 2. The window `[0..2] = 'ece'` is valid with length **3** - the longest valid window so far.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "e", value: "2", state: "active" },
                { key: "c", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "window length", value: "3", state: "found" }] },
          ],
        },
        {
          title: "right = 3: add 'b' → 3 distinct",
          body:
            "A new character: `count = {'e': 2, 'c': 1, 'b': 1}` - **3** distinct. That is one over `k`, so one character must leave.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "e", value: "2" },
                { key: "c", value: "1" },
                { key: "b", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "distinct", value: "3", state: "active" }, { name: "k", value: "2" }] },
          ],
        },
        {
          title: "3 > 2 → drop 'e', just once",
          body:
            "There is no while loop here - only an `if`. `count['e'] = 2 - 1 = 1` and `left` becomes 1.\n\nThe window `[1..3] = 'ceb'` still holds 3 distinct characters! That is deliberate: from now on the window is no longer treated as a valid substring, it is a **ruler**. Its length 3 is the best valid length seen so far, and the `if` keeps it from ever shrinking below that.",
          pseudoLine: 6,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "The invariant",
            text: "After each character, the window length equals the longest valid substring seen so far: either it just grew while valid, or it lost exactly one character and kept its length.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            {
              kind: "calc",
              left: "3",
              op: ">",
              right: "2",
              result: "true",
              verdict: "too-big",
              verdictText: "one removal, not a loop",
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "e", value: "1", state: "active" },
                { key: "c", value: "1" },
                { key: "b", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "left", value: "1" }, { name: "distinct", value: "3" }, { name: "length", value: "3" }] },
          ],
        },
        {
          title: "right = 4: add 'a' → 4 distinct",
          body:
            "The last character pushes the count to `{'e': 1, 'c': 1, 'b': 1, 'a': 1}` - **4** distinct, far over `k`. Still only one removal will happen.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 1, to: 4 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "e", value: "1" },
                { key: "c", value: "1" },
                { key: "b", value: "1" },
                { key: "a", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "distinct", value: "4", state: "active" }] },
          ],
        },
        {
          title: "4 > 2 → drop 'c' → delete",
          body:
            "`count['c'] = 1 - 1 = 0` → deleted, `left` becomes 2. The window `[2..4] = 'eba'` has 3 distinct characters - still invalid - but its length is 3, the record.\n\nWhy is that safe? A valid window longer than 3 ending here would have made the window grow while it was valid, and it never did: the length only ever increases inside a valid window.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 1: "out", 2: "visited", 3: "visited", 4: "visited" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 2, to: 4 },
            },
            {
              kind: "calc",
              left: "4",
              op: ">",
              right: "2",
              result: "true",
              verdict: "too-big",
              verdictText: "remove one",
            },
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "0 → del 'c'",
            },
            { kind: "vars", items: [{ name: "left", value: "2" }, { name: "distinct", value: "3" }, { name: "length", value: "3" }] },
          ],
        },
        {
          title: "Return 5 − 2 = 3",
          body:
            "The window never shrank: once it reached length 3 it stayed there. The final length `len(s) - left = 5 - 2 = 3` is exactly the longest valid substring.\n\nSame O(n) as the while version, with one removal per character instead of a loop.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "out", 1: "out", 2: "visited", 3: "visited", 4: "visited" },
              window: { from: 2, to: 4 },
              caption: "final window (length 3) - not valid, but exactly as long as the best one",
            },
            {
              kind: "calc",
              label: "len(s) − left",
              left: "5",
              op: "−",
              right: "2",
              result: "3",
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(k) space" },
          ],
        },
      ],
    },
  ],
};
