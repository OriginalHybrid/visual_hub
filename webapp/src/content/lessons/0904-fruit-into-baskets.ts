import type { Lesson } from "../../lib/types";

export const fruitIntoBaskets: Lesson = {
  question: 904,
  statement:
    "You have a row of fruit trees `fruits`, where `fruits[i]` is the type of fruit tree `i` produces, and two baskets that can each hold a single fruit type. Starting at any tree and moving right, pick one fruit per tree as long as it fits in a basket; stop at the first tree you cannot pick. Return the maximum number of fruits you can pick.",
  example: {
    input: "fruits = [1, 2, 3, 2, 2]",
    output: "4",
    explanation:
      "Starting at index 1, the trees [2, 3, 2, 2] use only two fruit types, so all 4 fruits fit in the baskets.",
  },
  tags: ["Array", "Hash Table", "Sliding Window"],
  approaches: [
    {
      id: "try-every-start",
      name: "Try every start",
      tagline: "For each starting tree, walk right while the baskets hold at most two fruit types.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in range(n):",
        "    baskets = set()",
        "    for j in range(i, n):",
        "        baskets.add(fruits[j])",
        "        if len(baskets) > 2:",
        "            break",
        "        best = max(best, j - i + 1)",
        "return best",
      ],
      code: `def total_fruit(fruits):
    best = 0
    for i in range(len(fruits)):
        baskets = set()
        for j in range(i, len(fruits)):
            baskets.add(fruits[j])
            if len(baskets) > 2:
                break
            best = max(best, j - i + 1)
    return best`,
      steps: [
        {
          title: "Start at i = 0",
          body:
            "Every tree could be the first one we pick, so try them all. Fix `i = 0` and open two empty baskets.\n\n`j` will walk right from `i`, adding fruits until a third type appears.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "fruits",
              values: [1, 2, 3, 2, 2],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "baskets", entries: [], emptyHint: "two empty baskets" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Add 1 and 2: baskets full",
          body:
            "`j = 0` adds fruit 1, then `j = 1` adds fruit 2. Both baskets are occupied now and the window `[0..1]` gives `best = 2`.\n\nOne more distinct type would be unpickable.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "fruits",
              values: [1, 2, 3, 2, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "baskets",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "Third type 3 → 3 > 2 → stop",
          body:
            "`j = 2` is fruit 3. Compute first: the baskets would hold 2 + 1 = 3 types, but there are only 2 baskets.\n\nToo many, so the inner loop breaks. Starting at 0 is worth at most 2 fruits.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "fruits",
              values: [1, 2, 3, 2, 2],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "baskets",
              entries: [
                { key: "1", value: "✓" },
                { key: "2", value: "✓" },
                { key: "3", value: "third type", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "too-big",
              verdictText: "3 fruit types > 2 baskets",
            },
          ],
        },
        {
          title: "i = 1: [2, 3, 2, 2] → 4",
          body:
            "Restart at `i = 1`. Only types 2 and 3 appear, so `j` runs to the end and `best` jumps to 4.\n\nNo later start can beat it: only 4 trees remain.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "fruits",
              values: [1, 2, 3, 2, 2],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 4, tone: "mint" },
              ],
              window: { from: 1, to: 4 },
            },
            {
              kind: "hash",
              label: "baskets",
              entries: [
                { key: "2", value: "✓" },
                { key: "3", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "Starts at 2, 3 and 4 give 3, 2 and 1 fruits - all shorter. Return 4.\n\nEvery start scans on its own, which is why the worst case is O(n²).",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "fruits",
              values: [1, 2, 3, 2, 2],
              states: { 0: "out", 1: "found", 2: "found", 3: "found", 4: "found" },
              window: { from: 1, to: 4 },
            },
            { kind: "answer", label: "return", value: "4", sub: "window [2, 3, 2, 2]" },
          ],
        },
      ],
    },
    {
      id: "sliding-window-counts",
      name: "Sliding window (counts)",
      tagline: "One window that never restarts: grow right, shrink left only while a third type is inside.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count = {}",
        "left, best = 0, 0",
        "for right, fruit in enumerate(fruits):",
        "    count[fruit] += 1",
        "    while len(count) > 2:",
        "        count[fruits[left]] -= 1",
        "        if count[fruits[left]] == 0:",
        "            del count[fruits[left]]",
        "        left += 1",
        "    best = max(best, right - left + 1)",
        "return best",
      ],
      code: `def total_fruit(fruits):
    count = {}
    left, best = 0, 0
    for right, fruit in enumerate(fruits):
        count[fruit] = count.get(fruit, 0) + 1
        while len(count) > 2:
            count[fruits[left]] -= 1
            if count[fruits[left]] == 0:
                del count[fruits[left]]
            left += 1
        best = max(best, right - left + 1)
    return best`,
      steps: [
        {
          title: "One window, never restarted",
          body:
            "The brute force rescans the same trees from every start. Instead keep a single window `[left..right]` that always holds at most two fruit types.\n\n`count` stores how many of each type are inside; `best` remembers the widest window seen.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "fruits",
              values: [1, 2, 3, 2, 2],
              pointers: [{ name: "left", index: 0 }],
            },
            { kind: "hash", label: "count", entries: [], emptyHint: "no fruits in the window" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "right = 0: add fruit 1",
          body:
            "`count[1]` becomes 1. Only one type is inside, so no shrinking is needed and the window `[0..0]` has length 1.\n\n`best` becomes 1.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "fruits",
              values: [1, 2, 3, 2, 2],
              states: { 0: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "count", entries: [{ key: "1", value: "1" }] },
            {
              kind: "vars",
              items: [
                { name: "best", value: "1" },
                { name: "types", value: "1" },
              ],
            },
          ],
        },
        {
          title: "right = 1: add fruit 2",
          body:
            "`count[2]` becomes 1. Now `len(count) = 2` - exactly the two baskets - so the while loop is skipped.\n\nWindow `[0..1]` has length 2, so `best` becomes 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "fruits",
              values: [1, 2, 3, 2, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "2" },
                { name: "types", value: "2" },
              ],
            },
          ],
        },
        {
          title: "right = 2: add 3 → 3 types",
          body:
            "`count[3]` becomes 1, so the window `[0..2]` now holds three types: 1, 2 and 3.\n\nCompute first: 3 > 2 baskets, so the while loop must run before `best` is updated.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "fruits",
              values: [1, 2, 3, 2, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "1", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "3 types",
              op: ">",
              right: "2",
              result: "shrink",
              verdict: "too-big",
              verdictText: "one type too many",
            },
          ],
        },
        {
          title: "Shrink: drop fruits[left] = 1",
          body:
            "`count[1]` goes 1 → 0, so type 1 is deleted from the map and `left` moves to 1. The window `[1..2]` now holds only types 2 and 3.\n\nOne removal was enough - the while loop stops.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "fruits",
              values: [1, 2, 3, 2, 2],
              states: { 0: "out", 1: "visited", 2: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "1" },
              ],
            },
            {
              kind: "calc",
              label: "count[1]",
              left: "1",
              op: "−",
              right: "1",
              result: "0",
              verdictText: "hits 0 → delete, left += 1",
            },
            { kind: "vars", items: [{ name: "left", value: "1" }] },
          ],
        },
        {
          title: "right = 3: window grows to 3",
          body:
            "`count[2]` becomes 2. Still two types (2 and 3), so nothing is removed: window `[1..3]` has length 3.\n\n`best` becomes 3.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "fruits",
              values: [1, 2, 3, 2, 2],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "2" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "right = 4: best = 4",
          body:
            "`count[2]` becomes 3. Two types again, window `[1..4]`, length 4 - a new best.\n\nIt cannot grow further: every window of 5 trees contains all three types.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "fruits",
              values: [1, 2, 3, 2, 2],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 1, to: 4 },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "3" },
                { key: "3", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "The loop ends after the last tree. `left` only ever moved forward, so each tree entered and left the window at most once - O(n) total.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "fruits",
              values: [1, 2, 3, 2, 2],
              states: { 0: "out", 1: "found", 2: "found", 3: "found", 4: "found" },
              window: { from: 1, to: 4 },
            },
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "last-index-jump",
      name: "Last-index jump",
      tagline: "Remember where each type last appeared, then jump left past the basket you give up.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "left, best = 0, 0",
        "last = {}          # fruit type -> last index",
        "for right, fruit in enumerate(fruits):",
        "    if fruit not in last and len(last) == 2:",
        "        drop = min(last, key=last.get)",
        "        left = last[drop] + 1",
        "        del last[drop]",
        "    last[fruit] = right",
        "    best = max(best, right - left + 1)",
        "return best",
      ],
      code: `def total_fruit(fruits):
    left, best = 0, 0
    last = {}
    for right, fruit in enumerate(fruits):
        if fruit not in last and len(last) == 2:
            drop = min(last, key=last.get)
            left = last[drop] + 1
            del last[drop]
        last[fruit] = right
        best = max(best, right - left + 1)
    return best`,
      steps: [
        {
          title: "Remember last index per type",
          body:
            "The count version removes fruits one at a time. This version asks a sharper question: when a third type shows up, which basket should we give up?\n\n`last` maps each type inside the window to its last index, and `left` is the window start.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "fruits",
              values: [1, 2, 3, 2, 2],
              pointers: [{ name: "left", index: 0 }],
            },
            { kind: "hash", label: "last", entries: [], emptyHint: "no fruits in the window" },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "right = 0: last[1] = 0",
          body:
            "Fruit 1 is recorded at index 0. The window `[0..0]` has length 1, so `best = 1`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "fruits",
              values: [1, 2, 3, 2, 2],
              states: { 0: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "hash", label: "last", entries: [{ key: "1", value: "0" }] },
            { kind: "vars", items: [{ name: "best", value: "1" }] },
          ],
        },
        {
          title: "right = 1: last[2] = 1",
          body:
            "Fruit 2 is new, but there is still basket room (only one type stored), so it is simply recorded. Window `[0..1]`, `best = 2`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "fruits",
              values: [1, 2, 3, 2, 2],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 1, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "right = 2: fruit 3 is a third type",
          body:
            "`last` already holds two types and 3 is not one of them - adding it would need a third basket.\n\nCompute first: 2 stored + 1 new = 3 > 2. One type must leave the window before 3 is recorded.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "fruits",
              values: [1, 2, 3, 2, 2],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 1 },
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "1" },
                { key: "3", value: "new", state: "new" },
              ],
            },
            {
              kind: "calc",
              left: "2 types",
              op: "+",
              right: "1 new",
              result: "3",
              verdict: "too-big",
              verdictText: "only 2 baskets",
            },
          ],
        },
        {
          title: "Drop the type that ended earliest: 1",
          body:
            "Type 1 last appeared at 0, type 2 at 1. The older one, 1, can never be picked again once we move past 0 - so keep 2 and jump `left` to `last[1] + 1 = 1`.\n\nNo one-by-one removal: a single jump.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "fruits",
              values: [1, 2, 3, 2, 2],
              states: { 0: "out", 1: "visited", 2: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
              connectors: [{ from: 0, to: 2, label: "jump", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "1", value: "0", state: "found" },
                { key: "2", value: "1" },
              ],
            },
            {
              kind: "calc",
              label: "new left",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdictText: "last[1] + 1",
            },
          ],
        },
        {
          title: "Delete 1, record last[3] = 2",
          body:
            "Type 1 is deleted from `last` and fruit 3 is recorded at index 2. The window `[1..2]` holds types 2 and 3, length 2 - `best` stays 2.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "fruits",
              values: [1, 2, 3, 2, 2],
              states: { 0: "out", 1: "visited", 2: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 1, to: 2 },
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "2", value: "1" },
                { key: "3", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "2" }] },
          ],
        },
        {
          title: "right = 3: record last[2] = 3",
          body:
            "Fruit 2 is already in `last` (it appeared at 1), so the `if` is false and nothing is dropped. The window `[1..3]` has length 3, a new best.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "fruits",
              values: [1, 2, 3, 2, 2],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
              window: { from: 1, to: 3 },
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "2", value: "3", state: "found" },
                { key: "3", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "right = 4: window [1..4] → 4",
          body:
            "Fruit 2 again - already known, so it is recorded at 4. The window `[1..4]` is 4 long, tying the maximum possible length, so `best = 4`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "fruits",
              values: [1, 2, 3, 2, 2],
              states: { 0: "out", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 4, tone: "mint" },
              ],
              window: { from: 1, to: 4 },
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "2", value: "4", state: "found" },
                { key: "3", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return best = 4",
          body:
            "Each `right` step does O(1) work and `left` only jumps forward: O(n) time with a map of at most 3 entries.\n\nCompared to the count version, one jump replaces many removals.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "4", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
