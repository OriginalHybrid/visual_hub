import type { Lesson } from "../../lib/types";

export const magneticForceBetweenTwoBalls: Lesson = {
  question: 1552,
  statement:
    "Baskets sit at `position[i]` and you must distribute `m` balls into them. The magnetic force between two balls is the distance between their baskets. Return the maximum possible minimum force - i.e. the largest gap `d` such that all `m` balls can be placed at least `d` apart.",
  example: {
    input: "position = [1, 2, 3, 4, 7], m = 3",
    output: "3",
    explanation:
      "Balls at 1, 4 and 7 give gaps 3 and 3, so the minimum force is 3. No placement keeps 3 balls at distance 4 apart.",
  },
  tags: ["Array", "Binary Search", "Sorting"],
  approaches: [
    {
      id: "scan-gaps",
      name: "Scan every gap",
      tagline: "Try each possible minimum gap from largest to smallest; the first one that fits m balls wins.",
      time: "O(n log n + n·R), R = max gap",
      space: "O(1)",
      pseudocode: [
        "position.sort()",
        "hi = position[-1] - position[0]",
        "for d in range(hi, 0, -1):",
        "    count, prev = 1, position[0]",
        "    for p in position[1:]:",
        "        if p - prev >= d:",
        "            count += 1",
        "            prev = p",
        "    if count >= m:",
        "        return d",
      ],
      code: `def max_distance(position, m):
    position.sort()
    hi = position[-1] - position[0]
    for d in range(hi, 0, -1):
        count, prev = 1, position[0]
        for p in position[1:]:
            if p - prev >= d:
                count += 1
                prev = p
        if count >= m:
            return d`,
      steps: [
        {
          title: "Sort the baskets",
          body:
            "Greedy placement only makes sense left to right, so sort first: `[1, 2, 3, 4, 7]`.\n\nThe force between two balls is just the difference of their positions - order is all that matters.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "position (sorted)", values: [1, 2, 3, 4, 7] },
            { kind: "vars", items: [{ name: "m", value: "3" }] },
          ],
        },
        {
          title: "The answer is between 1 and 6",
          body:
            "No gap can exceed the whole span: `7 - 1 = 6`. And a gap of at least 1 is always possible with distinct baskets.\n\nSo try `d` from 6 downward - the first `d` that fits all balls is the maximum.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "position (sorted)",
              values: [1, 2, 3, 4, 7],
              pointers: [
                { name: "first", index: 0 },
                { name: "last", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "7", op: "−", right: "1", result: "6" },
            { kind: "vars", items: [{ name: "d", value: "6 → 1" }] },
          ],
        },
        {
          title: "d = 6 → only 2 balls",
          body:
            "Greedy check: put the first ball at 1, then take the next basket at least 6 away. 2, 3 and 4 are all too close; only 7 qualifies (`7 - 1 = 6`).\n\nThat is 2 balls < m = 3, so `d = 6` is impossible.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "position (sorted)",
              values: [1, 2, 3, 4, 7],
              states: { 0: "found", 1: "out", 2: "out", 3: "out", 4: "found" },
              connectors: [{ from: 0, to: 4, label: "6", tone: "mint" }],
            },
            { kind: "calc", left: "7", op: "−", right: "1", result: "6", verdict: "match", verdictText: "6 ≥ 6 → place 7" },
            {
              kind: "vars",
              items: [
                { name: "d", value: "6" },
                { name: "count", value: "2" },
                { name: "need", value: "3" },
              ],
            },
          ],
        },
        {
          title: "d = 5 → still 2",
          body:
            "Same placement: from 1, the closest allowed basket is still 7, because `4 - 1 = 3 < 5`.\n\n`count = 2 < 3` → try a smaller gap.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "position (sorted)",
              values: [1, 2, 3, 4, 7],
              states: { 0: "found", 1: "out", 2: "out", 3: "out", 4: "found" },
              connectors: [{ from: 0, to: 4, label: "6", tone: "mint" }],
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3", verdict: "too-small", verdictText: "3 < 5 → skip 4" },
            {
              kind: "vars",
              items: [
                { name: "d", value: "5" },
                { name: "count", value: "2" },
                { name: "need", value: "3" },
              ],
            },
          ],
        },
        {
          title: "d = 4 → still 2",
          body:
            "Even at 4, the first ball is so far left that only 7 can follow it: `7 - 1 = 6 ≥ 4`.\n\nAgain `count = 2 < 3`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "position (sorted)",
              values: [1, 2, 3, 4, 7],
              states: { 0: "found", 1: "out", 2: "out", 3: "out", 4: "found" },
              connectors: [{ from: 0, to: 4, label: "6", tone: "mint" }],
            },
            { kind: "calc", left: "7", op: "−", right: "1", result: "6", verdict: "match", verdictText: "6 ≥ 4 → place 7" },
            {
              kind: "vars",
              items: [
                { name: "d", value: "4" },
                { name: "count", value: "2" },
                { name: "need", value: "3" },
              ],
            },
          ],
        },
        {
          title: "d = 3 → place 1, 4, 7",
          body:
            "Now 4 qualifies after 1 (`4 - 1 = 3`) and 7 qualifies after 4 (`7 - 4 = 3`).\n\n`count = 3 = m` - the greedy check passes.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "position (sorted)",
              values: [1, 2, 3, 4, 7],
              states: { 0: "found", 1: "out", 2: "out", 3: "found", 4: "found" },
              connectors: [
                { from: 0, to: 3, label: "3", tone: "mint" },
                { from: 3, to: 4, label: "3", tone: "mint" },
              ],
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3", verdict: "match", verdictText: "3 ≥ 3 → place 4" },
            { kind: "vars", items: [{ name: "count", value: "3", state: "new" }, { name: "m", value: "3" }] },
          ],
        },
        {
          title: "Return d = 3",
          body:
            "The first gap that fits all three balls while scanning down is 3 - no larger gap works.\n\nBut this examined 4 candidate gaps; with coordinates up to 10⁹ the loop could run a billion times.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "balls at 1, 4 and 7" },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search the answer",
      tagline: "If gap d works, every smaller gap works - so the feasible values form a prefix and can be binary searched.",
      time: "O(n log n + n·log R), R = max gap",
      space: "O(1)",
      pseudocode: [
        "can_place(d): greedily place balls, return count >= m",
        "position.sort()",
        "left, right = 1, position[-1] - position[0]",
        "while left <= right:",
        "    mid = left + (right - left) // 2",
        "    if can_place(mid):",
        "        left = mid + 1",
        "    else:",
        "        right = mid - 1",
        "return right",
      ],
      code: `def can_place(position, m, d):
    count, prev = 1, position[0]
    for p in position[1:]:
        if p - prev >= d:
            count += 1
            prev = p
    return count >= m

def max_distance(position, m):
    position.sort()
    left, right = 1, position[-1] - position[0]
    while left <= right:
        mid = left + (right - left) // 2
        if can_place(position, m, mid):
            left = mid + 1
        else:
            right = mid - 1
    return right`,
      steps: [
        {
          title: "Sort first",
          body:
            "Both the greedy check and the search range need sorted baskets: `[1, 2, 3, 4, 7]`.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [{ kind: "array", label: "position (sorted)", values: [1, 2, 3, 4, 7] }],
        },
        {
          title: "Search window: 1..6",
          body:
            "`left = 1` is the smallest gap, `right = 7 - 1 = 6` the largest. The key property: if a gap `d` is achievable, every smaller gap is achievable too.\n\nSo the feasible values form a prefix `1..answer` - perfect for binary search.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "possible gaps",
              values: [1, 2, 3, 4, 5, 6],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 5, tone: "mint" },
              ],
              caption: "cell i holds gap i + 1",
            },
            { kind: "calc", left: "7", op: "−", right: "1", result: "6" },
          ],
        },
        {
          title: "mid = 1 + 5 // 2 = 3",
          body:
            "`mid = left + (right - left) // 2`. Compute the offset first: `(6 - 1) // 2 = 5 // 2 = 2`, then `1 + 2 = 3`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "possible gaps",
              values: [1, 2, 3, 4, 5, 6],
              states: { 2: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 2 },
                { name: "right", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", label: "(right − left) // 2", left: "5", op: "//", right: "2", result: "2" },
            { kind: "vars", items: [{ name: "mid", value: "3", state: "new" }] },
          ],
        },
        {
          title: "can_place(3): yes",
          body:
            "Greedy: first ball at 1, next allowed basket is 4 (`4 - 1 = 3`), then 7 (`7 - 4 = 3`). 2 and 3 are skipped as too close.\n\n`count = 3 ≥ m` → gap 3 is achievable.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "position (sorted)",
              values: [1, 2, 3, 4, 7],
              states: { 0: "found", 1: "out", 2: "out", 3: "found", 4: "found" },
              connectors: [
                { from: 0, to: 3, label: "3", tone: "mint" },
                { from: 3, to: 4, label: "3", tone: "mint" },
              ],
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3", verdict: "match", verdictText: "place 4" },
            { kind: "calc", left: "7", op: "−", right: "4", result: "3", verdict: "match", verdictText: "place 7" },
          ],
        },
        {
          title: "3 works → left = 4",
          body:
            "We want the maximum, so a working `mid` means the answer is at least 3 - discard everything at or below it and search higher with `left = mid + 1 = 4`.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "possible gaps",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "mid = 4 + 2 // 2 = 5",
          body:
            "New window 4..6: `(6 - 4) // 2 = 1`, so `mid = 4 + 1 = 5`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "possible gaps",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "found", 1: "found", 2: "found", 4: "compare" },
              pointers: [
                { name: "left", index: 3 },
                { name: "mid", index: 4 },
                { name: "right", index: 5, tone: "mint" },
              ],
            },
            { kind: "calc", label: "(right − left) // 2", left: "2", op: "//", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "mid", value: "5", state: "new" }] },
          ],
        },
        {
          title: "can_place(5): no",
          body:
            "From 1, only 7 is far enough (`7 - 1 = 6 ≥ 5`); 4 is `3 < 5` away. `count = 2 < 3` → gap 5 is impossible.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "position (sorted)",
              values: [1, 2, 3, 4, 7],
              states: { 0: "found", 1: "out", 2: "out", 3: "out", 4: "found" },
              connectors: [{ from: 0, to: 4, label: "6", tone: "mint" }],
            },
            { kind: "calc", left: "7", op: "−", right: "1", result: "6", verdict: "match", verdictText: "6 ≥ 5 → place 7" },
            { kind: "vars", items: [{ name: "count", value: "2" }, { name: "m", value: "3" }] },
          ],
        },
        {
          title: "5 fails → right = 4",
          body:
            "If 5 is impossible, every gap larger than 5 is impossible too (a larger gap would have been even harder). So drop the whole upper side: `right = mid - 1 = 4`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "possible gaps",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "found", 1: "found", 2: "found", 4: "out", 5: "out" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
          ],
        },
        {
          title: "mid = 4 + 0 // 2 = 4",
          body: "Window 4..4: `(4 - 4) // 2 = 0`, so `mid = 4`.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "possible gaps",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "compare", 4: "out", 5: "out" },
              pointers: [
                { name: "left", index: 3 },
                { name: "mid", index: 3 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", label: "(right − left) // 2", left: "0", op: "//", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "mid", value: "4", state: "new" }] },
          ],
        },
        {
          title: "can_place(4): no",
          body:
            "From 1, basket 4 is only `4 - 1 = 3` away, so it is skipped; 7 is placed (`6 ≥ 4`). `count = 2 < 3` → gap 4 is impossible.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "position (sorted)",
              values: [1, 2, 3, 4, 7],
              states: { 0: "found", 1: "out", 2: "out", 3: "out", 4: "found" },
              connectors: [{ from: 0, to: 4, label: "6", tone: "mint" }],
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3", verdict: "too-small", verdictText: "3 < 4 → skip 4" },
            { kind: "vars", items: [{ name: "count", value: "2" }, { name: "m", value: "3" }] },
          ],
        },
        {
          title: "4 fails → right = 3",
          body:
            "Drop 4 as well: `right = 4 - 1 = 3`. Now `left = 4` is greater than `right = 3` - the window is empty and the loop ends.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "possible gaps",
              values: [1, 2, 3, 4, 5, 6],
              states: { 0: "found", 1: "found", 2: "found", 3: "out", 4: "out", 5: "out" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
          ],
        },
        {
          title: "Return right = 3",
          body:
            "`right` holds the largest gap that ever passed a check, because it only moves down after a failure. Answer: 3.\n\nOnly 3 checks instead of scanning 6 gaps - and with a coordinate range of 10⁹ the saving becomes enormous.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "balls at 1, 4 and 7 · O(n log n + n log R)" },
          ],
        },
      ],
    },
  ],
};
