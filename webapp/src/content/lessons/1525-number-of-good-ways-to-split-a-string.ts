import type { Lesson } from "../../lib/types";

export const numberOfGoodWaysToSplitAString: Lesson = {
  question: 1525,
  statement:
    "You are given a string `s`. A split is called good if `s` can be split into two non-empty strings `s1` and `s2` with `s1 + s2 = s` and the number of distinct letters in `s1` equals the number of distinct letters in `s2`. Return the number of good splits.",
  example: {
    input: 's = "aacaba"',
    output: "2",
    explanation:
      "There are 5 split points, and 2 of them are good: 'aac' | 'aba' and 'aaca' | 'ba' - both sides have 2 distinct letters.",
  },
  tags: ["Hash Table", "String"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every split point, build both sets from scratch and compare their sizes.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "ans = 0",
        "for i in 1..n-1:",
        "    left = set(s[:i])",
        "    right = set(s[i:])",
        "    if len(left) == len(right): ans += 1",
        "return ans",
      ],
      code: `def num_splits(s):
    ans = 0
    for i in range(1, len(s)):
        left = set(s[:i])
        right = set(s[i:])
        if len(left) == len(right):
            ans += 1
    return ans`,
      steps: [
        {
          title: "Try every split point",
          body:
            "A split after index `i - 1` gives `s1 = s[:i]` and `s2 = s[i:]`. Both parts must be non-empty, so `i` runs from 1 to n-1.\n\nFor each `i` we build both sets of letters and compare their sizes. Start with `i = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "a", "b", "a"],
              pointers: [{ name: "i", index: 1, tone: "mint" }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "ans", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 1 vs 3 → no",
          body:
            "`s1 = s[:1] = 'a'` gives the set `{a}` - 1 distinct letter. `s2 = s[1:] = 'acaba'` gives `{a, c, b}` - 3 distinct letters.\n\n`1 ≠ 3`, so this split is not counted.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "a", "b", "a"],
              pointers: [{ name: "i", index: 1, tone: "mint" }],
              window: { from: 0, to: 0 },
            },
            { kind: "array", label: "set(s[:i])", chars: true, values: ["a"], caption: "1 distinct" },
            { kind: "array", label: "set(s[i:])", chars: true, values: ["a", "c", "b"], caption: "3 distinct" },
            {
              kind: "vars",
              items: [{ name: "1 == 3", value: "no", state: "muted" }],
            },
          ],
        },
        {
          title: "i = 2: 1 vs 3 → no",
          body:
            "`s1 = 'aa'` still has the set `{a}`. `s2 = 'caba'` gives `{c, a, b}` - still 3.\n\nNo luck yet.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "a", "b", "a"],
              pointers: [{ name: "i", index: 2, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            { kind: "array", label: "set(s[:i])", chars: true, values: ["a"], caption: "1 distinct" },
            { kind: "array", label: "set(s[i:])", chars: true, values: ["c", "a", "b"], caption: "3 distinct" },
            {
              kind: "vars",
              items: [{ name: "1 == 3", value: "no", state: "muted" }],
            },
          ],
        },
        {
          title: "i = 3: 2 vs 2 → good",
          body:
            "`s1 = 'aac'` gives `{a, c}` (2). `s2 = 'aba'` gives `{a, b}` (2).\n\nThe sizes match, so `ans = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "a", "b", "a"],
              pointers: [{ name: "i", index: 3, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            { kind: "array", label: "set(s[:i])", chars: true, values: ["a", "c"], caption: "2 distinct" },
            { kind: "array", label: "set(s[i:])", chars: true, values: ["a", "b"], caption: "2 distinct" },
            {
              kind: "vars",
              items: [
                { name: "2 == 2", value: "yes", state: "found" },
                { name: "ans", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 4: 2 vs 2 → good again",
          body:
            "`s1 = 'aaca'` gives `{a, c}` (2). `s2 = 'ba'` gives `{b, a}` (2).\n\n`ans = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "a", "b", "a"],
              pointers: [{ name: "i", index: 4, tone: "mint" }],
              window: { from: 0, to: 3 },
            },
            { kind: "array", label: "set(s[:i])", chars: true, values: ["a", "c"], caption: "2 distinct" },
            { kind: "array", label: "set(s[i:])", chars: true, values: ["b", "a"], caption: "2 distinct" },
            {
              kind: "vars",
              items: [
                { name: "2 == 2", value: "yes", state: "found" },
                { name: "ans", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 5: 3 vs 1 → no",
          body:
            "`s1 = 'aacab'` gives `{a, c, b}` (3). `s2 = 'a'` gives `{a}` (1).\n\nThe last split fails, and the loop is done.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "a", "b", "a"],
              pointers: [{ name: "i", index: 5, tone: "mint" }],
              window: { from: 0, to: 4 },
            },
            { kind: "array", label: "set(s[:i])", chars: true, values: ["a", "c", "b"], caption: "3 distinct" },
            { kind: "array", label: "set(s[i:])", chars: true, values: ["a"], caption: "1 distinct" },
            {
              kind: "vars",
              items: [{ name: "3 == 1", value: "no", state: "muted" }],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "Exactly two splits are good: 'aac' | 'aba' and 'aaca' | 'ba'.\n\nEach split rebuilds both sets from scratch - O(n) work per split, O(n²) overall.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "suffix-distinct-counts",
      name: "Precompute suffix counts",
      tagline: "Count distinct letters of every suffix once, then the left set only needs a running scan.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "suffix = [0] * (n + 1)",
        "seen = set()",
        "for i from n-1 down to 0:",
        "    seen.add(s[i])",
        "    suffix[i] = len(seen)",
        "ans = 0; seen = set()",
        "for i in 0..n-2:",
        "    seen.add(s[i])",
        "    if len(seen) == suffix[i + 1]: ans += 1",
        "return ans",
      ],
      code: `def num_splits(s):
    n = len(s)
    suffix = [0] * (n + 1)
    seen = set()
    for i in range(n - 1, -1, -1):
        seen.add(s[i])
        suffix[i] = len(seen)
    ans = 0
    seen = set()
    for i in range(n - 1):
        seen.add(s[i])
        if len(seen) == suffix[i + 1]:
            ans += 1
    return ans`,
      steps: [
        {
          title: "Precompute suffix distinct counts",
          body:
            "Recomputing `set(s[i:])` at every split is wasteful. Instead fill `suffix[i]` = number of distinct letters in `s[i:]` with one backward pass.\n\n`suffix` has n + 1 slots because `suffix[n]` (the empty suffix) is 0. `seen` collects the letters met so far.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "a", "b", "a"],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5, tone: "mint" }],
            },
            {
              kind: "array",
              label: "suffix",
              values: ["?", "?", "?", "?", "?", "?", 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              caption: "suffix[i] = distinct letters in s[i:]",
            },
            { kind: "hash", label: "seen", entries: [], emptyHint: "no letters yet" },
          ],
        },
        {
          title: "i = 5: 'a' is new → 1",
          body:
            "Add `s[5] = a` to `seen`. The suffix is just 'a', so `suffix[5] = len(seen) = 1`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "a", "b", "a"],
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5, tone: "mint" }],
            },
            {
              kind: "array",
              label: "suffix",
              values: ["?", "?", "?", "?", "?", 1, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
            },
            { kind: "hash", label: "seen", entries: [{ key: "a", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "i = 4, 3: 'b' is new, 'a' repeats",
          body:
            "`i = 4` is `b` - new, so `seen = {a, b}` and `suffix[4] = 2`. Then `i = 3` is `a` again - the set does not grow, so `suffix[3] = 2`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "a", "b", "a"],
              states: { 4: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3, tone: "mint" }],
            },
            {
              kind: "array",
              label: "suffix",
              values: ["?", "?", "?", 2, 2, 1, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "a", value: "✓" },
                { key: "b", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2..0: 'c' is new, then repeats",
          body:
            "`i = 2` adds `c` → `suffix[2] = 3`. The `a`s at index 1 and 0 are already in the set → `suffix[1] = suffix[0] = 3`.\n\nFinal table: `[3, 3, 3, 2, 2, 1, 0]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "a", "b", "a"],
              states: { 2: "visited", 1: "visited", 0: "active" },
              pointers: [{ name: "i", index: 0, tone: "mint" }],
            },
            {
              kind: "array",
              label: "suffix",
              values: [3, 3, 3, 2, 2, 1, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
            },
            {
              kind: "hash",
              label: "seen",
              entries: [
                { key: "a", value: "✓" },
                { key: "b", value: "✓" },
                { key: "c", value: "✓", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 0, 1: 1 vs 3 → no",
          body:
            "Reset `seen` and walk the left part: after adding `s[i]`, the left is `s[:i+1]` and the right is `s[i+1:]`, whose distinct count is `suffix[i+1]`.\n\n`i = 0`: 'a' → 1 vs `suffix[1] = 3`. `i = 1`: 'aa' → still 1 vs `suffix[2] = 3`. Neither matches.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "a", "b", "a"],
              pointers: [{ name: "i", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "array",
              label: "suffix",
              values: [3, 3, 3, 2, 2, 1, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 1: "compare", 2: "compare" },
            },
            { kind: "hash", label: "seen (left)", entries: [{ key: "a", value: "✓" }] },
            {
              kind: "vars",
              items: [
                { name: "len(seen)", value: "1" },
                { name: "suffix[i+1]", value: "3" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 2: 2 vs 2 → good",
          body:
            "Adding `c` gives the left set `{a, c}` - 2 distinct. `suffix[3] = 2`, so the split after index 2 is good: `ans = 1`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "a", "b", "a"],
              pointers: [{ name: "i", index: 2, tone: "mint" }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "array",
              label: "suffix",
              values: [3, 3, 3, 2, 2, 1, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 3: "active" },
            },
            {
              kind: "hash",
              label: "seen (left)",
              entries: [
                { key: "a", value: "✓" },
                { key: "c", value: "✓", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "len(seen)", value: "2" },
                { name: "suffix[i+1]", value: "2" },
                { name: "equal?", value: "yes", state: "found" },
                { name: "ans", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3: 2 vs 2 → good again",
          body:
            "`a` is already in the left set, so it stays 2. `suffix[4] = 2` → `ans = 2`.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "a", "b", "a"],
              pointers: [{ name: "i", index: 3, tone: "mint" }],
              window: { from: 0, to: 3 },
            },
            {
              kind: "array",
              label: "suffix",
              values: [3, 3, 3, 2, 2, 1, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 4: "active" },
            },
            {
              kind: "hash",
              label: "seen (left)",
              entries: [
                { key: "a", value: "✓" },
                { key: "c", value: "✓" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "len(seen)", value: "2" },
                { name: "suffix[i+1]", value: "2" },
                { name: "equal?", value: "yes", state: "found" },
                { name: "ans", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 4: 3 vs 1 → no",
          body:
            "`b` is new → the left has 3 distinct letters. The right part is just 'a', so `suffix[5] = 1`. Not equal - the last split fails.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "a", "b", "a"],
              pointers: [{ name: "i", index: 4, tone: "mint" }],
              window: { from: 0, to: 4 },
            },
            {
              kind: "array",
              label: "suffix",
              values: [3, 3, 3, 2, 2, 1, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6],
              states: { 5: "active" },
            },
            {
              kind: "hash",
              label: "seen (left)",
              entries: [
                { key: "a", value: "✓" },
                { key: "c", value: "✓" },
                { key: "b", value: "✓", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "len(seen)", value: "3" },
                { name: "suffix[i+1]", value: "1" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "Same two good splits, but each comparison is now O(1) after the O(n) precompute. Total: O(n) time and O(n) space for the suffix table.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "two-counters",
      name: "Slide two counters",
      tagline: "Move the split one character at a time: left gains it, right loses it - compare the two key counts.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "left, right = {}, {}",
        "for c in s: right[c] += 1",
        "ans = 0",
        "for c in s[:-1]:",
        "    left[c] += 1",
        "    right[c] -= 1; drop it when it hits 0",
        "    if len(left) == len(right): ans += 1",
        "return ans",
      ],
      code: `def num_splits(s):
    left, right = {}, {}
    for c in s:
        right[c] = right.get(c, 0) + 1
    ans = 0
    for c in s[:-1]:
        left[c] = left.get(c, 0) + 1
        right[c] -= 1
        if right[c] == 0:
            del right[c]
        if len(left) == len(right):
            ans += 1
    return ans`,
      steps: [
        {
          title: "Right gets the whole string",
          body:
            "Move the split one character at a time. `right` starts as a full count of `s`; `left` starts empty.\n\nA split after `s[i]` is good when `len(left) == len(right)`. The loop stops at `s[:-1]` because the last character must stay on the right.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "a", "b", "a"],
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "left", entries: [], emptyHint: "empty" },
            {
              kind: "hash",
              label: "right",
              entries: [
                { key: "a", value: "3" },
                { key: "c", value: "1" },
                { key: "b", value: "1" },
              ],
            },
          ],
        },
        {
          title: "i = 0: move 'a' → 1 vs 3",
          body:
            "`left[a] = 1` and `right[a] = 3 - 1 = 2`. `a` still occurs on the right, so right keeps 3 distinct keys.\n\n`1 ≠ 3` → not good.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "a", "b", "a"],
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
            },
            {
              kind: "hash",
              label: "left",
              entries: [{ key: "a", value: "1", state: "new" }],
            },
            {
              kind: "hash",
              label: "right",
              entries: [
                { key: "a", value: "2", state: "active" },
                { key: "c", value: "1" },
                { key: "b", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "len(left)", value: "1" },
                { name: "len(right)", value: "3" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 1: move 'a' → 1 vs 3",
          body:
            "`left[a] = 2` and `right[a] = 1`. `a` is still on the right, so the key counts do not change: 1 vs 3.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "a", "b", "a"],
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "left",
              entries: [{ key: "a", value: "2", state: "new" }],
            },
            {
              kind: "hash",
              label: "right",
              entries: [
                { key: "a", value: "1", state: "active" },
                { key: "c", value: "1" },
                { key: "b", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "len(left)", value: "1" },
                { name: "len(right)", value: "3" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 2: move 'c' → 2 vs 2",
          body:
            "`left[c] = 1` and `right[c]` drops to 0, so `c` is deleted from right. Now left is `{a, c}` and right is `{a, b}` - 2 keys each.\n\nGood split: `ans = 1`. This is the cut 'aac' | 'aba'.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "a", "b", "a"],
              pointers: [{ name: "i", index: 2 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "left",
              entries: [
                { key: "a", value: "2" },
                { key: "c", value: "1", state: "new" },
              ],
            },
            {
              kind: "hash",
              label: "right",
              entries: [
                { key: "a", value: "1" },
                { key: "b", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "len(left)", value: "2" },
                { name: "len(right)", value: "2" },
                { name: "equal?", value: "yes", state: "found" },
                { name: "ans", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3: move 'a' → 2 vs 1",
          body:
            "`left[a] = 3` and `right[a]` hits 0, so `a` is deleted from right. Right now only holds `{b}`: 2 vs 1 → not good.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "a", "b", "a"],
              pointers: [{ name: "i", index: 3 }],
              window: { from: 0, to: 3 },
            },
            {
              kind: "hash",
              label: "left",
              entries: [
                { key: "a", value: "3", state: "new" },
                { key: "c", value: "1" },
              ],
            },
            { kind: "hash", label: "right", entries: [{ key: "b", value: "1" }] },
            {
              kind: "vars",
              items: [
                { name: "len(left)", value: "2" },
                { name: "len(right)", value: "1" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 4: move 'b' → 3 vs 0",
          body:
            "`left[b] = 1` and `b` leaves right entirely - the right counter is empty. `3 ≠ 0` → not good, and the scan is done.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "a", "c", "a", "b", "a"],
              pointers: [{ name: "i", index: 4 }],
              window: { from: 0, to: 4 },
            },
            {
              kind: "hash",
              label: "left",
              entries: [
                { key: "a", value: "3" },
                { key: "c", value: "1" },
                { key: "b", value: "1", state: "new" },
              ],
            },
            { kind: "hash", label: "right", entries: [], emptyHint: "empty - every letter moved left" },
            {
              kind: "vars",
              items: [
                { name: "len(left)", value: "3" },
                { name: "len(right)", value: "0" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "Only the splits after 'aac' and 'aaca' matched. Each character is moved once and each counter update is O(1), so this is O(n) time with O(1) extra space for a fixed alphabet - the reference solution.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "splits: 'aac' | 'aba' and 'aaca' | 'ba'",
            },
          ],
        },
      ],
    },
  ],
};
