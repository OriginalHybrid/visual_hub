import type { Lesson } from "../../lib/types";

export const heightChecker: Lesson = {
  question: 1051,
  statement:
    "A school is taking an annual photo and the students must stand in non-decreasing order of height. Given `heights`, where `heights[i]` is the height of the student at position i, return how many positions are wrong - that is, how many i have `heights[i] != expected[i]` where `expected` is `heights` sorted in non-decreasing order.",
  example: {
    input: "heights = [1,1,4,2,1,3]",
    output: "3",
    explanation:
      "expected = [1,1,1,2,3,4]. Positions 2 (4 vs 1), 4 (1 vs 3) and 5 (3 vs 4) disagree - 3 positions.",
  },
  tags: ["Array", "Sorting", "Counting Sort"],
  approaches: [
    {
      id: "selection-sort",
      name: "Build the sorted array by selection",
      tagline: "Repeatedly pull the minimum out of the pile to build `expected`, then compare positions.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "remaining = list(heights); expected = []",
        "while remaining:",
        "    smallest = min(remaining)",
        "    expected.append(smallest)",
        "    remaining.remove(smallest)",
        "return count of i where heights[i] != expected[i]",
      ],
      code: `def height_checker(heights):
    remaining = list(heights)
    expected = []
    while remaining:
        smallest = min(remaining)
        expected.append(smallest)
        remaining.remove(smallest)
    return sum(h != e for h, e in zip(heights, expected))`,
      steps: [
        {
          title: "Expected = heights, sorted",
          body:
            "The photo line is correct exactly when it is sorted, so `expected` is just `heights` in non-decreasing order. This approach builds that array the slow way - repeatedly taking the minimum - and only then compares positions.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "bars", label: "heights", values: [1, 1, 4, 2, 1, 3] },
            { kind: "vars", items: [{ name: "remaining", value: "[1,1,4,2,1,3]" }, { name: "expected", value: "[]" }] },
          ],
        },
        {
          title: "Min = 1 → expected [1]",
          body:
            "The smallest of `[1,1,4,2,1,3]` is 1. Append it and remove one copy: `remaining = [1,4,2,1,3]`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "bars", label: "remaining after removal", values: [1, 4, 2, 1, 3], caption: "one 1 was taken out" },
            { kind: "vars", items: [{ name: "smallest", value: "1" }, { name: "expected", value: "[1]" }] },
          ],
        },
        {
          title: "Two more 1s",
          body:
            "The next two rounds again find 1: `expected = [1,1,1]` and only `[4,2,3]` is left.\n\nEach round is a full scan for the minimum - that is where the O(n²) comes from.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "bars", label: "remaining", values: [4, 2, 3] },
            { kind: "vars", items: [{ name: "expected", value: "[1,1,1]" }] },
          ],
        },
        {
          title: "Min = 2",
          body: "From `[4,2,3]` the minimum is 2: `expected = [1,1,1,2]`, `remaining = [4,3]`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "bars", label: "remaining", values: [4, 3] },
            { kind: "vars", items: [{ name: "expected", value: "[1,1,1,2]" }] },
          ],
        },
        {
          title: "3, then 4 - done",
          body:
            "Minimum 3, then 4: `expected = [1,1,1,2,3,4]`. The pile is empty and the expected line is complete.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "bars", label: "expected", values: [1, 1, 1, 2, 3, 4], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" } },
            { kind: "vars", items: [{ name: "remaining", value: "[]" }] },
          ],
        },
        {
          title: "i = 0 and 1: 1 == 1",
          body:
            "Now compare position by position. At index 0 the student is 1 and the expected height is 1 - a match. Index 1 is also 1 against 1.\n\nOnly mismatches are counted.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "bars", label: "heights", values: [1, 1, 4, 2, 1, 3], states: { 0: "compare", 1: "compare" } },
            { kind: "bars", label: "expected", values: [1, 1, 1, 2, 3, 4], states: { 0: "active", 1: "active" } },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "equal → not counted" },
            { kind: "vars", items: [{ name: "wrong", value: "0" }] },
          ],
        },
        {
          title: "i = 2: 4 vs 1",
          body:
            "Expected at index 2 is 1 (three 1s come first), but the student standing there is 4. Compare first: `4 == 1` is False.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "bars", label: "heights", values: [1, 1, 4, 2, 1, 3], pointers: [{ name: "i", index: 2 }], states: { 2: "compare" } },
            { kind: "bars", label: "expected", values: [1, 1, 1, 2, 3, 4], pointers: [{ name: "i", index: 2 }], states: { 2: "active" } },
            { kind: "calc", left: "4", op: "==", right: "1", result: "False", verdict: "too-big", verdictText: "4 is taller than expected 1" },
          ],
        },
        {
          title: "Count it → wrong = 1",
          body: "One mismatch found, so the counter becomes 1.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [{ kind: "vars", items: [{ name: "wrong", value: "1", state: "found" }] }],
        },
        {
          title: "i = 4: 1 vs 3 → wrong 2",
          body:
            "Index 3 matches (2 against 2), but index 4 holds 1 where 3 is expected: `1 == 3` is False, so `wrong` becomes 2.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "bars", label: "heights", values: [1, 1, 4, 2, 1, 3], pointers: [{ name: "i", index: 4 }], states: { 4: "compare" } },
            { kind: "bars", label: "expected", values: [1, 1, 1, 2, 3, 4], pointers: [{ name: "i", index: 4 }], states: { 4: "active" } },
            { kind: "calc", left: "1", op: "==", right: "3", result: "False", verdict: "too-small", verdictText: "shorter than expected 3" },
            { kind: "vars", items: [{ name: "wrong", value: "2", state: "found" }] },
          ],
        },
        {
          title: "i = 5: 3 vs 4 → wrong 3",
          body: "The last index: expected 4, actual 3, so `3 == 4` is False. `wrong` becomes 3.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "bars", label: "heights", values: [1, 1, 4, 2, 1, 3], pointers: [{ name: "i", index: 5 }], states: { 5: "compare" } },
            { kind: "bars", label: "expected", values: [1, 1, 1, 2, 3, 4], pointers: [{ name: "i", index: 5 }], states: { 5: "active" } },
            { kind: "calc", left: "3", op: "==", right: "4", result: "False", verdict: "too-small", verdictText: "shorter than expected 4" },
            { kind: "vars", items: [{ name: "wrong", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "Three positions disagree: index 2 (4 vs 1), index 4 (1 vs 3), index 5 (3 vs 4). Building the sorted array by repeated minimum is O(n²) - the next approaches do better.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "bars", label: "heights", values: [1, 1, 4, 2, 1, 3], states: { 2: "compare", 4: "compare", 5: "compare" } },
            { kind: "bars", label: "expected", values: [1, 1, 1, 2, 3, 4], states: { 2: "active", 4: "active", 5: "active" } },
            { kind: "answer", label: "return", value: "3", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "sort-compare",
      name: "Sort + compare",
      tagline: "One sort gives every expected height; count the positions that disagree.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "expected = sorted(heights)",
        "wrong = 0",
        "for i in range(len(heights)):",
        "    if heights[i] != expected[i]:",
        "        wrong += 1",
        "return wrong",
      ],
      code: `def height_checker(heights):
    expected = sorted(heights)
    wrong = 0
    for i in range(len(heights)):
        if heights[i] != expected[i]:
            wrong += 1
    return wrong`,
      steps: [
        {
          title: "expected = sorted(heights)",
          body:
            "`sorted` does in one line what the previous approach did with a pile and repeated minima: `[1,1,4,2,1,3]` becomes `[1,1,1,2,3,4]`.\n\nLine up the two arrays and read them index by index.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "bars", label: "heights", values: [1, 1, 4, 2, 1, 3] },
            { kind: "bars", label: "expected", values: [1, 1, 1, 2, 3, 4], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" } },
            { kind: "vars", items: [{ name: "wrong", value: "0" }] },
          ],
        },
        {
          title: "i = 0, 1: both match",
          body:
            "At index 0: `1 == 1` - match. Index 1: `1 == 1` - match. `wrong` stays 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "bars", label: "heights", values: [1, 1, 4, 2, 1, 3], states: { 0: "compare", 1: "compare" } },
            { kind: "bars", label: "expected", values: [1, 1, 1, 2, 3, 4], states: { 0: "active", 1: "active" } },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "equal at both positions" },
            { kind: "vars", items: [{ name: "wrong", value: "0" }] },
          ],
        },
        {
          title: "i = 2: 4 == 1?",
          body:
            "Expected at index 2 is 1, actual is 4. Compute the comparison: `4 == 1` is False.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "bars", label: "heights", values: [1, 1, 4, 2, 1, 3], pointers: [{ name: "i", index: 2 }], states: { 2: "compare" } },
            { kind: "bars", label: "expected", values: [1, 1, 1, 2, 3, 4], pointers: [{ name: "i", index: 2 }], states: { 2: "active" } },
            { kind: "calc", left: "4", op: "==", right: "1", result: "False", verdict: "too-big", verdictText: "4 is taller than expected 1" },
          ],
        },
        {
          title: "wrong = 1",
          body: "The comparison failed, so the branch runs `wrong += 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [{ kind: "vars", items: [{ name: "i", value: "2" }, { name: "wrong", value: "1", state: "found" }] }],
        },
        {
          title: "i = 3: 2 == 2",
          body:
            "Index 3 is the only other position that agrees: expected 2, actual 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "bars", label: "heights", values: [1, 1, 4, 2, 1, 3], pointers: [{ name: "i", index: 3 }], states: { 3: "compare" } },
            { kind: "bars", label: "expected", values: [1, 1, 1, 2, 3, 4], pointers: [{ name: "i", index: 3 }], states: { 3: "active" } },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "equal → not counted" },
          ],
        },
        {
          title: "i = 4: 1 == 3?",
          body: "Expected 3, actual 1: `1 == 3` is False.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "bars", label: "heights", values: [1, 1, 4, 2, 1, 3], pointers: [{ name: "i", index: 4 }], states: { 4: "compare" } },
            { kind: "bars", label: "expected", values: [1, 1, 1, 2, 3, 4], pointers: [{ name: "i", index: 4 }], states: { 4: "active" } },
            { kind: "calc", left: "1", op: "==", right: "3", result: "False", verdict: "too-small", verdictText: "1 is shorter than expected 3" },
          ],
        },
        {
          title: "wrong = 2",
          body: "Count the second mismatch.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [{ kind: "vars", items: [{ name: "wrong", value: "2", state: "found" }] }],
        },
        {
          title: "i = 5: 3 == 4?",
          body: "Last index: expected 4, actual 3, so `3 == 4` is False.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "bars", label: "heights", values: [1, 1, 4, 2, 1, 3], pointers: [{ name: "i", index: 5 }], states: { 5: "compare" } },
            { kind: "bars", label: "expected", values: [1, 1, 1, 2, 3, 4], pointers: [{ name: "i", index: 5 }], states: { 5: "active" } },
            { kind: "calc", left: "3", op: "==", right: "4", result: "False", verdict: "too-small", verdictText: "3 is shorter than expected 4" },
          ],
        },
        {
          title: "wrong = 3",
          body: "Third mismatch - the loop is done.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [{ kind: "vars", items: [{ name: "wrong", value: "3", state: "found" }] }],
        },
        {
          title: "Return 3",
          body: "`wrong` is returned: 3 positions were out of order. Sorting dominates the cost: `O(n log n)`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n log n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "counting-sort",
      name: "Counting sort",
      tagline: "Heights are small, so count them and replay the counts in order - no comparisons at all.",
      time: "O(n + k) with k = 100",
      space: "O(k)",
      pseudocode: [
        "count = [0] * 101",
        "for h in heights: count[h] += 1",
        "wrong = idx = 0",
        "for h in 1 .. 100:",
        "    repeat count[h] times:",
        "        wrong += (heights[idx] != h)",
        "        idx += 1",
        "return wrong",
      ],
      code: `def height_checker(heights):
    count = [0] * 101
    for h in heights:
        count[h] += 1
    wrong = idx = 0
    for h in range(1, 101):
        for _ in range(count[h]):
            wrong += heights[idx] != h
            idx += 1
    return wrong`,
      steps: [
        {
          title: "Count the heights",
          body:
            "Heights are at most 100, so instead of sorting, count how often each appears: 1 → 3, 2 → 1, 3 → 1, 4 → 1.\n\nReplaying those counts in increasing order produces `expected` without a single comparison.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "bars", label: "heights", values: [1, 1, 4, 2, 1, 3] },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "3" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
              ],
              emptyHint: "every other height has count 0",
            },
          ],
        },
        {
          title: "h = 1: first two slots match",
          body:
            "Take h = 1, count 3. The next expected height is 1 at index 0: `heights[0] = 1` - match, advance idx. Same at index 1.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "bars", label: "heights", values: [1, 1, 4, 2, 1, 3], states: { 0: "compare", 1: "compare" } },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "expected height 1 agrees" },
            { kind: "vars", items: [{ name: "idx", value: "2" }, { name: "wrong", value: "0" }] },
          ],
        },
        {
          title: "h = 1: heights[2] = 4",
          body:
            "The third 1: expected height is still 1, but `heights[2] = 4`. Compute the comparison: `4 == 1` is False.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "bars", label: "heights", values: [1, 1, 4, 2, 1, 3], pointers: [{ name: "idx", index: 2 }], states: { 2: "compare" } },
            { kind: "hash", label: "count", entries: [{ key: "1", value: "3", state: "active" }, { key: "2", value: "1" }, { key: "3", value: "1" }, { key: "4", value: "1" }] },
            { kind: "calc", left: "4", op: "==", right: "1", result: "False", verdict: "too-big", verdictText: "4 is taller than expected 1" },
          ],
        },
        {
          title: "wrong = 1, idx = 3",
          body:
            "The mismatch adds 1 to `wrong`, and `idx` advances past the third slot. All three 1s are used up, so the next h is 2.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "vars", items: [{ name: "wrong", value: "1", state: "found" }, { name: "idx", value: "3" }, { name: "h", value: "2" }] },
          ],
        },
        {
          title: "h = 2: heights[3] = 2",
          body: "Expected height 2 at index 3, actual 2: `2 == 2` - match.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "bars", label: "heights", values: [1, 1, 4, 2, 1, 3], pointers: [{ name: "idx", index: 3 }], states: { 3: "compare" } },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "agrees" },
            { kind: "vars", items: [{ name: "wrong", value: "1" }, { name: "idx", value: "4" }] },
          ],
        },
        {
          title: "h = 3: heights[4] = 1",
          body:
            "Expected height 3 at index 4, actual 1: `1 == 3` is False, so `wrong` becomes 2.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "bars", label: "heights", values: [1, 1, 4, 2, 1, 3], pointers: [{ name: "idx", index: 4 }], states: { 4: "compare" } },
            { kind: "calc", left: "1", op: "==", right: "3", result: "False", verdict: "too-small", verdictText: "1 is shorter than expected 3" },
            { kind: "vars", items: [{ name: "wrong", value: "2", state: "found" }, { name: "idx", value: "5" }] },
          ],
        },
        {
          title: "h = 4: heights[5] = 3",
          body:
            "Last slot: expected 4, actual 3: `3 == 4` is False, so `wrong` becomes 3 and `idx` reaches 6 - the end.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "bars", label: "heights", values: [1, 1, 4, 2, 1, 3], pointers: [{ name: "idx", index: 5 }], states: { 5: "compare" } },
            { kind: "calc", left: "3", op: "==", right: "4", result: "False", verdict: "too-small", verdictText: "3 is shorter than expected 4" },
            { kind: "vars", items: [{ name: "wrong", value: "3", state: "found" }, { name: "idx", value: "6" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "No sorting and no comparisons between students: each height is counted once and replayed once, `O(n + k)` with k = 100.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "3", sub: "O(n + k) time · O(k) space" }],
        },
      ],
    },
  ],
};
