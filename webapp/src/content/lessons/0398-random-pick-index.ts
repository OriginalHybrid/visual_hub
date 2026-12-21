import type { Lesson } from "../../lib/types";

export const randomPickIndex: Lesson = {
  question: 398,
  statement:
    "Given an integer array `nums` that may contain duplicates and a `target` value, return a random index `i` such that `nums[i] == target`. Every matching index must have the same probability of being returned, and `pick` may be called many times.",
  example: {
    input: "nums = [1, 2, 3, 3, 3], pick(3)",
    output: "2, 3 or 4",
    explanation: "Three indexes hold 3, so each must be returned with probability 1/3.",
  },
  tags: ["Array", "Hash Table", "Random", "Reservoir Sampling"],
  approaches: [
    {
      id: "collect-then-choose",
      name: "Collect matches, then choose",
      tagline: "Scan the array, keep every matching index, pick one with a uniform draw.",
      time: "O(n) per pick",
      space: "O(n)",
      pseudocode: [
        "matches = []",
        "for i, x in enumerate(nums):",
        "    if x == target:",
        "        matches.append(i)",
        "k = randint(0, len(matches) - 1)",
        "return matches[k]",
      ],
      code: `def pick(nums, target):
    matches = []
    for i, x in enumerate(nums):
        if x == target:
            matches.append(i)
    k = random.randint(0, len(matches) - 1)
    return matches[k]`,
      steps: [
        {
          title: "Scan once, collect every match",
          body:
            "The most literal idea: walk the array, keep every index whose value equals `target`, then pick one uniformly at random.\n\nStart with `matches = []` and `i = 0`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "3" },
                { name: "matches", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "nums[0] = 1, nums[1] = 2 → skip",
          body: "Neither 1 nor 2 equals 3, so nothing is collected and `matches` stays empty.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 3],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "matches", value: "[]" }] },
          ],
        },
        {
          title: "nums[2] = 3 → matches = [2]",
          body: "A match at index 2: append it. From here the cell stays highlighted as collected.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 3],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "matches", value: "[2]", state: "new" }] },
          ],
        },
        {
          title: "nums[3] = 3 → matches = [2, 3]",
          body: "Second match at index 3 - appended.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 3],
              states: { 0: "out", 1: "out", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "vars", items: [{ name: "matches", value: "[2, 3]", state: "new" }] },
          ],
        },
        {
          title: "nums[4] = 3 → matches = [2, 3, 4]",
          body: "Third match at index 4. The scan is finished with three candidates.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 3],
              states: { 0: "out", 1: "out", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "vars", items: [{ name: "matches", value: "[2, 3, 4]", state: "new" }] },
          ],
        },
        {
          title: "Draw k = randint(0, 2) = 1",
          body:
            "Compute the range first: `len(matches) - 1 = 3 - 1 = 2`, so `k` is uniform in 0..2. Suppose the draw is 1.\n\nThe draw happens before anything is returned - the result depends only on it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "array",
              label: "matches",
              values: [2, 3, 4],
              pointers: [{ name: "k", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "k = randint(0, 2)", value: "1", state: "active" }] },
          ],
        },
        {
          title: "return matches[1] = 3",
          body:
            "Return the element at that position: `matches[1] = 3`.\n\nEach candidate had probability 1/3 because `k` is uniform over the three positions.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Cost per pick",
            text: "Every call rescans the whole array - O(n) - and the worst-case matches list is O(n) memory. Calling pick many times repeats the same scan.",
          },
          visual: [
            {
              kind: "array",
              label: "matches",
              values: [2, 3, 4],
              states: { 1: "found" },
              pointers: [{ name: "k", index: 1, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "3", sub: "index 3 holds 3" },
          ],
        },
      ],
    },
    {
      id: "reservoir",
      name: "Reservoir sampling",
      tagline: "One pass, one candidate: the n-th match replaces it with probability 1/n, which keeps everyone at 1/k.",
      time: "O(n) per pick",
      space: "O(1)",
      pseudocode: [
        "reservoir, n = -1, 0",
        "for i, x in enumerate(nums):",
        "    if x != target:",
        "        continue",
        "    n += 1",
        "    if randint(1, n) == 1:",
        "        reservoir = i",
        "return reservoir",
      ],
      code: `def pick(nums, target):
    reservoir, n = -1, 0
    for i, x in enumerate(nums):
        if x != target:
            continue
        n += 1
        if random.randint(1, n) == 1:
            reservoir = i
    return reservoir`,
      steps: [
        {
          title: "One pass, one slot",
          body:
            "Reservoir sampling keeps a single candidate index and the count `n` of matches seen so far. For the `n`-th match it keeps the new index with probability `1 / n`.\n\nThat tiny rule makes every match equally likely at the end - no list of matches is ever stored.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 3],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "target", value: "3" },
                { name: "reservoir", value: "-1" },
                { name: "n", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 1 is not 3 → skip",
          body:
            "Only matching values advance the count. A non-match is skipped before any draw - no randomness is spent on it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 3],
              states: { 0: "out" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "1" },
                { name: "n", value: "0" },
                { name: "reservoir", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 2 is not 3 → skip",
          body: "Same for 2: the count and the reservoir are untouched.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 3],
              states: { 0: "out", 1: "out" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "2" },
                { name: "n", value: "0" },
                { name: "reservoir", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "i = 2: first 3 → n = 1",
          body: "A match. Increment the match count: `n = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 3],
              states: { 0: "out", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "1", state: "new" },
                { name: "reservoir", value: "-1" },
              ],
            },
          ],
        },
        {
          title: "Draw randint(1, 1) = 1 → replace",
          body:
            "For the first match the draw is forced: `randint(1, 1) = 1`. The draw is shown before the replacement - only because it equals 1 does `reservoir` become 2.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "draw = randint(1, 1)", value: "1", state: "active" },
                { name: "draw == 1?", value: "yes", state: "found" },
                { name: "reservoir", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 3: match → n = 2",
          body: "Second 3 at index 3: `n` becomes 2.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 3],
              states: { 0: "out", 1: "out", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2", state: "new" },
                { name: "reservoir", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Draw randint(1, 2) = 2 → keep 2",
          body:
            "The draw is uniform in 1..2. It came out 2, which is not 1, so the candidate is **not** replaced - `reservoir` stays 2.\n\nProbability check: the first match survives here with probability 1/2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "draw = randint(1, 2)", value: "2", state: "active" },
                { name: "draw == 1?", value: "no", state: "muted" },
                { name: "reservoir", value: "2" },
              ],
            },
          ],
        },
        {
          title: "i = 4: match → n = 3",
          body: "Third 3 at index 4: `n` becomes 3.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 3],
              states: { 0: "out", 1: "out", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3", state: "new" },
                { name: "reservoir", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Draw randint(1, 3) = 1 → replace",
          body:
            "This time the draw is 1, so the new index wins: `reservoir = 4`.\n\nEvery index ends up here with probability 1/3: index 2 must survive two draws (1 × 1/2 × 2/3), index 3 one (1/2 × 2/3), index 4 none (1/3).",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "draw = randint(1, 3)", value: "1", state: "active" },
                { name: "draw == 1?", value: "yes", state: "found" },
                { name: "reservoir", value: "4", state: "new" },
              ],
            },
            { kind: "calc", label: "chance index 2 survives", left: "1/2", op: "×", right: "2/3", result: "1/3" },
          ],
        },
        {
          title: "Return reservoir = 4",
          body:
            "The scan ends and the surviving index is returned. Different draws would return 2 or 3 - all uniformly likely.\n\nReservoir sampling needs O(1) extra space and one O(n) pass per pick, with no preprocessing at all.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 3],
              states: { 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "one run · 2, 3, 4 each with probability 1/3",
            },
          ],
        },
      ],
    },
    {
      id: "index-lists",
      name: "Index lists (hash map)",
      tagline: "Preprocess once: value → list of its indexes. Then a pick is a lookup plus one uniform draw.",
      time: "O(n) build · O(1) per pick",
      space: "O(n)",
      pseudocode: [
        "pos = {}                          # built once",
        "for i, x in enumerate(nums):",
        "    pos.setdefault(x, []).append(i)",
        "lst = pos[target]                  # every pick",
        "k = randint(0, len(lst) - 1)",
        "return lst[k]",
      ],
      code: `def build_positions(nums):
    pos = {}
    for i, x in enumerate(nums):
        pos.setdefault(x, []).append(i)
    return pos

def pick(pos, target):
    lst = pos[target]
    return lst[random.randint(0, len(lst) - 1)]`,
      steps: [
        {
          title: "Preprocess: value → its indexes",
          body:
            "Instead of scanning per pick, pay once: group every index by the value stored there. After that a pick is two dictionary operations.\n\nStart with an empty `pos`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "hash", label: "pos", entries: [], emptyHint: "empty" },
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 3],
              pointers: [{ name: "i", index: 0 }],
            },
          ],
        },
        {
          title: "i = 0 → pos[1] = [0]",
          body: "Append the index to the list of its value: `pos[1] = [0]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "pos", entries: [{ key: "1", value: "[0]", state: "new" }] },
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
          ],
        },
        {
          title: "Done: every index grouped",
          body:
            "After the full pass: 1 appears at `[0]`, 2 at `[1]`, and 3 at `[2, 3, 4]`. The expensive work is over - every later pick just reads this map.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "pos",
              entries: [
                { key: "1", value: "[0]" },
                { key: "2", value: "[1]" },
                { key: "3", value: "[2, 3, 4]", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
          ],
        },
        {
          title: "pick(3): lst = pos[3]",
          body: "A pick now just looks up the bucket for the target: `lst = [2, 3, 4]`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "pos",
              entries: [
                { key: "1", value: "[0]" },
                { key: "2", value: "[1]" },
                { key: "3", value: "[2, 3, 4]", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 3, 3, 3],
              states: { 2: "found", 3: "found", 4: "found" },
            },
          ],
        },
        {
          title: "Range: len(lst) - 1 = 2",
          body:
            "To choose uniformly, compute the inclusive range first: `3 - 1 = 2`, so `k` will be drawn from 0..2.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            { kind: "hash", label: "pos", entries: [{ key: "3", value: "[2, 3, 4]", state: "found" }] },
          ],
        },
        {
          title: "Draw k = randint(0, 2) = 1",
          body: "Draw the position inside the bucket. Suppose it is 1.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "lst",
              values: [2, 3, 4],
              pointers: [{ name: "k", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "k = randint(0, 2)", value: "1", state: "active" }] },
          ],
        },
        {
          title: "return lst[1] = 3",
          body:
            "Return the element at that position: `lst[1] = 3`. Each of the three indexes had probability 1/3.\n\nTrade-off: O(n) memory and O(n) preprocessing buy O(1) per pick - ideal when `pick` is called many times.",
          pseudoLine: 6,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Pick the right trade-off",
            text: "Reservoir: O(1) space, O(n) per pick. Index lists: O(n) space, O(1) per pick. Choose based on how often pick is called.",
          },
          visual: [
            {
              kind: "array",
              label: "lst",
              values: [2, 3, 4],
              states: { 1: "found" },
              pointers: [{ name: "k", index: 1, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "3", sub: "O(1) per pick after O(n) preprocessing" },
          ],
        },
      ],
    },
  ],
};
