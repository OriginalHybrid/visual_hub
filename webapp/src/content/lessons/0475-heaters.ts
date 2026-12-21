import type { Lesson } from "../../lib/types";

export const heaters: Lesson = {
  question: 475,
  statement:
    "Winter is coming! You are given the positions of `houses` and `heaters` on a line. A heater at position `p` warms every house within distance `r` of it. Return the smallest radius `r` that warms every house.",
  example: {
    input: "houses = [1,2,3], heaters = [2]",
    output: "1",
    explanation:
      "The only heater is at 2: it is 1 away from house 1, 0 from house 2 and 1 from house 3, so radius 1 covers all of them.",
  },
  tags: ["Array", "Binary Search", "Sorting", "Two Pointers"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every house, measure the distance to every heater and keep the closest.",
      time: "O(m·n)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for house in houses:",
        "    nearest = infinity",
        "    for heater in heaters:",
        "        d = |house - heater|",
        "        nearest = min(nearest, d)",
        "    best = max(best, nearest)",
        "return best",
      ],
      code: `def find_radius(houses, heaters):
    best = 0
    for house in houses:
        nearest = float("inf")
        for heater in heaters:
            d = abs(house - heater)
            nearest = min(nearest, d)
        best = max(best, nearest)
    return best`,
      steps: [
        {
          title: "House 1 vs heater 2",
          body:
            "`best` starts at 0 and `nearest` at infinity, so the first house has no candidate yet. The inner loop visits the only heater, at 2.\n\nBoth positions sit on the number line, so their distance is the absolute difference. Compute it first: `|1 - 2| = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "house", index: 0 }],
            },
            {
              kind: "array",
              label: "heaters",
              values: [2],
              states: { 0: "compare" },
              pointers: [{ name: "heater", index: 0 }],
            },
            { kind: "calc", label: "d = |1 − 2|", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "nearest = min(∞, 1) = 1",
          body:
            "Now shrink `nearest`: it was infinity and the candidate is 1, so house 1 needs a radius of 1.\n\nWith more heaters, each one would produce another candidate and only the smallest would survive.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "d", value: "1" },
                { name: "nearest", value: "min(∞, 1) = 1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "best = max(0, 1) = 1",
          body:
            "The radius must cover the hardest house seen so far, so keep the largest `nearest`: `max(0, 1) = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "nearest", value: "1" },
                { name: "best", value: "max(0, 1) = 1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "House 2: |2 − 2| = 0",
          body:
            "Next house, 2. Its only heater is also 2, so the distance is `|2 - 2| = 0` - the house sits right on top of the heater.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "house", index: 1 }],
            },
            {
              kind: "array",
              label: "heaters",
              values: [2],
              states: { 0: "compare" },
              pointers: [{ name: "heater", index: 0 }],
            },
            { kind: "calc", label: "d = |2 − 2|", left: "2", op: "−", right: "2", result: "0" },
          ],
        },
        {
          title: "nearest = min(∞, 0) = 0",
          body: "The smallest candidate for this house is 0 - it is already warmed at radius 0.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "d", value: "0" },
                { name: "nearest", value: "min(∞, 0) = 0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "best = max(1, 0) = 1",
          body: "The hardest house so far still needs radius 1, so `best` does not change.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "nearest", value: "0" },
                { name: "best", value: "max(1, 0) = 1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "House 3: |3 − 2| = 1",
          body: "Last house, 3: `|3 - 2| = 1` - one unit away from the heater.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "house", index: 2 }],
            },
            {
              kind: "array",
              label: "heaters",
              values: [2],
              states: { 0: "compare" },
              pointers: [{ name: "heater", index: 0 }],
            },
            { kind: "calc", label: "d = |3 − 2|", left: "3", op: "−", right: "2", result: "1" },
          ],
        },
        {
          title: "nearest = min(∞, 1) = 1",
          body: "This house needs radius 1 as well.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "d", value: "1" },
                { name: "nearest", value: "min(∞, 1) = 1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "best = max(1, 1) = 1",
          body: "No house needs more than 1, so `best` stays at 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "nearest", value: "1" },
                { name: "best", value: "max(1, 1) = 1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Scan done - return 1",
          body:
            "Every house was matched against every heater and `best` is the largest of those nearest distances: 1.\n\nThe cost: with `m` houses and `n` heaters this does `m·n` distance checks - fine for small inputs, slow for big ones.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "max nearest distance over all houses" },
          ],
        },
      ],
    },
    {
      id: "sort-binary-search",
      name: "Sort + binary search",
      tagline: "Sort the heaters once, then binary search the insertion point of each house.",
      time: "O((m + n) log n)",
      space: "O(1) extra",
      pseudocode: [
        "heaters.sort()",
        "best = 0",
        "for house in houses:",
        "    i = bisect_left(heaters, house)",
        "    nearest = infinity",
        "    if i < len(heaters): nearest = heaters[i] - house",
        "    if i > 0: nearest = min(nearest, house - heaters[i-1])",
        "    best = max(best, nearest)",
        "return best",
      ],
      code: `from bisect import bisect_left

def find_radius(houses, heaters):
    heaters.sort()
    best = 0
    for house in houses:
        i = bisect_left(heaters, house)
        nearest = float("inf")
        if i < len(heaters):
            nearest = heaters[i] - house
        if i > 0:
            nearest = min(nearest, house - heaters[i - 1])
        best = max(best, nearest)
    return best`,
      steps: [
        {
          title: "Sort the heaters once",
          body:
            "Binary search only works on sorted data, so the first move is `heaters.sort()`. Here `[2]` is already sorted.\n\nThis one sort is reused by every house - that is the whole saving over brute force.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "heaters (sorted)", values: [2] },
            { kind: "array", label: "houses", values: [1, 2, 3], caption: "each house will be searched separately" },
          ],
        },
        {
          title: "best starts at 0",
          body: "`best` will collect the maximum of the per-house nearest distances.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [{ kind: "vars", items: [{ name: "best", value: "0" }] }],
        },
        {
          title: "House 1: search lands at i = 0",
          body:
            "`bisect_left(heaters, 1)` returns the first index whose heater is at least 1 - the place where 1 could be inserted. Since `heaters[0] = 2 >= 1`, that index is 0.\n\nSo the closest heater can only be `heaters[0]` (right side) or `heaters[-1]` (left side). `nearest` starts at infinity.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "house", index: 0 }],
            },
            {
              kind: "array",
              label: "heaters",
              values: [2],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "house", value: "1" },
                { name: "i", value: "0" },
                { name: "nearest", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "Right neighbor: 2 − 1 = 1",
          body:
            "`i = 0` is inside the array, so there is a heater at or right of the house. Its distance is `heaters[0] - house = 2 - 1 = 1`, so `nearest` becomes 1.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "heaters",
              values: [2],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "right distance = 2 − 1", left: "2", op: "−", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "nearest", value: "1", state: "found" }] },
          ],
        },
        {
          title: "No left neighbor (i = 0)",
          body:
            "The second candidate lives at `i - 1`, but only `if i > 0`. Here `i = 0` is the left edge, so the branch is skipped and `nearest` stays 1.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "i > 0", value: "false", state: "muted" },
                { name: "nearest", value: "1" },
              ],
            },
          ],
        },
        {
          title: "best = max(0, 1) = 1",
          body: "House 1 needs radius 1, so `best` becomes 1.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "nearest", value: "1" },
                { name: "best", value: "max(0, 1) = 1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "House 2: i = 0, right distance 0",
          body:
            "For house 2 the search still returns `i = 0` (`2 >= 2`). The right neighbor distance is `2 - 2 = 0`, so `nearest = 0`; the left branch is skipped again.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "house", index: 1 }],
            },
            {
              kind: "array",
              label: "heaters",
              values: [2],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "right distance = 2 − 2", left: "2", op: "−", right: "2", result: "0" },
          ],
        },
        {
          title: "best = max(1, 0) = 1",
          body: "A distance of 0 cannot beat 1, so `best` stays.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "nearest", value: "0" },
                { name: "best", value: "max(1, 0) = 1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "House 3: i = 1, use the left heater",
          body:
            "Now `2 < 3`, so the insertion point is 1 - past the end - and there is no right neighbor. But `i > 0`, so the heater on the left is used: `3 - 2 = 1`, and `nearest = min(∞, 1) = 1`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "house", index: 2 }],
            },
            {
              kind: "array",
              label: "heaters",
              values: [2],
              states: { 0: "compare" },
              caption: "i = 1 points past the end - only the left heater is reachable",
            },
            { kind: "calc", label: "left distance = 3 − 2", left: "3", op: "−", right: "2", result: "1" },
          ],
        },
        {
          title: "best = max(1, 1) = 1",
          body: "Still 1 - every house is covered by a radius of 1.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "nearest", value: "1" },
                { name: "best", value: "max(1, 1) = 1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "Each house costs one binary search, O(log n), plus a constant amount of work: `O(m log n)` after the sort.\n\nThat is a big improvement over checking every heater for every house.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "O((m + n) log n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "sort-two-pointers",
      name: "Sort + two pointers",
      tagline: "Sort both lists, then slide one heater pointer forward as the houses march right.",
      time: "O(m log m + n log n)",
      space: "O(1) extra",
      pseudocode: [
        "houses.sort(); heaters.sort()",
        "best = 0; j = 0",
        "for house in houses:",
        "    while j+1 < len(heaters) and |heaters[j+1]-house| <= |heaters[j]-house|:",
        "        j += 1",
        "    d = |house - heaters[j]|",
        "    best = max(best, d)",
        "return best",
      ],
      code: `def find_radius(houses, heaters):
    houses.sort()
    heaters.sort()
    best = 0
    j = 0
    for house in houses:
        while j + 1 < len(heaters) and abs(heaters[j + 1] - house) <= abs(heaters[j] - house):
            j += 1
        d = abs(house - heaters[j])
        best = max(best, d)
    return best`,
      steps: [
        {
          title: "Sort the houses",
          body:
            "Process houses from left to right. Once both lists are sorted, the closest heater for a house can never be to the left of the closest heater of the previous house - that is what makes a single sweep possible.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [{ kind: "array", label: "houses (sorted)", values: [1, 2, 3] }],
        },
        {
          title: "Sort the heaters",
          body: "Same for the heaters - sorted positions let us compare neighbors by distance.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [{ kind: "array", label: "heaters (sorted)", values: [2] }],
        },
        {
          title: "Start: j = 0, best = 0",
          body: "`j` is the index of the heater currently considered closest. Both it and `best` start at 0.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "heaters", values: [2], pointers: [{ name: "j", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "j", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Can j slide right? 1 < 1 is false",
          body:
            "Before using heater `j`, check whether the next one is closer: the loop needs `j + 1 < len(heaters)`, and `1 < 1` is false. So `j` stays at 0.\n\nWith several heaters this is exactly the step that walks `j` to the closest one.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "house", index: 0 }],
            },
            { kind: "array", label: "heaters", values: [2], pointers: [{ name: "j", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "j + 1", value: "1" },
                { name: "len(heaters)", value: "1" },
                { name: "1 < 1", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "House 1: |1 − 2| = 1",
          body: "Now measure the distance to the chosen heater: `|1 - 2| = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "house", index: 0 }],
            },
            { kind: "array", label: "heaters", values: [2], states: { 0: "compare" }, pointers: [{ name: "j", index: 0 }] },
            { kind: "calc", label: "d = |1 − 2|", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "best = max(0, 1) = 1",
          body: "Keep the largest distance seen: `best = 1`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "d", value: "1" },
                { name: "best", value: "max(0, 1) = 1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "House 2: |2 − 2| = 0",
          body:
            "Move to house 2. The while test is still false (`1 < 1`), so `j` stays - and the distance is `|2 - 2| = 0`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "house", index: 1 }],
            },
            { kind: "array", label: "heaters", values: [2], states: { 0: "compare" }, pointers: [{ name: "j", index: 0 }] },
            { kind: "calc", label: "d = |2 − 2|", left: "2", op: "−", right: "2", result: "0" },
          ],
        },
        {
          title: "best = max(1, 0) = 1",
          body: "0 does not beat 1, so `best` stays at 1.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "d", value: "0" },
                { name: "best", value: "max(1, 0) = 1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "House 3: |3 − 2| = 1",
          body: "Last house: `j` still cannot move, and `|3 - 2| = 1`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "house", index: 2 }],
            },
            { kind: "array", label: "heaters", values: [2], states: { 0: "compare" }, pointers: [{ name: "j", index: 0 }] },
            { kind: "calc", label: "d = |3 − 2|", left: "3", op: "−", right: "2", result: "1" },
          ],
        },
        {
          title: "best = max(1, 1) = 1",
          body: "No change - 1 remains the largest nearest distance.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "d", value: "1" },
                { name: "best", value: "max(1, 1) = 1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return 1",
          body:
            "After sorting, each list is scanned once - `j` never moves backwards - so the sweep is linear.\n\nTotal cost: `O(m log m + n log n)` for the sorts, then `O(m + n)` for the sweep.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "houses",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "1", sub: "O(m log m + n log n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
