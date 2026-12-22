import type { Lesson } from "../../lib/types";

export const maximizeDistanceToClosestPerson: Lesson = {
  question: 849,
  statement:
    "You are given a row of seats where `seats[i] = 1` means someone is sitting there and `seats[i] = 0` means the seat is empty. Alex wants to take an empty seat so that the distance to the closest person is as large as possible. Return that maximum distance.",
  example: {
    input: "seats = [1, 0, 0, 0, 1, 0, 1]",
    output: "2",
    explanation:
      "Sitting at index 2, the nearest people are at 0 and 4, both 2 away. Every other empty seat (1, 3 and 5) is only 1 away from somebody.",
  },
  tags: ["Array", "Two Pointers"],
  approaches: [
    {
      id: "check-every-seat",
      name: "Check every empty seat",
      tagline: "For each empty seat, scan left and right for the nearest person.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "best = 0",
        "for i in 0..n-1:",
        "    if seats[i] == 1: continue",
        "    left = distance to the nearest 1 on the left",
        "    right = distance to the nearest 1 on the right",
        "    best = max(best, min(left, right))",
        "return best",
      ],
      code: `def max_dist_to_closest(seats):
    n = len(seats)
    best = 0
    for i in range(n):
        if seats[i] == 1:
            continue
        left = right = n
        for j in range(i, -1, -1):
            if seats[j] == 1:
                left = i - j
                break
        for j in range(i, n):
            if seats[j] == 1:
                right = j - i
                break
        best = max(best, min(left, right))
    return best`,
      steps: [
        {
          title: "Score every empty seat",
          body:
            "An empty seat's score is the distance to whichever person is closer. Try every empty seat, compute that score, and keep the largest one.\n\n`best` starts at 0.",
          pseudoLine: 2,
          codeLine: 4,
          note: {
            kind: "notice",
            title: "Edge seats",
            text:
              "left = right = n acts as infinity: a seat at the very edge has no person on one side, so only the other side counts.",
          },
          visual: [
            { kind: "array", label: "seats", values: [1, 0, 0, 0, 1, 0, 1], states: { 0: "found", 4: "found", 6: "found" } },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "i = 1: nearest is 1 and 3 away",
          body:
            "Scan left from index 1: the first person sits at 0, so `left = 1 - 0 = 1`. Scan right: the first person sits at 4, so `right = 4 - 1 = 3`.\n\nCompute both distances first, then take the closer one: `min(1, 3) = 1`. That beats 0, so `best` becomes 1.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [1, 0, 0, 0, 1, 0, 1],
              states: { 0: "found", 1: "active", 4: "found" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [
                { from: 0, to: 1, label: "1", tone: "accent" },
                { from: 1, to: 4, label: "3", tone: "mint" },
              ],
            },
            { kind: "calc", label: "left", left: "1", op: "−", right: "0", result: "1" },
            { kind: "calc", label: "right", left: "4", op: "−", right: "1", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "min(1, 3)", value: "1" },
                { name: "best", value: "max(0, 1) = 1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 2: both sides 2 away",
          body:
            "At index 2 the nearest person on the left is still 0: `2 - 0 = 2`. On the right it is 4: `4 - 2 = 2`.\n\n`min(2, 2) = 2` beats the old best, so `best` becomes 2 - this is the winning seat.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [1, 0, 0, 0, 1, 0, 1],
              states: { 0: "found", 2: "active", 4: "found" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [
                { from: 0, to: 2, label: "2", tone: "accent" },
                { from: 2, to: 4, label: "2", tone: "mint" },
              ],
            },
            { kind: "calc", label: "left", left: "2", op: "−", right: "0", result: "2" },
            { kind: "calc", label: "right", left: "4", op: "−", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "min(2, 2)", value: "2" },
                { name: "best", value: "max(1, 2) = 2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3: it gets worse",
          body:
            "Index 3 is one step from the person at 4: `4 - 3 = 1` on the right, while the left is `3 - 0 = 3`.\n\n`min(3, 1) = 1`, so this seat cannot improve `best`.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [1, 0, 0, 0, 1, 0, 1],
              states: { 0: "found", 3: "active", 4: "found" },
              pointers: [{ name: "i", index: 3 }],
              connectors: [
                { from: 0, to: 3, label: "3", tone: "accent" },
                { from: 3, to: 4, label: "1", tone: "mint" },
              ],
            },
            { kind: "calc", label: "left", left: "3", op: "−", right: "0", result: "3" },
            { kind: "calc", label: "right", left: "4", op: "−", right: "3", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "min(3, 1)", value: "1" },
                { name: "best", value: "max(2, 1) = 2" },
              ],
            },
          ],
        },
        {
          title: "i = 5: squeezed between two",
          body:
            "Index 5 has people on both sides at distance 1: `5 - 4 = 1` and `6 - 5 = 1`.\n\n`min(1, 1) = 1` - `best` stays 2.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [1, 0, 0, 0, 1, 0, 1],
              states: { 4: "found", 5: "active", 6: "found" },
              pointers: [{ name: "i", index: 5 }],
              connectors: [
                { from: 4, to: 5, label: "1", tone: "accent" },
                { from: 5, to: 6, label: "1", tone: "mint" },
              ],
            },
            { kind: "calc", label: "left", left: "5", op: "−", right: "4", result: "1" },
            { kind: "calc", label: "right", left: "6", op: "−", right: "5", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "min(1, 1)", value: "1" },
                { name: "best", value: "max(2, 1) = 2" },
              ],
            },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "Every empty seat was scored and the largest score was 2, at index 2.",
          pseudoLine: 7,
          codeLine: 17,
          note: {
            kind: "warn",
            title: "Why this is the slow version",
            text:
              "Each empty seat re-scans the row in both directions. With one long block of empty seats that is O(n²) work - most of it re-counting the same neighbours.",
          },
          visual: [
            { kind: "array", label: "seats", values: [1, 0, 0, 0, 1, 0, 1], states: { 2: "found" } },
            { kind: "answer", label: "return", value: "2", sub: "sit at index 2" },
          ],
        },
      ],
    },
    {
      id: "two-passes",
      name: "Two passes",
      tagline: "Precompute the distance to the nearest person on the left, then sweep right for the rest.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "n = len(seats)",
        "left = [0] * n",
        "last = -n",
        "for i in 0..n-1:",
        "    if seats[i] == 1: last = i",
        "    left[i] = i - last",
        "best = 0",
        "last = 2*n",
        "for i from n-1 down to 0:",
        "    if seats[i] == 1: last = i",
        "    if seats[i] == 0:",
        "        right = last - i",
        "        best = max(best, min(left[i], right))",
        "return best",
      ],
      code: `def max_dist_to_closest(seats):
    n = len(seats)
    left = [0] * n
    last = -n
    for i in range(n):
        if seats[i] == 1:
            last = i
        left[i] = i - last
    best = 0
    last = 2 * n
    for i in range(n - 1, -1, -1):
        if seats[i] == 1:
            last = i
        if seats[i] == 0:
            right = last - i
            best = max(best, min(left[i], right))
    return best`,
      steps: [
        {
          title: "Distance = min(left, right)",
          body:
            "For an empty seat, the distance to the nearest person is `min(distance to the closest person on the left, distance to the closest person on the right)`.\n\nA left-to-right sweep can fill all the left distances, and a right-to-left sweep the right ones - without rescanning for every seat.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "seats", values: [1, 0, 0, 0, 1, 0, 1], states: { 0: "found", 4: "found", 6: "found" } },
            { kind: "vars", items: [{ name: "best", value: "0" }] },
          ],
        },
        {
          title: "Left sweep: left[2] = 2 - 0",
          body:
            "Sweeping right, remember the last person seen. At `i = 2` that is index 0, so `left[2] = 2 - 0 = 2`. Standing on a person resets the distance to 0.\n\nThe sentinel `last = -n` only matters when the row starts with empty seats: it makes their left distance huge, so it never wins the `min`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [1, 0, 0, 0, 1, 0, 1],
              states: { 2: "active", 0: "found", 4: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "left",
              values: [0, 1, 2, 3, 0, 1, 0],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "visited", 4: "visited", 5: "visited", 6: "visited" },
            },
            { kind: "calc", left: "2", op: "−", right: "0", result: "2" },
          ],
        },
        {
          title: "Right sweep: right = 6 - 5",
          body:
            "Now sweep from the right, with `last = 2n = 14` as the sentinel. At `i = 5` the nearest person to the right sits at 6, so `right = 6 - 5 = 1`.\n\nCompute it first - the comparison comes next.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [1, 0, 0, 0, 1, 0, 1],
              states: { 5: "active", 6: "found" },
              pointers: [{ name: "i", index: 5 }],
              connectors: [{ from: 5, to: 6, label: "right", tone: "mint" }],
            },
            { kind: "calc", left: "6", op: "−", right: "5", result: "1" },
            { kind: "vars", items: [{ name: "left[5]", value: "1" }, { name: "right", value: "1" }] },
          ],
        },
        {
          title: "i = 5: min(1, 1) = 1",
          body:
            "Both sides are 1 away. `min(1, 1) = 1` and `max(0, 1) = 1`, so `best` becomes 1.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [1, 0, 0, 0, 1, 0, 1],
              states: { 5: "active", 6: "found" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "vars",
              items: [
                { name: "min(1, 1)", value: "1" },
                { name: "best", value: "max(0, 1) = 1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3: min(3, 1) = 1",
          body:
            "At `i = 3` the nearest person to the right is 4: `4 - 3 = 1`. The left distance is 3, so `min(3, 1) = 1` - no improvement.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [1, 0, 0, 0, 1, 0, 1],
              states: { 3: "active", 4: "found" },
              pointers: [{ name: "i", index: 3 }],
              connectors: [{ from: 3, to: 4, label: "right", tone: "mint" }],
            },
            { kind: "calc", left: "4", op: "−", right: "3", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "min(left[3], 1)", value: "min(3, 1) = 1" },
                { name: "best", value: "max(1, 1) = 1" },
              ],
            },
          ],
        },
        {
          title: "i = 2: min(2, 2) = 2",
          body:
            "At `i = 2` the person on the right is 4: `4 - 2 = 2`, and `left[2] = 2`.\n\n`min(2, 2) = 2` and `max(1, 2) = 2` - `best` becomes 2.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [1, 0, 0, 0, 1, 0, 1],
              states: { 2: "active", 0: "found", 4: "found" },
              pointers: [{ name: "i", index: 2 }],
              connectors: [{ from: 2, to: 4, label: "right", tone: "mint" }],
            },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "min(left[2], 2)", value: "min(2, 2) = 2" },
                { name: "best", value: "max(1, 2) = 2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 1: min(1, 3) = 1",
          body:
            "Last empty seat: the person on the right is 4, so `right = 4 - 1 = 3`, and `left[1] = 1`. `min(1, 3) = 1` - `best` stays 2.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [1, 0, 0, 0, 1, 0, 1],
              states: { 1: "active", 0: "found", 4: "found" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 1, to: 4, label: "right", tone: "mint" }],
            },
            { kind: "calc", left: "4", op: "−", right: "1", result: "3" },
            {
              kind: "vars",
              items: [
                { name: "min(left[1], 3)", value: "min(1, 3) = 1" },
                { name: "best", value: "max(2, 1) = 2" },
              ],
            },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "Two linear sweeps, each seat visited twice: O(n) time. The `left` array costs O(n) extra space.",
          pseudoLine: 14,
          codeLine: 17,
          visual: [
            { kind: "array", label: "seats", values: [1, 0, 0, 0, 1, 0, 1], states: { 2: "found" } },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "gap-analysis",
      name: "Gap analysis",
      tagline: "Only the gaps between people matter - sit in the middle of the widest one, or at an open end.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "prev = -1",
        "best = 0",
        "for i in 0..n-1:",
        "    if seats[i] == 1:",
        "        if prev == -1: best = i",
        "        else: best = max(best, (i - prev) // 2)",
        "        prev = i",
        "return max(best, n - 1 - prev)",
      ],
      code: `def max_dist_to_closest(seats):
    n = len(seats)
    prev = -1
    best = 0
    for i in range(n):
        if seats[i] == 1:
            if prev == -1:
                best = i
            else:
                best = max(best, (i - prev) // 2)
            prev = i
    return max(best, n - 1 - prev)`,
      steps: [
        {
          title: "Only gaps matter",
          body:
            "Between two people at `a` and `b`, the best seat is the middle: `(b - a) // 2`. The two open ends are different - there Alex can sit at the very edge, so the whole gap counts.\n\nOne pass tracking the previous person is enough.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [1, 0, 0, 0, 1, 0, 1],
              states: { 0: "found", 4: "found", 6: "found" },
            },
            { kind: "vars", items: [{ name: "prev", value: "-1" }, { name: "best", value: "0" }] },
          ],
        },
        {
          title: "First person at 0",
          body:
            "`i = 0` is occupied. `prev` is still -1, meaning the row is open on the left - Alex could sit at seat 0 itself, so the leading gap is worth `i - 0 = 0`. Then `prev` becomes 0.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [1, 0, 0, 0, 1, 0, 1],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "leading gap", value: "0 - 0 = 0" },
                { name: "best", value: "0" },
                { name: "prev", value: "0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 4: gap = 4 - 0",
          body:
            "Next person at 4. First compute the gap to the previous person: `4 - 0 = 4`.\n\nOnly after that do we decide what to do with it.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [1, 0, 0, 0, 1, 0, 1],
              states: { 0: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
              connectors: [{ from: 0, to: 4, label: "gap 4", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: "−", right: "0", result: "4" },
          ],
        },
        {
          title: "Midpoint is 2 → best = 2",
          body:
            "Half the gap: `4 // 2 = 2`. Compare with the current best: `max(0, 2) = 2`.\n\nSet `prev = 4` and move on.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [1, 0, 0, 0, 1, 0, 1],
              states: { 0: "visited", 4: "found", 2: "found" },
              connectors: [{ from: 0, to: 4, label: "gap 4", tone: "amber" }],
            },
            { kind: "calc", left: "4", op: "//", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "best", value: "max(0, 2) = 2", state: "found" },
                { name: "prev", value: "4" },
              ],
            },
          ],
        },
        {
          title: "i = 6: gap = 2 → 1",
          body:
            "Next person at 6: the gap is `6 - 4 = 2`, half of it is `2 // 2 = 1`.\n\n`max(2, 1) = 2` - `best` does not change.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [1, 0, 0, 0, 1, 0, 1],
              states: { 4: "visited", 6: "active" },
              pointers: [{ name: "i", index: 6 }],
              connectors: [{ from: 4, to: 6, label: "gap 2", tone: "amber" }],
            },
            { kind: "calc", left: "6", op: "−", right: "4", result: "2" },
            { kind: "calc", left: "2", op: "//", right: "2", result: "1" },
            {
              kind: "vars",
              items: [{ name: "best", value: "max(2, 1) = 2" }, { name: "prev", value: "6" }],
            },
          ],
        },
        {
          title: "Trailing gap: 6 - 6 = 0",
          body:
            "After the loop, the seats to the right of `prev` still count - Alex could sit at the last seat. Compute `n - 1 - prev = 6 - 6 = 0`, then `max(2, 0) = 2`.\n\nIf the row ended with empty seats, say `[1, 0, 0]`, this term would be 2 and would win.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "seats",
              values: [1, 0, 0, 0, 1, 0, 1],
              states: { 6: "found" },
              pointers: [{ name: "prev", index: 6 }],
            },
            { kind: "calc", left: "6", op: "−", right: "6", result: "0" },
            { kind: "vars", items: [{ name: "answer", value: "max(2, 0) = 2", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "One pass, two scalars: O(n) time and O(1) extra space. The widest middle gap was 4 seats, giving 2.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "array", label: "seats", values: [1, 0, 0, 0, 1, 0, 1], states: { 2: "found" } },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
