import type { Lesson } from "../../lib/types";

export const minDeletionsToMakeStringBalanced: Lesson = {
  question: 1653,
  statement:
    "You are given a string `s` consisting only of characters `'a'` and `'b'`. A string is balanced if no `'b'` appears before an `'a'` - all a's come first, then all b's. Return the minimum number of deletions needed to make `s` balanced.",
  example: {
    input: 's = "aababbab"',
    output: "2",
    explanation: 'Delete the b at index 2 and the a at index 6 and "aaabbb" remains - balanced.',
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "try-every-split",
      name: "Try every split",
      tagline: "Guess where the a's end and the b's begin, then count what has to go.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = n",
        "for split in 0..n:",
        "    left, right = s[:split], s[split:]",
        "    cost = left.count('b') + right.count('a')",
        "    best = min(best, cost)",
        "return best",
      ],
      code: `def min_deletions(s):
    best = len(s)
    for split in range(len(s) + 1):
        left, right = s[:split], s[split:]
        cost = left.count('b') + right.count('a')
        best = min(best, cost)
    return best`,
      steps: [
        {
          title: "Every split is a candidate",
          body:
            "A balanced string is always some a's followed by some b's, so it has a **split point**: left of it only a's are kept, right of it only b's.\n\nFor a fixed split the deletions are forced - every b on the left plus every a on the right. Try all n+1 splits and keep the cheapest; `best` starts at n because deleting everything always works.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "a", "b", "a", "b", "b", "a", "b"],
              chars: true,
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "8" },
                { name: "best", value: "8" },
              ],
            },
          ],
        },
        {
          title: "split = 0 · delete all four a's",
          body:
            "Split before index 0: the left side is empty, the right side is the whole string. On the right only b's may stay, so the a's at indices 0, 1, 3 and 6 must all be deleted.\n\n`0 + 4 = 4` beats 8, so `best` becomes 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s · split before 0",
              values: ["a", "a", "b", "a", "b", "b", "a", "b"],
              chars: true,
              states: { 0: "out", 1: "out", 3: "out", 6: "out" },
              caption: "dimmed cells would be deleted",
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "4",
              result: "4",
              verdict: "match",
              verdictText: "new best = 4",
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "new" }] },
          ],
        },
        {
          title: "split = 2 · cost drops to 2",
          body:
            "Split after index 1: left = `aa` contains no b, right = `babbab` still contains a's at indices 3 and 6.\n\n`0 + 2 = 2` is the best so far, so `best` becomes 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s · split after 1",
              values: ["a", "a", "b", "a", "b", "b", "a", "b"],
              chars: true,
              states: { 3: "out", 6: "out" },
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "new best = 2",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "new" }] },
          ],
        },
        {
          title: "split = 4 · 1 + 1 = 2, a tie",
          body:
            "Split after index 3: left = `aaba` now holds one b (index 2), right = `bbab` holds one a (index 6).\n\n`1 + 1 = 2` equals the current best - `min` keeps 2 unchanged.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s · split after 3",
              values: ["a", "a", "b", "a", "b", "b", "a", "b"],
              chars: true,
              states: { 2: "out", 6: "out" },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdictText: "ties best 2 - unchanged",
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "split = 6 · three b's on the left",
          body:
            "Split after index 5: left = `aababb` has b's at indices 2, 4 and 5, right = `ab` has the a at index 6.\n\n`3 + 1 = 4` is worse than 2 - no update.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s · split after 5",
              values: ["a", "a", "b", "a", "b", "b", "a", "b"],
              chars: true,
              states: { 2: "out", 4: "out", 5: "out", 6: "out" },
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdictText: "4 > best 2",
            },
          ],
        },
        {
          title: "split = 8 · all b's on the left",
          body:
            "Split after the last character: left is the whole string with four b's, right is empty.\n\n`4 + 0 = 4` - still no improvement. Every one of the 9 splits has now been priced.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s · split after 7",
              values: ["a", "a", "b", "a", "b", "b", "a", "b"],
              chars: true,
              states: { 2: "out", 4: "out", 5: "out", 7: "out" },
            },
            {
              kind: "calc",
              left: "4",
              op: "+",
              right: "0",
              result: "4",
              verdictText: "4 > best 2",
            },
          ],
        },
        {
          title: "Return the cheapest cost: 2",
          body:
            "The minimum over all splits is **2**. For split 4, for instance, keep `aa` + `bbb` after deleting the b at index 2 and the a at index 6.\n\nCorrect, but each split recounts up to n characters - O(n²) work in total.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "cost per split",
              entries: [
                { key: "split 0", value: "0 + 4 = 4" },
                { key: "split 1", value: "0 + 3 = 3" },
                { key: "split 2", value: "0 + 2 = 2", state: "found" },
                { key: "split 3", value: "1 + 2 = 3" },
                { key: "split 4", value: "1 + 1 = 2", state: "found" },
                { key: "split 5", value: "2 + 1 = 3" },
                { key: "split 6", value: "3 + 1 = 4" },
                { key: "split 7", value: "3 + 0 = 3" },
                { key: "split 8", value: "4 + 0 = 4" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "cheapest split cost" },
          ],
        },
      ],
    },
    {
      id: "one-pass-a-count",
      name: "One pass with a-count",
      tagline: "Count the a's once, then sweep: b's behind you plus a's ahead is the cost of each split.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "a_left = s.count('a')",
        "b_seen = 0",
        "best = a_left            # split before index 0",
        "for c in s:",
        "    if c == 'a': a_left -= 1",
        "    else: b_seen += 1",
        "    best = min(best, b_seen + a_left)",
        "return best",
      ],
      code: `def min_deletions(s):
    a_left = s.count('a')
    b_seen = 0
    best = a_left
    for c in s:
        if c == 'a':
            a_left -= 1
        else:
            b_seen += 1
        best = min(best, b_seen + a_left)
    return best`,
      steps: [
        {
          title: "Count the a's once: 4",
          body:
            "Sweep left to right with two counters: `b_seen` = b's already passed, `a_left` = a's still ahead. At any moment `b_seen + a_left` is exactly the cost of the current split - no recounting.\n\nSo first count all a's: `a_left = 4`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "a", "b", "a", "b", "b", "a", "b"],
              chars: true,
              states: { 0: "active", 1: "active", 3: "active", 6: "active" },
              caption: "the four a's",
            },
            {
              kind: "vars",
              items: [
                { name: "a_left", value: "4" },
                { name: "b_seen", value: "0" },
              ],
            },
          ],
        },
        {
          title: "best starts at 4",
          body:
            "Before reading any character the split sits before index 0: `b_seen = 0`, `a_left = 4`, cost 4.\n\nThat is the first candidate for `best`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "b_seen", value: "0" },
                { name: "a_left", value: "4" },
                { name: "best", value: "4" },
              ],
            },
          ],
        },
        {
          title: "i = 0 · a → a_left = 3",
          body:
            "Index 0 is an a: it moves to the left side, so `a_left` drops to 3. The split now sits after index 0.\n\n`b_seen + a_left = 0 + 3 = 3`, and 3 < 4, so `best` becomes 3.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "a", "b", "a", "b", "b", "a", "b"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
              window: { from: 0, to: 0 },
              caption: "window = characters already on the left side of the split",
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "3",
              result: "3",
              verdict: "match",
              verdictText: "new best = 3",
            },
            {
              kind: "vars",
              items: [
                { name: "b_seen", value: "0" },
                { name: "a_left", value: "3" },
                { name: "best", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1 · a → 0 + 2 = 2",
          body:
            "Another a: `a_left` becomes 2. The cost is `0 + 2 = 2`, a new best.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "a", "b", "a", "b", "b", "a", "b"],
              chars: true,
              states: { 1: "active" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "new best = 2",
            },
            {
              kind: "vars",
              items: [
                { name: "b_seen", value: "0" },
                { name: "a_left", value: "2" },
                { name: "best", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2 · b → b_seen = 1",
          body:
            "A b on the left side of the split would have to be deleted, so `b_seen` becomes 1. The cost is `1 + 2 = 3` - worse than 2, no update.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "a", "b", "a", "b", "b", "a", "b"],
              chars: true,
              states: { 2: "active" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
              verdictText: "3 > best 2",
            },
            {
              kind: "vars",
              items: [
                { name: "b_seen", value: "1" },
                { name: "a_left", value: "2" },
                { name: "best", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 3 · a → a_left = 1",
          body:
            "`a_left` drops to 1. The cost is `1 + 1 = 2` - a tie with `best`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "a", "b", "a", "b", "b", "a", "b"],
              chars: true,
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              window: { from: 0, to: 3 },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdictText: "ties best 2",
            },
          ],
        },
        {
          title: "i = 4, 5 · two more b's",
          body:
            "Indices 4 and 5 are b's too, so `b_seen` climbs to 3. The costs are `2 + 1 = 3` and `3 + 1 = 4` - neither beats 2.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "a", "b", "a", "b", "b", "a", "b"],
              chars: true,
              states: { 5: "active" },
              pointers: [{ name: "i", index: 5 }],
              window: { from: 0, to: 5 },
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdictText: "worst cost so far",
            },
            { kind: "vars", items: [{ name: "b_seen", value: "3" }, { name: "a_left", value: "1" }] },
          ],
        },
        {
          title: "i = 6 · a → a_left = 0",
          body:
            "The last a leaves the right side: `a_left = 0`. The cost is `3 + 0 = 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "a", "b", "a", "b", "b", "a", "b"],
              chars: true,
              states: { 6: "active" },
              pointers: [{ name: "i", index: 6 }],
              window: { from: 0, to: 6 },
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "0",
              result: "3",
              verdictText: "3 > best 2",
            },
          ],
        },
        {
          title: "i = 7 · b → 4 + 0 = 4",
          body:
            "The final b joins the left side: `b_seen = 4`. The cost is `4 + 0 = 4` and the scan is over.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "a", "b", "a", "b", "b", "a", "b"],
              chars: true,
              states: { 7: "active" },
              pointers: [{ name: "i", index: 7 }],
              window: { from: 0, to: 7 },
            },
            {
              kind: "calc",
              left: "4",
              op: "+",
              right: "0",
              result: "4",
              verdictText: "4 > best 2",
            },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "One pass, two counters: O(n) time and O(1) extra space. The cheapest split cost seen along the way was 2.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "b_seen", value: "4" },
                { name: "a_left", value: "0" },
                { name: "best", value: "2", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "dp-from-right",
      name: "DP from the right",
      tagline: "For each b decide: delete it, or delete every a after it. Keep the cheaper option.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "deletions = 0",
        "a_count = 0",
        "for c in reversed(s):",
        "    if c == 'a': a_count += 1",
        "    else: deletions = min(deletions + 1, a_count)",
        "return deletions",
      ],
      code: `def min_deletions(s):
    deletions = 0
    a_count = 0
    for c in reversed(s):
        if c == 'a':
            a_count += 1
        else:
            deletions = min(deletions + 1, a_count)
    return deletions`,
      steps: [
        {
          title: "Start from the right end",
          body:
            "Read the string backwards. `a_count` counts a's in the suffix already handled, and `deletions` is the cheapest fix for that suffix.\n\nNothing lies to the right of the last character, so both start at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s · scan right to left",
              values: ["a", "a", "b", "a", "b", "b", "a", "b"],
              chars: true,
              pointers: [{ name: "i", index: 7 }],
              caption: "the next character to read is index 7",
            },
            {
              kind: "vars",
              items: [
                { name: "deletions", value: "0" },
                { name: "a_count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 7 · b: min(0 + 1, 0) = 0",
          body:
            "A b is the boundary itself, so there are two choices: delete it (`deletions + 1 = 1`) or keep it and delete every a to its right (`a_count = 0`).\n\n`min(1, 0) = 0` - keep the b, nothing to delete.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "a", "b", "a", "b", "b", "a", "b"],
              chars: true,
              states: { 7: "active" },
              pointers: [{ name: "i", index: 7 }],
            },
            {
              kind: "calc",
              left: "0 + 1",
              op: "vs",
              right: "0",
              result: "0",
              verdict: "match",
              verdictText: "keep the b - cheaper",
            },
            {
              kind: "vars",
              items: [
                { name: "deletions", value: "0" },
                { name: "a_count", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 6 · a: a_count = 1",
          body:
            "An a at the front of the suffix is already left of every b after it - keeping it never hurts. Just count it: `a_count = 1`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "a", "b", "a", "b", "b", "a", "b"],
              chars: true,
              states: { 6: "active", 7: "visited" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "vars",
              items: [
                { name: "deletions", value: "0" },
                { name: "a_count", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 5 · b: min(1, 1) = 1",
          body:
            "Delete this b: `0 + 1 = 1`. Keep it: every a after it must go, `a_count = 1`. The two options tie at 1.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "a", "b", "a", "b", "b", "a", "b"],
              chars: true,
              states: { 5: "active", 6: "visited", 7: "visited" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "calc",
              left: "0 + 1",
              op: "vs",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "tie - either way costs 1",
            },
            { kind: "vars", items: [{ name: "deletions", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 4 · b: min(2, 1) = 1",
          body:
            "Delete: `1 + 1 = 2`. Keep: one a after it, cost 1. Keeping is cheaper, so `deletions` stays 1.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "a", "b", "a", "b", "b", "a", "b"],
              chars: true,
              states: { 4: "active", 5: "visited", 6: "visited", 7: "visited" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "calc",
              left: "1 + 1",
              op: "vs",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "keep - delete the a instead",
            },
          ],
        },
        {
          title: "i = 3 · a: a_count = 2",
          body:
            "Another a joins the suffix: `a_count = 2`. There is nothing to decide for an a.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "a", "b", "a", "b", "b", "a", "b"],
              chars: true,
              states: { 3: "active", 4: "visited", 5: "visited", 6: "visited", 7: "visited" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "a_count", value: "2", state: "new" }] },
          ],
        },
        {
          title: "i = 2 · b: min(2, 2) = 2",
          body:
            "Delete: `1 + 1 = 2`. Keep: two a's after it, cost 2. A tie - `deletions` becomes 2.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "a", "b", "a", "b", "b", "a", "b"],
              chars: true,
              states: { 2: "active", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "calc",
              left: "1 + 1",
              op: "vs",
              right: "2",
              result: "2",
              verdict: "match",
              verdictText: "tie - deletions = 2",
            },
          ],
        },
        {
          title: "The last two a's only count",
          body:
            "Indices 1 and 0 are a's: they raise `a_count` to 3 and then 4 and never change `deletions`.\n\nThe scan is done - `deletions = 2` is the cheapest fix for the whole string.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["a", "a", "b", "a", "b", "b", "a", "b"],
              chars: true,
              states: { 0: "active", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "a_count", value: "4" },
                { name: "deletions", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Return deletions = 2",
          body:
            "Each character was examined once and only two integers were kept - O(n) time, O(1) space.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "DP over the reversed string" }],
        },
      ],
    },
  ],
};
