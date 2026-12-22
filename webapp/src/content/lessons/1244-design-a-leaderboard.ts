import type { Lesson } from "../../lib/types";

export const designALeaderboard: Lesson = {
  question: 1244,
  statement:
    "Design a `Leaderboard` class: `addScore(playerId, score)` adds `score` to that player's total, `top(K)` returns the sum of the `K` highest scores, and `reset(playerId)` removes the player's score. Players start with no score.",
  example: {
    input:
      '["Leaderboard","addScore","addScore","addScore","addScore","addScore","top","reset","reset","addScore","top"] [[],[1,73],[2,56],[3,39],[4,51],[5,4],[1],[1],[2],[2,51],[3]]',
    output: "[null,null,null,null,null,null,73,null,null,null,141]",
    explanation:
      "After the five adds the best score is player 1 with 73. Resetting players 1 and 2 removes them, then player 2 returns with 51: top(3) = 51 + 51 + 39 = 141.",
  },
  tags: ["Design", "Hash Table", "Sorting"],
  approaches: [
    {
      id: "hash-sort",
      name: "Hash map + sort",
      tagline: "Store each player's score in a dict and sort all scores on every top call.",
      time: "O(1) add · O(n log n) top · O(1) reset",
      space: "O(n)",
      pseudocode: [
        "scores = {}                  # playerId -> score",
        "addScore(playerId, score):",
        "    scores[playerId] += score",
        "top(K):",
        "    ordered = sorted(scores.values(), reverse=True)",
        "    return sum(ordered[:K])",
        "reset(playerId):",
        "    scores.pop(playerId, None)",
      ],
      code: `class Leaderboard:
    def __init__(self):
        self.scores = {}

    def addScore(self, playerId, score):
        self.scores[playerId] = self.scores.get(playerId, 0) + score

    def top(self, K):
        ordered = sorted(self.scores.values(), reverse=True)
        return sum(ordered[:K])

    def reset(self, playerId):
        self.scores.pop(playerId, None)`,
      steps: [
        {
          title: "addScore(1, 73)",
          body:
            "The board is just a dictionary: player id -> total score. The first add creates the entry `1 -> 73`.\n\nRepeated adds for the same player would accumulate into the same key.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "hash", label: "scores", entries: [{ key: "1", value: "73", state: "new" }] },
          ],
        },
        {
          title: "Four more players join",
          body:
            "`addScore(2, 56)`, `(3, 39)`, `(4, 51)` and `(5, 4)` fill the board. Nothing is ordered yet - the dict only answers \"what is this player's score?\" in O(1).",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "scores",
              entries: [
                { key: "1", value: "73" },
                { key: "2", value: "56" },
                { key: "3", value: "39" },
                { key: "4", value: "51" },
                { key: "5", value: "4" },
              ],
            },
          ],
        },
        {
          title: "top(1): sort every score",
          body:
            "`top` has no ordering to rely on, so it materializes all values and sorts them descending: `[73, 56, 51, 39, 4]`.\n\nOnly then can it slice the first K.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: [73, 56, 51, 39, 4],
              caption: "sorted descending",
            },
            { kind: "vars", items: [{ name: "K", value: "1" }] },
          ],
        },
        {
          title: "top(1) = 73",
          body:
            "Sum the first K = 1 values: just 73. Return it.\n\nEvery top call repeats this full sort, even if nothing changed in between.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: [73, 56, 51, 39, 4],
              states: { 0: "found" },
              window: { from: 0, to: 0 },
            },
            { kind: "vars", items: [{ name: "returned", value: "73", state: "found" }] },
          ],
        },
        {
          title: "reset(1) and reset(2)",
          body:
            "Reset simply deletes the key - the player disappears from the board, and from every future sort.\n\nRemaining: players 3, 4 and 5 with 39, 51 and 4.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "scores",
              entries: [
                { key: "3", value: "39" },
                { key: "4", value: "51" },
                { key: "5", value: "4" },
              ],
            },
          ],
        },
        {
          title: "addScore(2, 51)",
          body:
            "Player 2 re-enters with a fresh total of 51. The dict now holds four players.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "scores",
              entries: [
                { key: "3", value: "39" },
                { key: "4", value: "51" },
                { key: "5", value: "4" },
                { key: "2", value: "51", state: "new" },
              ],
            },
          ],
        },
        {
          title: "top(3): sort again",
          body:
            "Sort the four current values descending: `[51, 51, 39, 4]`. The two 51s come from players 4 and 2 - the dict no longer remembers which was which, and the sum does not care.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "ordered", values: [51, 51, 39, 4] },
            { kind: "vars", items: [{ name: "K", value: "3" }] },
          ],
        },
        {
          title: "top(3) = 141",
          body:
            "Sum the first three: `51 + 51 + 39 = 141`. Return it.\n\nThe design is correct and tiny; the cost is re-sorting everything on each query. The next approaches keep the scores ordered as they change.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "ordered",
              values: [51, 51, 39, 4],
              states: { 0: "found", 1: "found", 2: "found" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "51 + 51",
              op: "+",
              right: "39",
              result: "141",
              verdict: "match",
              verdictText: "top three summed",
            },
            {
              kind: "answer",
              label: "top returns",
              value: "[73, 141]",
              sub: "top(1) then top(3)",
            },
          ],
        },
      ],
    },
    {
      id: "sorted-list",
      name: "Sorted score list",
      tagline: "Keep every score in an ordered list so top(K) is just the last K entries.",
      time: "O(n) add · O(K) top · O(n) reset",
      space: "O(n)",
      pseudocode: [
        "scores = {}                  # playerId -> score",
        "ranked = []                  # every score, ascending",
        "addScore(playerId, score):",
        "    old = scores.get(playerId, 0)",
        "    if playerId in scores: remove old from ranked",
        "    scores[playerId] = old + score",
        "    insert old + score into ranked",
        "top(K):",
        "    return sum(ranked[-K:])",
        "reset(playerId):",
        "    if playerId in scores:",
        "        remove scores[playerId] from ranked",
        "        delete it from scores",
      ],
      code: `import bisect

class Leaderboard:
    def __init__(self):
        self.scores = {}
        self.ranked = []

    def addScore(self, playerId, score):
        old = self.scores.get(playerId, 0)
        if playerId in self.scores:
            self.ranked.pop(bisect.bisect_left(self.ranked, old))
        self.scores[playerId] = old + score
        bisect.insort(self.ranked, old + score)

    def top(self, K):
        return sum(self.ranked[-K:])

    def reset(self, playerId):
        if playerId in self.scores:
            old = self.scores.pop(playerId)
            self.ranked.pop(bisect.bisect_left(self.ranked, old))`,
      steps: [
        {
          title: "addScore(1, 73): old = 0",
          body:
            "Two structures: the dict for per-player totals, and `ranked` - a plain list kept in ascending order.\n\nFor a new player `old = 0` and there is nothing to remove; 73 is inserted, so `ranked = [73]`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "scores", entries: [{ key: "1", value: "73", state: "new" }] },
            { kind: "array", label: "ranked", values: [73], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "old", value: "0" }] },
          ],
        },
        {
          title: "Four more adds",
          body:
            "Each add inserts its score in order: after `(2, 56)`, `(3, 39)`, `(4, 51)`, `(5, 4)` the list is `[4, 39, 51, 56, 73]`.\n\nInsertion shifts the larger elements right - that is the hidden O(n) cost.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "ranked",
              values: [4, 39, 51, 56, 73],
              caption: "ascending",
            },
            {
              kind: "hash",
              label: "scores",
              entries: [
                { key: "1", value: "73" },
                { key: "2", value: "56" },
                { key: "3", value: "39" },
                { key: "4", value: "51" },
                { key: "5", value: "4" },
              ],
            },
          ],
        },
        {
          title: "top(1): read from the end",
          body:
            "The largest scores sit at the end of the ascending list. `ranked[-1:]` is `[73]`, so the sum is 73 - no sorting at all.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "ranked",
              values: [4, 39, 51, 56, 73],
              window: { from: 4, to: 4 },
              states: { 4: "found" },
            },
            { kind: "vars", items: [{ name: "K", value: "1" }, { name: "returned", value: "73" }] },
          ],
        },
        {
          title: "reset(1): remove 73",
          body:
            "Find 73 with binary search (`bisect_left` gives its index in O(log n)) and pop it. The dict entry goes too.\n\n`ranked = [4, 39, 51, 56]`.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            { kind: "array", label: "ranked", values: [4, 39, 51, 56] },
            {
              kind: "hash",
              label: "scores",
              entries: [
                { key: "2", value: "56" },
                { key: "3", value: "39" },
                { key: "4", value: "51" },
                { key: "5", value: "4" },
              ],
            },
            { kind: "vars", items: [{ name: "removed", value: "73", state: "muted" }] },
          ],
        },
        {
          title: "reset(2): remove 56",
          body:
            "Same operation: 56 is located and popped, leaving `ranked = [4, 39, 51]`.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            { kind: "array", label: "ranked", values: [4, 39, 51] },
            {
              kind: "hash",
              label: "scores",
              entries: [
                { key: "3", value: "39" },
                { key: "4", value: "51" },
                { key: "5", value: "4" },
              ],
            },
            { kind: "vars", items: [{ name: "removed", value: "56", state: "muted" }] },
          ],
        },
        {
          title: "addScore(2, 51)",
          body:
            "Player 2 is new again (`old = 0`, no removal), so 51 is simply inserted: `ranked = [4, 39, 51, 51]`.\n\nIf player 2 already had a score, the old value would be popped first so the list never holds stale numbers.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "array", label: "ranked", values: [4, 39, 51, 51], states: { 3: "active" } },
            {
              kind: "hash",
              label: "scores",
              entries: [
                { key: "3", value: "39" },
                { key: "4", value: "51" },
                { key: "5", value: "4" },
                { key: "2", value: "51", state: "new" },
              ],
            },
          ],
        },
        {
          title: "top(3): last three",
          body:
            "`ranked[-3:]` is `[39, 51, 51]`, and `39 + 51 + 51 = 141`. The answer is read off the end of the list in O(K).",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "ranked",
              values: [4, 39, 51, 51],
              window: { from: 1, to: 3 },
              states: { 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "answer",
              label: "top returns",
              value: "[73, 141]",
              sub: "O(K) per top, O(n) per add",
            },
          ],
        },
      ],
    },
    {
      id: "quickselect",
      name: "Quickselect",
      tagline: "Find the K-th largest score in linear time, then sum everything above the cut.",
      time: "O(1) add · O(n) average top · O(1) reset",
      space: "O(n)",
      pseudocode: [
        "scores = {}                    # playerId -> score",
        "addScore(playerId, score):",
        "    scores[playerId] += score",
        "top(K):",
        "    nums = list(scores.values())",
        "    lo, hi, cut = 0, len(nums)-1, K-1",
        "    while lo <= hi:                  # quickselect",
        "        pivot = nums[hi]",
        "        store = lo",
        "        for i in lo .. hi-1:",
        "            if nums[i] > pivot:",
        "                swap nums[i], nums[store]; store += 1",
        "        swap nums[hi], nums[store]",
        "        if store == cut: break",
        "        elif store > cut: hi = store - 1",
        "        else: lo = store + 1",
        "    return sum(nums[:K])",
        "reset(playerId):",
        "    scores.pop(playerId, None)",
      ],
      code: `class Leaderboard:
    def __init__(self):
        self.scores = {}

    def addScore(self, playerId, score):
        self.scores[playerId] = self.scores.get(playerId, 0) + score

    def top(self, K):
        nums = list(self.scores.values())
        lo, hi, cut = 0, len(nums) - 1, K - 1
        while lo <= hi:                       # quickselect
            pivot = nums[hi]
            store = lo
            for i in range(lo, hi):
                if nums[i] > pivot:
                    nums[i], nums[store] = nums[store], nums[i]
                    store += 1
            nums[hi], nums[store] = nums[store], nums[hi]
            if store == cut:
                break
            elif store > cut:
                hi = store - 1
            else:
                lo = store + 1
        return sum(nums[:K])

    def reset(self, playerId):
        self.scores.pop(playerId, None)`,
      steps: [
        {
          title: "After the same operations",
          body:
            "The board holds `{3: 39, 4: 51, 5: 4, 2: 51}`, and `top(3)` copies the values into `nums = [39, 51, 4, 51]`.\n\nWe need the 3 largest, i.e. everything left of index `cut = K - 1 = 2` once the array is partitioned.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "scores",
              entries: [
                { key: "3", value: "39" },
                { key: "4", value: "51" },
                { key: "5", value: "4" },
                { key: "2", value: "51" },
              ],
            },
            {
              kind: "array",
              label: "nums",
              values: [39, 51, 4, 51],
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 3, tone: "mint" },
                { name: "cut", index: 2, tone: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "K", value: "3" }, { name: "cut", value: "2" }] },
          ],
        },
        {
          title: "Pivot = nums[hi] = 51",
          body:
            "Quickselect partitions around one pivot. Take the last element, 51, and aim to put it at its final sorted position.\n\nEverything greater than the pivot will end up on its left.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [39, 51, 4, 51],
              states: { 3: "active" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 3, tone: "mint" },
                { name: "pivot", index: 3, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "pivot", value: "51" }, { name: "store", value: "0" }] },
          ],
        },
        {
          title: "i = 0: is 39 > 51?",
          body:
            "Scan left to right. 39 is not greater than the pivot, so it stays where it is and `store` does not move.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [39, 51, 4, 51],
              states: { 0: "compare", 3: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "store", index: 0, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "39",
              op: ">",
              right: "51",
              result: "False",
              verdict: "too-small",
              verdictText: "not greater than the pivot",
            },
          ],
        },
        {
          title: "i = 1, 2: 51 > 51 and 4 > 51",
          body:
            "The comparison is strict: 51 is **not** greater than 51, so it does not move left either. Then 4 also fails.\n\n`store` is still 0 - nothing was larger than the pivot.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [39, 51, 4, 51],
              states: { 1: "compare", 2: "compare", 3: "active" },
              pointers: [{ name: "store", index: 0, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "51",
              op: ">",
              right: "51",
              result: "False",
              verdictText: "equal is not greater",
            },
          ],
        },
        {
          title: "Place the pivot: swap into store",
          body:
            "Swap `nums[hi]` with `nums[store]`: 51 lands at index 0, 39 moves to the end.\n\n`nums = [51, 51, 4, 39]`, and the pivot's final position is `store = 0`.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [51, 51, 4, 39],
              states: { 0: "found" },
              pointers: [{ name: "store", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "store", value: "0" }, { name: "cut", value: "2" }] },
          ],
        },
        {
          title: "store 0 < cut 2 → go right",
          body:
            "The pivot sits at index 0, left of the cut. Everything at or before it is already decided, so the search continues in `[1, 3]`.",
          pseudoLine: 16,
          codeLine: 24,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [51, 51, 4, 39],
              states: { 0: "found" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi", index: 3, tone: "mint" },
                { name: "cut", index: 2, tone: "muted" },
              ],
            },
          ],
        },
        {
          title: "Pivot = nums[3] = 39",
          body:
            "Second round, same array, new pivot: the last element of the active range, 39.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [51, 51, 4, 39],
              states: { 3: "active" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "pivot", index: 3, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "pivot", value: "39" }, { name: "store", value: "1" }] },
          ],
        },
        {
          title: "Scan: 51 > 39 yes, 4 > 39 no",
          body:
            "At i = 1, 51 beats the pivot: swap it into `store = 1` (a no-op here) and increment `store` to 2.\n\nAt i = 2, 4 fails, so `store` stays 2.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [51, 51, 4, 39],
              states: { 1: "found", 2: "compare", 3: "active" },
              pointers: [{ name: "store", index: 2, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "51",
              op: ">",
              right: "39",
              result: "True",
              verdict: "match",
              verdictText: "larger → keep on the left",
            },
          ],
        },
        {
          title: "Place pivot 39 at index 2",
          body:
            "Swap `nums[hi] = 39` with `nums[store] = 4`: `nums = [51, 51, 39, 4]`, pivot position 2.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [51, 51, 39, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "out" },
              pointers: [{ name: "store", index: 2, tone: "mint" }],
            },
          ],
        },
        {
          title: "store == cut → sum the prefix",
          body:
            "The pivot landed exactly on the cut, so the first K entries are the K largest (in some order): `51 + 51 + 39 = 141`.\n\nNo full sort happened - each partition discards a side, for O(n) expected work.",
          note: {
            kind: "tip",
            title: "Why randomize the pivot",
            text: "Always taking the last element can hit O(n^2) on adversarial input. Picking a random pivot makes the expected time O(n) no matter the order of the scores.",
          },
          pseudoLine: 14,
          codeLine: 19,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [51, 51, 39, 4],
              states: { 0: "found", 1: "found", 2: "found", 3: "out" },
              window: { from: 0, to: 2 },
            },
            {
              kind: "calc",
              left: "51 + 51",
              op: "+",
              right: "39",
              result: "141",
              verdict: "match",
              verdictText: "the top three",
            },
            {
              kind: "answer",
              label: "top returns",
              value: "[73, 141]",
              sub: "O(n) average per top · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
