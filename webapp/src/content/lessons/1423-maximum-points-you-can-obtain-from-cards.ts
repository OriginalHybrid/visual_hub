import type { Lesson } from "../../lib/types";

export const maximumPointsYouCanObtainFromCards: Lesson = {
  question: 1423,
  statement:
    "There are several cards arranged in a row, each with a number of points. In one step you take the leftmost or the rightmost card. You must take exactly `k` cards. Return the maximum points you can collect.",
  example: {
    input: "cardPoints = [1,2,3,4,5,6,1], k = 3",
    output: "12",
    explanation: "Take 1 from the right, then 6, then 5: 1 + 6 + 5 = 12 is the best possible.",
  },
  tags: ["Array", "Prefix Sum", "Sliding Window"],
  approaches: [
    {
      id: "recursive-brute-force",
      name: "Recursive brute force",
      tagline: "At every pick, try both ends and keep the better branch.",
      time: "O(2^k)",
      space: "O(k)",
      pseudocode: [
        "take(l, r, left):               # left = cards still to take",
        "    if left == 0: return 0",
        "    a = cards[l] + take(l+1, r, left-1)",
        "    b = cards[r] + take(l, r-1, left-1)",
        "    return max(a, b)",
        "return take(0, n-1, k)",
      ],
      code: `def max_score(cards, k):
    def take(l, r, left):
        if left == 0:
            return 0
        return max(cards[l] + take(l + 1, r, left - 1),
                   cards[r] + take(l, r - 1, left - 1))
    return take(0, len(cards) - 1, k)`,
      steps: [
        {
          title: "A fork at every pick",
          body:
            "`take(l, r, left)` means: the remaining row is `cards[l..r]` and we still have to pick `left` cards. Each call tries the left end and the right end.\n\nWith `k = 3` that is 2³ = **8** root-to-leaf paths - small here, but exponential for large `k`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "cards",
              values: [1, 2, 3, 4, 5, 6, 1],
              pointers: [
                { name: "l", index: 0 },
                { name: "r", index: 6, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "3" },
                { name: "paths", value: "8" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First pick: take the left 1",
          body:
            "The recursion always explores the left branch first. Taking `cards[0] = 1` shrinks the row to `cards[1..6]` and leaves 2 picks.\n\nThe new call waits on top of the old one - a stack of pending decisions.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "cards",
              values: [1, 2, 3, 4, 5, 6, 1],
              states: { 0: "found" },
              pointers: [
                { name: "l", index: 1 },
                { name: "r", index: 6, tone: "mint" },
              ],
              window: { from: 1, to: 6 },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "take(1, 6, 2)", args: "picked 1", state: "active" },
                { name: "take(0, 6, 3)", args: "waiting for max", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Second pick: take the left 2",
          body:
            "Again down the left branch: `cards[1] = 2` is taken, so the running total is `1 + 2 = 3` and 1 pick remains.\n\nNothing has been decided yet - the stack is three calls deep.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "cards",
              values: [1, 2, 3, 4, 5, 6, 1],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "l", index: 2 },
                { name: "r", index: 6, tone: "mint" },
              ],
              window: { from: 2, to: 6 },
            },
            { kind: "calc", label: "picked so far", left: "1", op: "+", right: "2", result: "3" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "take(2, 6, 1)", args: "picked 1 + 2", state: "active" },
                { name: "take(1, 6, 2)", args: "waiting for max", state: "waiting" },
                { name: "take(0, 6, 3)", args: "waiting for max", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Third pick: left 3 bottoms out",
          body:
            "Take `cards[2] = 3`: the total for this path is `3 + 3 = 6`. The next call has `left = 0`, so it returns 0 and the branch is a leaf.\n\nFirst complete path LLL, worth 6 - `best` becomes 6.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "cards",
              values: [1, 2, 3, 4, 5, 6, 1],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [
                { name: "l", index: 3 },
                { name: "r", index: 6, tone: "mint" },
              ],
              window: { from: 3, to: 6 },
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "3",
              result: "6",
              verdict: "match",
              verdictText: "first leaf → best 6",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "take(3, 6, 0)", args: "left = 0 → return 0", state: "returning" },
                { name: "take(2, 6, 1)", args: "computing max", state: "active" },
                { name: "take(1, 6, 2)", args: "waiting", state: "waiting" },
                { name: "take(0, 6, 3)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Backtrack: the sibling leaf scores 4",
          body:
            "The parent at `take(2, 6, 1)` still has its right branch: take `cards[6] = 1` instead. That path is `1 + 2 + 1 = 4`.\n\n`max(6, 4) = 6`, so this whole subtree contributes 6.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "cards",
              values: [1, 2, 3, 4, 5, 6, 1],
              states: { 0: "found", 1: "found", 6: "found" },
              pointers: [
                { name: "l", index: 2 },
                { name: "r", index: 5, tone: "mint" },
              ],
              window: { from: 2, to: 5 },
            },
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdict: "too-small",
              verdictText: "4 < best 6",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "take(2, 5, 0)", args: "left = 0 → return 0", state: "returning" },
                { name: "take(2, 6, 1)", args: "max(3, 1) = 3 · path 3 + 3 = 6", state: "active" },
                { name: "take(1, 6, 2)", args: "waiting", state: "waiting" },
                { name: "take(0, 6, 3)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "The best leaf: right, right, right",
          body:
            "The search keeps unwinding and trying the other side. The winning path takes `1` from the right, then `6`, then `5`: `1 + 6 = 7`, `7 + 5 = 12`.\n\nEvery other leaf was smaller, so `best = 12`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "cards",
              values: [1, 2, 3, 4, 5, 6, 1],
              states: { 4: "found", 5: "found", 6: "found" },
              pointers: [
                { name: "l", index: 0 },
                { name: "r", index: 3, tone: "mint" },
              ],
              window: { from: 0, to: 3 },
            },
            { kind: "calc", left: "1", op: "+", right: "6", result: "7" },
            {
              kind: "calc",
              left: "7",
              op: "+",
              right: "5",
              result: "12",
              verdict: "match",
              verdictText: "new best 12",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "take(0, 3, 0)", args: "left = 0 → return 0", state: "returning" },
                { name: "take(0, 4, 1)", args: "max(1, 5) = 5", state: "active" },
                { name: "take(0, 5, 2)", args: "max(7, 11) = 11", state: "active" },
                { name: "take(0, 6, 3)", args: "max(8, 12) = 12", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return 12",
          body:
            "After all 8 leaves the top call returns 12. The recursion is correct but re-explores the same subproblems over and over - the next approaches avoid that.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "answer", label: "return", value: "12", sub: "best of all 2³ paths" },
          ],
        },
      ],
    },
    {
      id: "prefix-sums-both-ends",
      name: "Prefix sums from both ends",
      tagline: "Any play is i cards from the left plus k-i from the right - build both sums and try every i.",
      time: "O(k)",
      space: "O(k)",
      pseudocode: [
        "left[i] = sum of the first i cards      # i = 0..k",
        "right[j] = sum of the last j cards      # j = 0..k",
        "best = 0",
        "for i in 0..k:",
        "    best = max(best, left[i] + right[k - i])",
        "return best",
      ],
      code: `def max_score(cards, k):
    n = len(cards)
    left = [0] * (k + 1)
    for i in range(k):
        left[i + 1] = left[i] + cards[i]
    right = [0] * (k + 1)
    for j in range(k):
        right[j + 1] = right[j] + cards[n - 1 - j]
    return max(left[i] + right[k - i] for i in range(k + 1))`,
      steps: [
        {
          title: "Build left sums",
          body:
            "`left[i]` is the sum of the first `i` cards, so `left[0] = 0` and each entry adds one more card: 0, 1, 3, 6.\n\nFor example `left[3] = left[2] + cards[2] = 3 + 3 = 6`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "cards",
              values: [1, 2, 3, 4, 5, 6, 1],
              window: { from: 0, to: 2 },
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "calc", label: "i = 2", left: "3", op: "+", right: "3", result: "6" },
            {
              kind: "hash",
              label: "left[i] · first i cards",
              entries: [
                { key: "left[0]", value: "0" },
                { key: "left[1]", value: "1" },
                { key: "left[2]", value: "3" },
                { key: "left[3]", value: "6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Build right sums",
          body:
            "`right[j]` is the sum of the last `j` cards: 0, 1, 7, 12 - the last three cards are 5, 6, 1.\n\nFor example `right[3] = right[2] + cards[4] = 7 + 5 = 12`.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "cards",
              values: [1, 2, 3, 4, 5, 6, 1],
              window: { from: 4, to: 6 },
              states: { 4: "active", 5: "visited", 6: "visited" },
            },
            { kind: "calc", label: "j = 2", left: "7", op: "+", right: "5", result: "12" },
            {
              kind: "hash",
              label: "right[j] · last j cards",
              entries: [
                { key: "right[0]", value: "0" },
                { key: "right[1]", value: "1" },
                { key: "right[2]", value: "7" },
                { key: "right[3]", value: "12", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 0: all three from the right",
          body:
            "Try taking 0 cards from the left and `k - 0 = 3` from the right: `0 + 12 = 12`.\n\nThat is the path 1 → 6 → 5 read from the far end, and it sets `best = 12`.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "cards",
              values: [1, 2, 3, 4, 5, 6, 1],
              states: { 4: "found", 5: "found", 6: "found" },
              window: { from: 4, to: 6 },
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "12",
              result: "12",
              verdict: "match",
              verdictText: "new best 12",
            },
            { kind: "vars", items: [{ name: "best", value: "12", state: "found" }] },
          ],
        },
        {
          title: "i = 1: one left, two right",
          body:
            "`left[1] + right[2] = 1 + 7 = 8` - take card 1, then the last two cards 6 and 1.\n\n`8 < 12`, so `best` does not change.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "cards",
              values: [1, 2, 3, 4, 5, 6, 1],
              states: { 0: "found", 5: "found", 6: "found" },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "7",
              result: "8",
              verdict: "too-small",
              verdictText: "8 < best 12",
            },
            { kind: "vars", items: [{ name: "best", value: "12", state: "found" }] },
          ],
        },
        {
          title: "i = 2 and i = 3 are smaller",
          body:
            "`i = 2`: 3 + 1 = 4 (cards 1, 2 and the last 1). `i = 3`: 6 + 0 = 6 (the first three cards).\n\nAll four splits are checked, and the maximum stays 12.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "score by split",
              entries: [
                { key: "i = 0", value: "0 + 12 = 12", state: "found" },
                { key: "i = 1", value: "1 + 7 = 8" },
                { key: "i = 2", value: "3 + 1 = 4" },
                { key: "i = 3", value: "6 + 0 = 6" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "12", state: "found" }] },
          ],
        },
        {
          title: "Return 12",
          body:
            "Trying every split costs O(k) sums once both prefix tables exist, and each table is O(k) - a huge improvement over 2^k.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "answer", label: "return", value: "12", sub: "O(k) time · O(k) space" },
          ],
        },
      ],
    },
    {
      id: "sliding-window-middle",
      name: "Sliding window on the middle",
      tagline: "Taking k cards from the ends leaves n-k consecutive cards - minimize what you leave behind.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = sum(cards)",
        "window = n - k",
        "curr = sum of the first window cards",
        "least = curr",
        "for right in window..n-1:",
        "    curr += cards[right] - cards[right - window]",
        "    least = min(least, curr)",
        "return total - least",
      ],
      code: `def max_score(cards, k):
    n = len(cards)
    total = sum(cards)
    window = n - k
    curr = sum(cards[:window])
    least = curr
    for right in range(window, n):
        curr += cards[right] - cards[right - window]
        least = min(least, curr)
    return total - least`,
      steps: [
        {
          title: "Flip the problem",
          body:
            "If you take `k` cards from the two ends, exactly `n - k` cards stay in the middle - and they are consecutive.\n\nSo maximizing what you take is the same as **minimizing** the sum of a window of length `n - k = 4`. The total is 22.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "cards",
              values: [1, 2, 3, 4, 5, 6, 1],
              window: { from: 0, to: 3 },
              caption: "the cards left behind must be one consecutive block",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "22" },
                { name: "window", value: "4" },
                { name: "k", value: "3" },
              ],
            },
          ],
        },
        {
          title: "First window: 1+2+3+4 = 10",
          body:
            "The initial window covers indices 0-3. Its sum is `(1 + 2 + 3) + 4 = 10`.\n\nNothing has been compared yet: `least` starts as this first sum.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "cards",
              values: [1, 2, 3, 4, 5, 6, 1],
              window: { from: 0, to: 3 },
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "calc", label: "curr = (1+2+3) + 4", left: "6", op: "+", right: "4", result: "10" },
            {
              kind: "vars",
              items: [
                { name: "curr", value: "10" },
                { name: "least", value: "10" },
              ],
            },
          ],
        },
        {
          title: "Slide right: add 5, drop 1",
          body:
            "Move the window one step: it gains `cards[4] = 5` and loses `cards[0] = 1`.\n\n`10 + 5 = 15`, then `15 - 1 = 14`. Since 14 > 10, `least` stays 10.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "cards",
              values: [1, 2, 3, 4, 5, 6, 1],
              window: { from: 1, to: 4 },
              states: { 0: "muted", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "right", index: 4, tone: "mint" }],
            },
            { kind: "calc", left: "10", op: "+", right: "5", result: "15" },
            {
              kind: "calc",
              left: "15",
              op: "−",
              right: "1",
              result: "14",
              verdict: "too-big",
              verdictText: "14 > least 10",
            },
          ],
        },
        {
          title: "Slide again: add 6, drop 2",
          body:
            "`14 + 6 = 20`, then `20 - 2 = 18`. Still bigger than 10, so `least` is unchanged.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "cards",
              values: [1, 2, 3, 4, 5, 6, 1],
              window: { from: 2, to: 5 },
              states: { 1: "muted", 2: "visited", 3: "visited", 4: "visited", 5: "active" },
              pointers: [{ name: "right", index: 5, tone: "mint" }],
            },
            { kind: "calc", left: "14", op: "+", right: "6", result: "20" },
            {
              kind: "calc",
              left: "20",
              op: "−",
              right: "2",
              result: "18",
              verdict: "too-big",
              verdictText: "18 > least 10",
            },
          ],
        },
        {
          title: "Last slide: add 1, drop 3",
          body:
            "`18 + 1 = 19`, then `19 - 3 = 16`. The four window sums are 10, 14, 18, 16 - the minimum is still 10.\n\nThat minimum window `[1,2,3,4]` is exactly what remains when you take the right-hand cards 5, 6, 1.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "cards",
              values: [1, 2, 3, 4, 5, 6, 1],
              window: { from: 3, to: 6 },
              states: { 2: "muted", 3: "visited", 4: "visited", 5: "visited", 6: "active" },
              pointers: [{ name: "right", index: 6, tone: "mint" }],
            },
            { kind: "calc", left: "18", op: "+", right: "1", result: "19" },
            {
              kind: "calc",
              left: "19",
              op: "−",
              right: "3",
              result: "16",
              verdict: "too-big",
              verdictText: "16 > least 10",
            },
          ],
        },
        {
          title: "Return total − least = 12",
          body:
            "Best taken = everything minus what we are forced to leave: `22 - 10 = 12`.\n\nOne pass over the array, one running sum - O(n) time and O(1) space.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "22", op: "−", right: "10", result: "12", verdict: "match" },
            { kind: "answer", label: "return", value: "12", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
