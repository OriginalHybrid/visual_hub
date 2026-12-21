import type { Lesson } from "../../lib/types";

export const longestSubstringTwoDistinct: Lesson = {
  question: 159,
  statement:
    "Given a string `s`, return the length of the longest substring that contains at most two distinct characters. A substring is contiguous, and every character inside it must be one of at most two different letters.",
  example: {
    input: 's = "eceba"',
    output: "3",
    explanation: '"ece" uses only e and c; every longer substring adds a third character.',
  },
  tags: ["String", "Sliding Window", "Hash Table"],
  approaches: [
    {
      id: "every-substring",
      name: "Check every substring",
      tagline: "For each start, grow right until a third distinct character appears. Keep the best length.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in range(n):",
        "    seen = set()",
        "    for j in range(i, n):",
        "        seen.add(s[j])",
        "        if len(seen) > 2: break",
        "        best = max(best, j - i + 1)",
        "return best",
      ],
      code: `def length_of_longest_substring_two_distinct(s):
    best = 0
    for i in range(len(s)):
        seen = set()
        for j in range(i, len(s)):
            seen.add(s[j])
            if len(seen) > 2:
                break
            best = max(best, j - i + 1)
    return best`,
      steps: [
        {
          title: "i = 0: start a fresh window",
          body:
            "Every substring starts at some index `i`. Fix `i = 0` and reset `seen` - the set of characters inside the window `[i..j]`.\n\n`j` will then grow to the right as long as `seen` holds at most 2 characters.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "no characters yet" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Grow to 'ece' → best = 3",
          body:
            "Add `s[0] = 'e'`, `s[1] = 'c'`, `s[2] = 'e'`: the set is `{e, c}` - still at most 2 - so the window `[0..2]` is valid and its length 3 becomes the new `best`.",
          pseudoLine: 7,
          codeLine: 9,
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
                { key: "e", value: "✓" },
                { key: "c", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Next is 'b': 3 distinct → stop",
          body:
            "`j = 3` adds `'b'`: `seen = {e, c, b}`, size **3**. The check `len(seen) > 2` fires and breaks the inner loop - no window starting at 0 can be longer than `\"ece\"`.\n\nNotice the order: the character is added and counted first, only then is the break decided.",
          pseudoLine: 6,
          codeLine: 7,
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
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "e", value: "✓" },
                { key: "c", value: "✓" },
                { key: "b", value: "third distinct", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "distinct characters",
              left: "3",
              op: ">",
              right: "2",
              result: "True",
              verdict: "too-big",
              verdictText: "break the inner loop",
            },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "i = 1: restart from 'c'",
          body:
            "Move the start: `i = 1` and `seen = {c}`. Growing again reaches `ceb` at `j = 3`, where the third distinct character breaks the loop - window length 3 at most, so `best` is unchanged.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "out", 1: "visited", 2: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "c", value: "✓" },
                { key: "e", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "i = 2: 'eba' breaks at j = 4",
          body:
            "`i = 2`: add `e`, then `b`, then `a` - three distinct at `j = 4`, break. Length 3 at best.\n\nThe same prefix keeps being rescanned for every start.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "out", 1: "out", 2: "visited", 3: "visited", 4: "compare" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 2, to: 3 },
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "e", value: "✓" },
                { key: "b", value: "✓" },
                { key: "a", value: "third distinct", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "distinct characters",
              left: "3",
              op: ">",
              right: "2",
              result: "True",
              verdict: "too-big",
              verdictText: "break the inner loop",
            },
            { kind: "vars", items: [{ name: "best", value: "3" }] },
          ],
        },
        {
          title: "The tails cannot beat 3",
          body:
            "`i = 3` gives `\"ba\"` (length 2) and `i = 4` gives `\"a\"` (length 1) - neither can beat 3.\n\nEvery start scanned its window from scratch: O(n²) work, much of it re-reading characters the previous start already saw. The sliding window fixes exactly that.",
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
            },
            { kind: "answer", label: "return", value: "3", sub: '"ece"' },
          ],
        },
      ],
    },
    {
      id: "counter-window",
      name: "Sliding window (Counter)",
      tagline: "One window that never restarts: grow right, shrink left only while the counter has more than 2 keys.",
      time: "O(n)",
      space: "O(k), k ≤ 3",
      pseudocode: [
        "counter = Counter()",
        "left, best = 0, 0",
        "for right, ch in enumerate(s):",
        "    counter[ch] += 1",
        "    while len(counter) > 2:",
        "        counter[s[left]] -= 1",
        "        if counter[s[left]] == 0: del counter[s[left]]",
        "        left += 1",
        "    best = max(best, right - left + 1)",
        "return best",
      ],
      code: `from collections import Counter

def length_of_longest_substring_two_distinct(s):
    counter = Counter()
    left, best = 0, 0
    for right, ch in enumerate(s):
        counter[ch] += 1
        while len(counter) > 2:
            counter[s[left]] -= 1
            if counter[s[left]] == 0:
                del counter[s[left]]
            left += 1
        best = max(best, right - left + 1)
    return best`,
      steps: [
        {
          title: "right = 0: add 'e'",
          body:
            "One window `[left..right]` that never restarts. Add `s[right]` to a counter, and shrink from the left only while it holds more than 2 keys.\n\n`right = 0`: counter `{e: 1}`, one key, window length 1 → `best = 1`.",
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
            { kind: "hash", label: "counter", entries: [{ key: "e", value: "1" }] },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "right = 2: 'ece' → best = 3",
          body:
            "Adding `c` and then `e` again gives `{e: 2, c: 1}` - still 2 keys - so the window grows to length 3 and `best` becomes 3.\n\n`e` repeats, but repeats are fine: only the number of **distinct** characters is limited.",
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
              label: "counter",
              entries: [
                { key: "e", value: "2" },
                { key: "c", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "right = 3 'b': 3 distinct → shrink",
          body:
            "Adding `'b'` makes the counter `{e: 2, c: 1, b: 1}` - **3 keys** before any removal. That is the condition `len(counter) > 2`, computed first and acted on second.",
          pseudoLine: 5,
          codeLine: 8,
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
              label: "counter",
              entries: [
                { key: "e", value: "2" },
                { key: "c", value: "1" },
                { key: "b", value: "1", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "len(counter)",
              left: "3",
              op: ">",
              right: "2",
              result: "True",
              verdict: "too-big",
              verdictText: "shrink from the left",
            },
          ],
        },
        {
          title: "Drop s[0] = 'e': still 3 keys",
          body:
            "`counter['e'] -= 1` → `e: 1`, and `left` becomes 1. The key still exists (count 1 ≠ 0), so `len(counter)` is still 3 and the while loop runs again.\n\nRemoving a character is not the same as removing a distinct character.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            {
              kind: "hash",
              label: "counter",
              entries: [
                { key: "e", value: "1", state: "active" },
                { key: "c", value: "1" },
                { key: "b", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "left", value: "1" }, { name: "keys", value: "3" }] },
          ],
        },
        {
          title: "Drop 'c': 0 → delete → 2 keys",
          body:
            "`counter['c'] -= 1` makes it 0, so the key is deleted: `{e: 1, b: 1}`. `left = 2` and the loop stops - 2 distinct characters again.\n\nThe window is `[2..3] = \"eb\"`, length 2, so `best` stays 3.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "out", 1: "out", 2: "visited", 3: "active" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 2, to: 3 },
            },
            {
              kind: "hash",
              label: "counter",
              entries: [
                { key: "e", value: "1" },
                { key: "b", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "left", value: "2" }, { name: "best", value: "3" }] },
          ],
        },
        {
          title: "right = 4 'a': 3 keys again",
          body:
            "Add `'a'`: `{e: 1, b: 1, a: 1}` - 3 keys. The while loop fires immediately.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "out", 1: "out", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 2, to: 4 },
            },
            {
              kind: "hash",
              label: "counter",
              entries: [
                { key: "e", value: "1" },
                { key: "b", value: "1" },
                { key: "a", value: "1", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "len(counter)",
              left: "3",
              op: ">",
              right: "2",
              result: "True",
              verdict: "too-big",
              verdictText: "shrink from the left",
            },
          ],
        },
        {
          title: "Drop 'e' → 2 keys, left = 3",
          body:
            "`counter['e']` goes 1 → 0, is deleted, and `left` becomes 3. Window `[3..4] = \"ba\"`, length 2, `best` remains 3.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "out", 1: "out", 2: "out", 3: "visited", 4: "active" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 3, to: 4 },
            },
            {
              kind: "hash",
              label: "counter",
              entries: [
                { key: "b", value: "1" },
                { key: "a", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "left", value: "3" }, { name: "best", value: "3" }] },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "The scan ends and `best` = 3 - the length of `\"ece\"`.\n\nEvery character enters the counter once and leaves at most once, so the total work is O(n). The counter never holds more than 3 keys, so extra space is O(1) for a fixed limit of 2.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(k) space, k ≤ 3" },
          ],
        },
      ],
    },
    {
      id: "count-array",
      name: "Count array + distinct",
      tagline: "A fixed 256-slot count array indexed by character code, and one counter for distinct characters.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "visited = [0] * 256",
        "left, distinct, best = 0, 0, 0",
        "for right, ch in enumerate(s):",
        "    if visited[ord(ch)] == 0: distinct += 1",
        "    visited[ord(ch)] += 1",
        "    while distinct > 2:",
        "        visited[ord(s[left])] -= 1",
        "        if visited[ord(s[left])] == 0: distinct -= 1",
        "        left += 1",
        "    best = max(best, right - left + 1)",
        "return best",
      ],
      code: `def length_of_longest_substring_two_distinct(s):
    visited = [0] * 256
    left, distinct, best = 0, 0, 0
    for right, ch in enumerate(s):
        if visited[ord(ch)] == 0:
            distinct += 1
        visited[ord(ch)] += 1
        while distinct > 2:
            visited[ord(s[left])] -= 1
            if visited[ord(s[left])] == 0:
                distinct -= 1
            left += 1
        best = max(best, right - left + 1)
    return best`,
      steps: [
        {
          title: "right = 0 'e': new character",
          body:
            "Instead of a dict, use a fixed 256-slot count array `visited` indexed by character code, plus a single number `distinct`.\n\n`visited['e']` is 0, so `distinct` becomes 1; then the count is incremented to 1. Window length 1 → `best = 1`.",
          pseudoLine: 4,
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
            { kind: "hash", label: "visited (non-zero)", entries: [{ key: "e", value: "1" }] },
            { kind: "vars", items: [{ name: "distinct", value: "1" }, { name: "best", value: "1" }] },
          ],
        },
        {
          title: "right = 2: 'ece' → best = 3",
          body:
            "`c` is new (`distinct = 2`); `e` is already counted, so `visited['e']` goes 1 → 2 while `distinct` stays 2. Length 3 → `best = 3`.",
          pseudoLine: 5,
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
              label: "visited (non-zero)",
              entries: [
                { key: "e", value: "2" },
                { key: "c", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "distinct", value: "2" }, { name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "right = 3 'b': distinct becomes 3",
          body:
            "`visited['b'] == 0`, so `distinct` is incremented to **3** before the count. Now `distinct > 2` is true and the while loop starts.",
          pseudoLine: 4,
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
              label: "visited (non-zero)",
              entries: [
                { key: "e", value: "2" },
                { key: "c", value: "1" },
                { key: "b", value: "1", state: "new" },
              ],
            },
            {
              kind: "calc",
              label: "distinct",
              left: "3",
              op: ">",
              right: "2",
              result: "True",
              verdict: "too-big",
              verdictText: "while loop fires",
            },
            { kind: "vars", items: [{ name: "distinct", value: "3" }] },
          ],
        },
        {
          title: "Shrink 'e': 2 → 1, still 3 distinct",
          body:
            "`visited['e'] -= 1` gives 1. Since it is not 0, `distinct` stays 3 and `left` moves to 1.\n\nThe while condition is re-checked - still 3, so shrink again.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            {
              kind: "hash",
              label: "visited (non-zero)",
              entries: [
                { key: "e", value: "1", state: "active" },
                { key: "c", value: "1" },
                { key: "b", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "distinct", value: "3" }, { name: "left", value: "1" }] },
          ],
        },
        {
          title: "Shrink 'c': 1 → 0 → distinct 2",
          body:
            "`visited['c']` becomes 0, so `distinct` drops to 2 and `left` becomes 2. The loop stops.\n\nWindow `[2..3] = \"eb\"`, length 2 → `best` stays 3.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "out", 1: "out", 2: "visited", 3: "active" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 2, to: 3 },
            },
            {
              kind: "hash",
              label: "visited (non-zero)",
              entries: [
                { key: "e", value: "1" },
                { key: "b", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "distinct", value: "2" }, { name: "left", value: "2" }] },
          ],
        },
        {
          title: "right = 4 'a': add, then shrink 'e'",
          body:
            "Adding `a` pushes `distinct` back to 3, so we shrink: `visited['e']` goes 1 → 0, `distinct` returns to 2 and `left` becomes 3.\n\nWindow `[3..4] = \"ba\"`, `best` remains 3.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "out", 1: "out", 2: "out", 3: "visited", 4: "active" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 3, to: 4 },
            },
            {
              kind: "hash",
              label: "visited (non-zero)",
              entries: [
                { key: "b", value: "1" },
                { key: "a", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "distinct", value: "2" },
                { name: "left", value: "3" },
                { name: "best", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Return best = 3",
          body:
            "The scan ends with `best` = 3, the length of `\"ece\"`.\n\nEach character enters and leaves the window at most once → O(n) time, and the fixed 256-slot array is O(1) space - the strongest version of the sliding window.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["e", "c", "e", "b", "a"],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
