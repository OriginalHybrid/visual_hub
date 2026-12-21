import type { Lesson } from "../../lib/types";

export const longestSubstringAtLeastK: Lesson = {
  question: 395,
  statement:
    "Given a string `s` and an integer `k`, return the length of the longest substring of `s` in which every character appears at least `k` times.",
  example: {
    input: 's = "aaabb", k = 3',
    output: "3",
    explanation:
      'The best substring is "aaa": its only character appears 3 times, and 3 >= k. For "ababbc" with k = 2 the answer is 5 ("ababb" - a appears 2 times and b appears 3).',
  },
  tags: ["String", "Hash Table", "Divide and Conquer", "Sliding Window"],
  approaches: [
    {
      id: "every-substring",
      name: "Check every substring",
      tagline: "For each start, grow the end and recount - keep the longest window whose counts all reach k.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in 0..n-1:",
        "    counts = {}                    # counts inside s[i..j]",
        "    for j in i..n-1:",
        "        counts[s[j]] += 1",
        "        if every count in counts >= k:",
        "            best = max(best, j - i + 1)",
        "return best",
      ],
      code: `def longest_substring(s, k):
    best = 0
    for i in range(len(s)):
        counts = {}
        for j in range(i, len(s)):
            counts[s[j]] = counts.get(s[j], 0) + 1
            if all(c >= k for c in counts.values()):
                best = max(best, j - i + 1)
    return best`,
      steps: [
        {
          title: "Start at i = 0",
          body:
            "A substring is fixed by its two ends. For every start `i`, reset the counts and let `j` grow right, so `s[i..j]` is always exactly one candidate.\n\nAt `i = 0` nothing is counted yet and `best` is 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "counts", entries: [], emptyHint: "no characters counted yet" },
            { kind: "vars", items: [{ name: "best", value: "0" }, { name: "k", value: "3" }] },
          ],
        },
        {
          title: "j = 0: count 'a' → 1",
          body:
            'Extend to `j = 0`: the window is `"a"` and `counts[\'a\']` becomes 1.\n\nWe only record the count here - the decision comes from comparing it with `k`.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 0, tone: "mint" }],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "counts", entries: [{ key: "a", value: "1", state: "new" }] },
            { kind: "vars", items: [{ name: "best", value: "0" }, { name: "k", value: "3" }] },
          ],
        },
        {
          title: "1 >= 3 is false → not valid",
          body:
            'Test every count against `k`: the only count is 1, and `1 >= 3` is false. The window `"a"` is not valid, so `best` is untouched.',
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 0, tone: "mint" }],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "counts", entries: [{ key: "a", value: "1", state: "active" }] },
            {
              kind: "calc",
              left: "1",
              op: ">=",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "a appears too few times",
            },
          ],
        },
        {
          title: "j = 2: 'a' reaches 3",
          body:
            'Keep growing: at `j = 1` the count is 2, at `j = 2` it is 3. The window is `"aaa"` and every count (just `a = 3`) now reaches `k = 3`.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            { kind: "hash", label: "counts", entries: [{ key: "a", value: "3", state: "found" }] },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "best = 2 - 0 + 1 = 3",
          body:
            "The check passed, so record the window length. Compute it first: `j - i + 1 = 2 - 0 + 1 = 3`, then `best = max(0, 3) = 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b"],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "j - i + 1",
              op: "=",
              right: "2 - 0 + 1",
              result: "3",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "j = 3, 4: adding 'b' breaks it",
          body:
            "`b` appears at indexes 3 and 4. After adding them the counts are `a = 3, b = 1`, then `a = 3, b = 2` - and `2 >= 3` is false, so `s[0..4]` is invalid.\n\nEvery longer window starting at 0 contains those `b`s, so `i = 0` is finished.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare", 4: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 4, tone: "mint" }],
              window: { from: 0, to: 4 },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [{ key: "a", value: "3" }, { key: "b", value: "2", state: "active" }],
            },
            {
              kind: "calc",
              left: "2",
              op: ">=",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "b is below k",
            },
          ],
        },
        {
          title: "No better start → return 3",
          body:
            'Starts `i = 1..4` only see suffixes of what we already checked: `"aa"`, `"a"`, `"bb"`, `"b"` - all shorter than 3, and none is valid with `k = 3`. Return `best = 3`.',
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "muted", 4: "muted" },
              window: { from: 0, to: 2 },
            },
            { kind: "answer", label: "return", value: "3", sub: '"aaa" · O(n²) time' },
          ],
        },
      ],
    },
    {
      id: "divide-on-bad-char",
      name: "Split on bad characters",
      tagline: "If a character appears fewer than k times, no valid substring can contain it - cut there and recurse.",
      time: "O(n²) worst case, often O(n)",
      space: "O(n) recursion stack",
      pseudocode: [
        "function solve(s):",
        "    if len(s) < k: return 0",
        "    counts = count every character in s",
        "    for ch, cnt in counts:",
        "        if cnt < k:                    # ch can never be inside a valid substring",
        "            parts = s.split(ch)        # so every valid substring avoids ch",
        "            return max(solve(p) for p in parts)",
        "    return len(s)                      # every character appears at least k times",
      ],
      code: `def longest_substring(s, k):
    if len(s) < k:
        return 0
    counts = {}
    for ch in s:
        counts[ch] = counts.get(ch, 0) + 1
    for ch, cnt in counts.items():
        if cnt < k:
            parts = s.split(ch)
            return max(longest_substring(p, k) for p in parts)
    return len(s)`,
      steps: [
        {
          title: 'Call solve("aaabb")',
          body:
            "Key observation: a character that appears fewer than `k` times can never be part of a valid substring. It is a wall - split on it and solve each piece on its own.\n\nStart with the whole string and `k = 3`.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b"],
              window: { from: 0, to: 4 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: 'solve("aaabb")', args: "range 0..5", state: "active" }],
            },
            { kind: "vars", items: [{ name: "k", value: "3" }] },
          ],
        },
        {
          title: "Count: a = 3, b = 2",
          body:
            "Count every character in the current piece: `a` appears 3 times and `b` appears 2 times.\n\nThese counts are the input to the next decision - nothing has been split yet.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [{ key: "a", value: "3" }, { key: "b", value: "2" }],
            },
          ],
        },
        {
          title: "b = 2 < 3 → split on b",
          body:
            "Scan the counts: `a = 3 >= 3` is fine, but `b = 2 < 3`. Compute the comparison before acting on it.\n\nBecause no valid substring may contain `b`, cut the string at every `b`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "out", 4: "out" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [{ key: "a", value: "3" }, { key: "b", value: "2", state: "found" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "<",
              right: "3",
              result: "True",
              verdict: "too-small",
              verdictText: "b can never be in a valid substring",
            },
          ],
        },
        {
          title: "Three parts: 'aaa', '', ''",
          body:
            '`"aaabb".split("b")` gives `["aaa", "", ""]`. Empty pieces contribute 0, so all the real work is in `"aaa"`.\n\nEach piece is solved independently - the call stack keeps the outer call waiting.',
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              label: "parts",
              items: [
                { name: "part 1", value: '"aaa"' },
                { name: "part 2", value: '""' },
                { name: "part 3", value: '""' },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'solve("aaa")', args: "range 0..3", state: "active" },
                { name: 'solve("aaabb")', args: "waiting on pieces", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: 'solve("aaa") → 3',
          body:
            'Inside `"aaa"` the counts are `a = 3` - no character is below `k`, so the whole piece is valid. Return its length, `3`.',
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: 'solve("aaa")',
              chars: true,
              values: ["a", "a", "a"],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            { kind: "hash", label: "counts", entries: [{ key: "a", value: "3", state: "found" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'solve("aaa")', args: "returns 3", state: "returning" },
                { name: 'solve("aaabb")', args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "max(3, 0, 0) = 3",
          body:
            "The pieces return 3, 0 and 0. The outer call returns their maximum: **3**.\n\nEvery bad character permanently splits the search, so a character is counted only inside its own piece - much cheaper than rechecking every substring.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              label: "piece results",
              items: [
                { name: 'solve("aaa")', value: "3", state: "found" },
                { name: 'solve("")', value: "0" },
                { name: 'solve("")', value: "0" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: '"aaa"' },
          ],
        },
      ],
    },
    {
      id: "window-by-distinct",
      name: "Window per distinct count",
      tagline: "Fix how many distinct characters the window may hold, then slide - when all of them reach k, the window is valid.",
      time: "O(26n) = O(n)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for d in 1..distinct(s):                 # allowed distinct characters",
        "    counts, left, good = {}, 0, 0",
        "    for right, ch in enumerate(s):",
        "        counts[ch] += 1",
        "        if counts[ch] == k: good += 1",
        "        while len(counts) > d:",
        "            old = s[left]",
        "            if counts[old] == k: good -= 1",
        "            counts[old] -= 1",
        "            if counts[old] == 0: drop old",
        "            left += 1",
        "        if good == len(counts):",
        "            best = max(best, right - left + 1)",
        "return best",
      ],
      code: `def longest_substring(s, k):
    best = 0
    for d in range(1, len(set(s)) + 1):
        counts, left, good = {}, 0, 0
        for right, ch in enumerate(s):
            counts[ch] = counts.get(ch, 0) + 1
            if counts[ch] == k:
                good += 1
            while len(counts) > d:
                old = s[left]
                if counts[old] == k:
                    good -= 1
                counts[old] -= 1
                if counts[old] == 0:
                    del counts[old]
                left += 1
            if good == len(counts):
                best = max(best, right - left + 1)
    return best`,
      steps: [
        {
          title: "d = 1: at most one distinct char",
          body:
            "Demanding “every count >= k” directly is awkward: adding a character can silently break the window. Fix one more thing - the number of distinct characters `d`. For each `d`, slide a window holding at most `d` distinct characters and track `good` = how many of them already reach `k`.\n\nStart with `d = 1`: empty counts, `left = 0`, `good = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b"],
              pointers: [{ name: "left", index: 0 }],
            },
            { kind: "hash", label: "counts", entries: [], emptyHint: "window is empty" },
            {
              kind: "vars",
              items: [{ name: "d", value: "1" }, { name: "good", value: "0" }, { name: "best", value: "0" }],
            },
          ],
        },
        {
          title: "right = 2: 'a' reaches k → good = 1",
          body:
            "Add `a` at right = 0, 1, 2: its count goes 1 → 2 → 3. Exactly when it hits `k = 3`, the character becomes good and `good` rises to 1.\n\nThe window `\"aaa\"` holds 1 distinct character, and 1 of them is good.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            { kind: "hash", label: "counts", entries: [{ key: "a", value: "3", state: "new" }] },
            {
              kind: "vars",
              items: [{ name: "d", value: "1" }, { name: "good", value: "1", state: "found" }],
            },
          ],
        },
        {
          title: "good == distinct → best = 3",
          body:
            "Every distinct character in the window is good: `good = 1` and `len(counts) = 1`. Compute the length `right - left + 1 = 2 - 0 + 1 = 3`, then store it.\n\nThe check must be equality - a window with a bad character (`good < distinct`) is not valid even when `good > 0`.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b"],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "right - left + 1",
              op: "=",
              right: "2 - 0 + 1",
              result: "3",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "right = 3: 2 distinct > d → shrink",
          body:
            "Adding `b` makes `len(counts) = 2`, more than `d = 1`. Shrink from the left: `a` has count 3 = k, so `good` drops to 0; the count then falls 2 → 1 → 0 and `a` is deleted. `left` ends at 3.\n\nThe window is `\"b\"`: `good = 0` is not equal to 1, so `best` is unchanged.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b"],
              states: { 0: "out", 1: "out", 2: "out", 3: "active" },
              pointers: [{ name: "left", index: 3 }, { name: "right", index: 3, tone: "mint" }],
              window: { from: 3, to: 3 },
            },
            { kind: "hash", label: "counts", entries: [{ key: "b", value: "1" }] },
            {
              kind: "calc",
              left: "2",
              op: ">",
              right: "1",
              result: "True",
              verdict: "too-big",
              verdictText: "too many distinct → drop s[left]",
            },
            { kind: "vars", items: [{ name: "good", value: "0" }, { name: "left", value: "3" }] },
          ],
        },
        {
          title: "right = 4: 'bb' is still not valid",
          body:
            "`b` grows to 2. The window has 1 distinct character, but `b = 2 < k`, so `good = 0` and `0 != 1`.\n\n`d = 1` is done: its best window was `\"aaa\"` with length 3.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b"],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "left", index: 3 }, { name: "right", index: 4, tone: "mint" }],
              window: { from: 3, to: 4 },
            },
            { kind: "hash", label: "counts", entries: [{ key: "b", value: "2", state: "active" }] },
            { kind: "calc", left: "0", op: "==", right: "1", result: "False" },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "d = 2: the whole string, checked",
          body:
            "Now allow 2 distinct characters. No shrink ever happens, so the final window is all of `\"aaabb\"`: `a = 3` is good, `b = 2` is not → `good = 1` while there are 2 distinct characters.\n\n`1 == 2` is false, so `best` stays 3. A valid window needs *every* distinct character to reach `k`.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "a", "b", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "active", 4: "active" },
              window: { from: 0, to: 4 },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "a", value: "3", state: "found" },
                { key: "b", value: "2", state: "active" },
              ],
            },
            { kind: "calc", left: "1", op: "==", right: "2", result: "False" },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "All `d` values are exhausted and no window beat 3. For a fixed `d` the window only moves forward, so each pass is O(n) and the total is O(26·n) = **O(n)**.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [{ kind: "answer", label: "return", value: "3", sub: '"aaa" · O(26n) time' }],
        },
      ],
    },
  ],
};
