import type { Lesson } from "../../lib/types";

export const longestSubstring: Lesson = {
  question: 3,
  statement:
    "Given a string `s`, find the length of the longest substring without repeating characters. A substring is a contiguous piece of the string - order matters and characters may not repeat inside it.",
  example: {
    input: 's = "abcabcbb"',
    output: "3",
    explanation: 'The longest such substrings are "abc" (and later "bca", "cab"), all length 3.',
  },
  tags: ["String", "Sliding Window", "Hash Table"],
  approaches: [
    {
      id: "every-substring",
      name: "Check every substring",
      tagline: "For each start, grow right until a character repeats. Keep the best length.",
      time: "O(n²)",
      space: "O(min(n, alphabet))",
      pseudocode: [
        "best = 0",
        "for i in 0..n-1:",
        "    seen = set()",
        "    for j in i..n-1:",
        "        if s[j] in seen: break",
        "        seen.add(s[j])",
        "        best = max(best, j - i + 1)",
        "return best",
      ],
      code: `def length_of_longest_substring(s):
    best = 0
    for i in range(len(s)):
        seen = set()
        for j in range(i, len(s)):
            if s[j] in seen:
                break
            seen.add(s[j])
            best = max(best, j - i + 1)
    return best`,
      steps: [
        {
          title: 'Start i = 0, window "a"',
          body:
            "The naive idea: every substring starts somewhere. Fix `i`, then push `j` right as long as characters stay unique.\n\nAt `i = 0` we add `s[0] = 'a'`: the window is `[0..0]`, length 1.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c", "b", "b"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "seen", entries: [{ key: "a", value: "✓" }] },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: 'Add "b" and "c" → length 3',
          body:
            "No repeats yet, so the window keeps growing: `abc`, length 3. `best` becomes 3.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c", "b", "b"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            { kind: "hash", label: "seen", entries: [{ key: "a", value: "✓" }, { key: "b", value: "✓" }, { key: "c", value: "✓" }] },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: 'Next is "a" - already in the window → stop',
          body:
            "`s[3] = 'a'` is already inside, so no longer substring can start at 0. Break the inner loop and move `i` to 1.\n\nRepeats for every start - and no later start can do better than 3 here, so `best` stays 3.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "The cost",
            text: "Each start rescans overlapping characters. On \"aaaaaa…\" that is n² work, most of it wasted.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c", "b", "b"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 3, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            { kind: "hash", label: "seen", entries: [{ key: "a", value: "duplicate!", state: "found" }, { key: "b", value: "✓" }, { key: "c", value: "✓" }] },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "After all starts are tried, `best` is the answer. The string \"abcabcbb\" never contains 4 unique characters in a row, so 3 is correct.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c", "b", "b"],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            { kind: "answer", label: "return", value: "3", sub: '"abc"' },
          ],
        },
      ],
    },
    {
      id: "sliding-window-set",
      name: "Sliding window (set)",
      tagline: "One window that never restarts: grow right, shrink left only while there is a duplicate.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "left, best = 0, 0",
        "window = set()",
        "for right, ch in enumerate(s):",
        "    while ch in window:",
        "        window.remove(s[left])",
        "        left += 1",
        "    window.add(ch)",
        "    best = max(best, right-left+1)",
        "return best",
      ],
      code: `def length_of_longest_substring(s):
    left, best = 0, 0
    window = set()
    for right, ch in enumerate(s):
        while ch in window:
            window.remove(s[left])
            left += 1
        window.add(ch)
        best = max(best, right - left + 1)
    return best`,
      steps: [
        {
          title: 'right = 0: add "a"',
          body:
            "Instead of restarting for every start, keep **one window** `[left..right]` and slide it. `right` always moves forward; `left` moves only when needed.\n\nAdd `'a'` - no duplicate - so the window length is 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c", "b", "b"],
              states: { 0: "active" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 0, tone: "mint" }],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "window", entries: [{ key: "a", value: "✓" }] },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: 'right = 2: window is "abc"',
          body:
            "Adding `'b'` then `'c'` is duplicate-free, so the window grows to `[0..2]` and `best` becomes 3. Nothing is removed yet.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c", "b", "b"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            { kind: "hash", label: "window", entries: [{ key: "a", value: "✓" }, { key: "b", value: "✓" }, { key: "c", value: "✓" }] },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: 'right = 3: "a" repeats → shrink left',
          body:
            "`'a'` is already in the window. The `while` loop removes `s[left] = 'a'` and moves `left` to 1. Now `'a'` is gone, so it can be added again.\n\nThe window is `[1..3]` = `\"bca\"`, still length 3.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Why O(n)",
            text: "left only moves forward and each character enters/leaves the window once. Total work is about 2n, not n².",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c", "b", "b"],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "left", index: 1 }, { name: "right", index: 3, tone: "mint" }],
              window: { from: 1, to: 3 },
            },
            { kind: "hash", label: "window", entries: [{ key: "b", value: "✓" }, { key: "c", value: "✓" }, { key: "a", value: "✓", state: "new" }] },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: 'right = 6: "b" repeats twice → shrink twice',
          body:
            "At `right = 6` the character is `'b'`, which sits at index 4. The while loop must remove `'a'` (left 3→4) and then `'b'` (left 4→5) before `'b'` can be added.\n\nThis is the weakness of the set version: it removes one character at a time, even when it could jump straight over both.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c", "b", "b"],
              states: { 5: "visited", 6: "active", 3: "out", 4: "out" },
              pointers: [{ name: "left", index: 5 }, { name: "right", index: 6, tone: "mint" }],
              window: { from: 5, to: 6 },
            },
            { kind: "hash", label: "window", entries: [{ key: "c", value: "✓" }, { key: "b", value: "✓", state: "new" }] },
            { kind: "vars", items: [{ name: "best", value: "3" }, { name: "removed", value: "a, b" }] },
          ],
        },
        {
          title: "Return best = 3",
          body: "The last `right = 7` shrinks again, but `best` never exceeded 3. The window has visited every character at most twice.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c", "b", "b"],
              states: { 5: "found", 6: "found", 7: "found" },
              window: { from: 1, to: 3 },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(k) space" },
          ],
        },
      ],
    },
    {
      id: "last-index",
      name: "Last-index jump",
      tagline: "Remember where each character was last seen, then jump left directly past the duplicate.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "left, best = 0, 0",
        "last = {}",
        "for right, ch in enumerate(s):",
        "    if ch in last and last[ch] >= left:",
        "        left = last[ch] + 1",
        "    last[ch] = right",
        "    best = max(best, right-left+1)",
        "return best",
      ],
      code: `def length_of_longest_substring(s):
    left, best = 0, 0
    last = {}
    for right, ch in enumerate(s):
        if ch in last and last[ch] >= left:
            left = last[ch] + 1
        last[ch] = right
        best = max(best, right - left + 1)
    return best`,
      steps: [
        {
          title: "Store the last index of every character",
          body:
            "The set version removes characters one by one. The map version asks: *where was this character last seen?* Then `left` can jump right past it in a single move.\n\nWatch `last`: value → last index seen.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c", "b", "b"],
              pointers: [{ name: "left", index: 0 }, { name: "right", index: 0, tone: "mint" }],
            },
            { kind: "hash", label: "last", entries: [] },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: 'right = 3: "a" last seen at 0 → left jumps to 1',
          body:
            "`last['a'] = 0`, and 0 is still inside the window (`>= left`), so `left = 0 + 1 = 1`.\n\nOne comparison replaces the whole while loop.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c", "b", "b"],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "left", index: 1 }, { name: "right", index: 3, tone: "mint" }],
              window: { from: 1, to: 3 },
              connectors: [{ from: 0, to: 3, label: "duplicate", tone: "muted" }],
            },
            { kind: "hash", label: "last", entries: [{ key: "a", value: "0", state: "found" }, { key: "b", value: "1" }, { key: "c", value: "2" }] },
            { kind: "vars", items: [{ name: "left", value: "1", state: "active" }, { name: "best", value: "3" }] },
          ],
        },
        {
          title: 'right = 6: "b" last seen at 4 → left jumps to 5',
          body:
            "This is the payoff. `last['b'] = 4`, so `left` jumps straight from 3 to 5 - skipping two positions at once, exactly where the set version needed two removals.\n\nThe window never re-adds characters it already passed.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "The >= check matters",
            text: "If last[ch] lies before left, that occurrence is outside the window already and must not move left backwards.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "a", "b", "c", "b", "b"],
              states: { 5: "visited", 6: "active", 3: "out", 4: "out" },
              pointers: [{ name: "left", index: 5 }, { name: "right", index: 6, tone: "mint" }],
              window: { from: 5, to: 6 },
              connectors: [{ from: 4, to: 6, label: "jump +2", tone: "amber" }],
            },
            { kind: "hash", label: "last", entries: [{ key: "a", value: "3" }, { key: "b", value: "4", state: "found" }, { key: "c", value: "5" }] },
            { kind: "vars", items: [{ name: "left", value: "5", state: "active" }, { name: "best", value: "3" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "`right = 7` jumps `left` to 7, the window becomes length 1, and the loop ends. `best` stayed 3.\n\nEvery character is processed once, with O(1) dictionary work - a clean O(n).",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "last (final)",
              entries: [
                { key: "a", value: "3" },
                { key: "b", value: "6" },
                { key: "c", value: "5" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(k) space" },
          ],
        },
      ],
    },
  ],
};
