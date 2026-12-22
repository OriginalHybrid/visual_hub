import type { Lesson } from "../../lib/types";

export const capacityToShipPackages: Lesson = {
  question: 1011,
  statement:
    "Packages with weights `weights` must be shipped in order on a conveyor belt within `days` days. Each day the ship loads a contiguous prefix of the remaining packages, and the total weight loaded that day may not exceed the ship's capacity. Return the smallest capacity that ships everything in `days` days.",
  example: {
    input: "weights = [1,2,3,4,5,6,7,8,9,10], days = 5",
    output: "15",
    explanation:
      "With capacity 15 the day loads are 15, 13, 8, 9, 10 - exactly five days. Capacity 14 needs six days, so 15 is the minimum.",
  },
  tags: ["Array", "Binary Search", "Greedy"],
  approaches: [
    {
      id: "linear-search",
      name: "Try every capacity",
      tagline: "Climb from the heaviest package upward until the greedy simulation fits in days.",
      time: "O(n · sum(weights))",
      space: "O(1)",
      pseudocode: [
        "capacity = max(weights)          # must fit the heaviest package",
        "while True:",
        "    days_used, load = 1, 0",
        "    for w in weights:",
        "        if load + w > capacity:",
        "            days_used += 1; load = 0",
        "        load += w",
        "    if days_used <= days: return capacity",
        "    capacity += 1",
      ],
      code: `def ship_within_days(weights, days):
    capacity = max(weights)
    while True:
        days_used, load = 1, 0
        for w in weights:
            if load + w > capacity:
                days_used += 1
                load = 0
            load += w
        if days_used <= days:
            return capacity
        capacity += 1`,
      steps: [
        {
          title: "Start at the heaviest package",
          body:
            "A ship must be able to carry the single heaviest package, so the smallest capacity worth trying is `max(weights) = 10`.\n\nThe plan: simulate capacities 10, 11, 12, ... and return the first one that finishes within `days = 5` days.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "weights",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 9: "active" },
              pointers: [{ name: "max", index: 9 }],
              caption: "the heaviest package sets the lower bound",
            },
            {
              kind: "vars",
              items: [
                { name: "capacity", value: "10" },
                { name: "days", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Capacity 10: day 1 fills up",
          body:
            "Load packages in order while they fit: `1+2+3+4 = 10`. The next package is 5, and `10 + 5 = 15` exceeds 10, so day 1 closes with four packages.\n\nFilling each day as much as possible is safe - an emptier day never helps later.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "weights",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              window: { from: 0, to: 3 },
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "compare" },
              pointers: [{ name: "w", index: 4, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "10",
              op: "+",
              right: "5",
              result: "15",
              verdict: "too-big",
              verdictText: "exceeds capacity 10",
            },
          ],
        },
        {
          title: "Capacity 10 needs 7 days",
          body:
            "After day 1, every remaining package rides alone - any two of 5..10 already exceed 10 (`5 + 6 = 11`). That is `1 + 6 = 7` days.\n\n`7 > 5`, so capacity 10 is rejected and the loop raises it to 11.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "weights",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "muted",
                5: "muted",
                6: "muted",
                7: "muted",
                8: "muted",
                9: "muted",
              },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "6",
              result: "7",
              verdict: "too-big",
              verdictText: "more than days = 5",
            },
            {
              kind: "vars",
              items: [
                { name: "days_used", value: "7" },
                { name: "days", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Capacity 14: six days",
          body:
            "The loop repeats the same simulation for 11, 12 and 13. Look at 14 - if even 14 fails, every smaller capacity fails too. Its day loads are 10, 11, 7, 8, 9, 10: six days.\n\nSix is more than five, so 14 is rejected as well.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "weights",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              window: { from: 0, to: 3 },
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "compare" },
              pointers: [{ name: "w", index: 4, tone: "mint" }],
            },
            {
              kind: "vars",
              label: "day loads at capacity 14",
              items: [
                { name: "day 1", value: "10" },
                { name: "day 2", value: "11" },
                { name: "day 3", value: "7" },
                { name: "day 4", value: "8" },
                { name: "day 5", value: "9" },
                { name: "day 6", value: "10" },
              ],
            },
          ],
        },
        {
          title: "14 fails → next is 15",
          body:
            "A smaller ship can never need fewer days: less room per day means the same or more trips. So capacities 11, 12 and 13 fail too, and the loop moves on to 15.\n\nThis is why the linear search is slow - it re-runs the whole simulation for every candidate.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "capacity", value: "15", state: "active" },
                { name: "days", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Capacity 15: five days",
          body:
            "Day 1: `1+2+3+4+5 = 15` exactly, and `15 + 6 = 21` does not fit. Day 2: `6+7 = 13`. Then 8, 9 and 10 ride alone.\n\nThe five day loads are 15, 13, 8, 9, 10 - exactly `days = 5`, so the loop returns 15.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "weights",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              window: { from: 0, to: 4 },
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active", 5: "compare" },
              pointers: [{ name: "w", index: 5, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "15",
              op: "+",
              right: "6",
              result: "21",
              verdict: "too-big",
              verdictText: "exceeds capacity 15",
            },
            {
              kind: "vars",
              label: "day loads at capacity 15",
              items: [
                { name: "day 1", value: "15" },
                { name: "day 2", value: "13" },
                { name: "day 3", value: "8" },
                { name: "day 4", value: "9" },
                { name: "day 5", value: "10" },
              ],
            },
          ],
        },
        {
          title: "Return 15",
          body:
            "Capacity 15 is the first one that needs at most five days, and every smaller capacity needs more. That makes 15 the minimum.\n\nThe cost: up to `sum(weights) - max(weights) + 1` simulations, each O(n).",
          pseudoLine: 8,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "15", sub: "smallest capacity for 5 days" }],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search on capacity",
      tagline: "The day count only shrinks as capacity grows - so binary search the answer.",
      time: "O(n log(sum(weights)))",
      space: "O(1)",
      pseudocode: [
        "left, right = max(weights), sum(weights)",
        "while left <= right:",
        "    mid = (left + right) // 2",
        "    if can_ship(mid):",
        "        right = mid - 1        # mid works, try smaller",
        "    else:",
        "        left = mid + 1         # mid too small",
        "return left                    # smallest working capacity",
      ],
      code: `def ship_within_days(weights, days):
    def can_ship(capacity):
        days_used, load = 1, 0
        for w in weights:
            if load + w > capacity:
                days_used += 1
                load = 0
            load += w
        return days_used <= days

    left, right = max(weights), sum(weights)
    while left <= right:
        mid = (left + right) // 2
        if can_ship(mid):
            right = mid - 1
        else:
            left = mid + 1
    return left`,
      steps: [
        {
          title: "The answer lies in [10, 55]",
          body:
            "A capacity below `max(weights) = 10` can never carry package 10, while `sum(weights) = 55` ships everything in one day. So the answer sits in `[left, right] = [10, 55]`.\n\nBinary search tests the middle and keeps only the half that can still contain the answer.",
          pseudoLine: 1,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "weights",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              caption: "answer is between max = 10 and sum = 55",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "10" },
                { name: "right", value: "55" },
                { name: "days", value: "5" },
              ],
            },
          ],
        },
        {
          title: "mid = 32 fits → right = 31",
          body:
            "`mid = (10 + 55) // 2 = 32`. Simulate: day 1 takes 1..7 (28), day 2 takes 8, 9, 10 (27) - only 2 days, well within 5.\n\n32 works, but a smaller capacity might too: discard 32 and everything above, `right = 31`.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "calc",
              left: "(10 + 55)",
              op: "//",
              right: "2",
              result: "32",
            },
            {
              kind: "vars",
              items: [
                { name: "days needed", value: "2", state: "found" },
                { name: "≤ days?", value: "yes", state: "found" },
                { name: "left", value: "10" },
                { name: "right", value: "31", state: "active" },
              ],
            },
          ],
        },
        {
          title: "mid = 20 fits → right = 19",
          body:
            "`(10 + 31) // 2 = 20`. Day loads: 15, 13, 17, 10 - four days, still within 5.\n\nSo 20 works and the upper half shrinks again: `right = 19`.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              left: "(10 + 31)",
              op: "//",
              right: "2",
              result: "20",
            },
            {
              kind: "vars",
              label: "day loads at capacity 20",
              items: [
                { name: "day 1", value: "15" },
                { name: "day 2", value: "13" },
                { name: "day 3", value: "17" },
                { name: "day 4", value: "10" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "days needed", value: "4", state: "found" },
                { name: "left", value: "10" },
                { name: "right", value: "19", state: "active" },
              ],
            },
          ],
        },
        {
          title: "mid = 14 fails → left = 15",
          body:
            "`(10 + 19) // 2 = 14`. Day loads: 10, 11, 7, 8, 9, 10 - six days, more than 5. Capacity 14 is too small.\n\nSince a smaller capacity can only need more days, everything ≤ 14 is discarded: `left = 15`.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              left: "(10 + 19)",
              op: "//",
              right: "2",
              result: "14",
            },
            {
              kind: "vars",
              label: "day loads at capacity 14",
              items: [
                { name: "day 1", value: "10" },
                { name: "day 2", value: "11" },
                { name: "day 3", value: "7" },
                { name: "day 4", value: "8" },
                { name: "day 5", value: "9" },
                { name: "day 6", value: "10" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "days needed", value: "6", state: "active" },
                { name: "left", value: "15", state: "active" },
                { name: "right", value: "19" },
              ],
            },
          ],
        },
        {
          title: "mid = 17 fits → right = 16",
          body:
            "`(15 + 19) // 2 = 17`. Day loads: 15, 13, 17, 10 - four days, so 17 works and `right = 16`.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              left: "(15 + 19)",
              op: "//",
              right: "2",
              result: "17",
            },
            {
              kind: "vars",
              label: "day loads at capacity 17",
              items: [
                { name: "day 1", value: "15" },
                { name: "day 2", value: "13" },
                { name: "day 3", value: "17" },
                { name: "day 4", value: "10" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "days needed", value: "4", state: "found" },
                { name: "left", value: "15" },
                { name: "right", value: "16", state: "active" },
              ],
            },
          ],
        },
        {
          title: "mid = 15 fits → right = 14",
          body:
            "`(15 + 16) // 2 = 15`. Day loads: 15, 13, 8, 9, 10 - exactly five days. Capacity 15 works, so `right = 14`.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              left: "(15 + 16)",
              op: "//",
              right: "2",
              result: "15",
            },
            {
              kind: "vars",
              label: "day loads at capacity 15",
              items: [
                { name: "day 1", value: "15" },
                { name: "day 2", value: "13" },
                { name: "day 3", value: "8" },
                { name: "day 4", value: "9" },
                { name: "day 5", value: "10" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "days needed", value: "5", state: "found" },
                { name: "left", value: "15" },
                { name: "right", value: "14", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Range empty → return left = 15",
          body:
            "Now `left = 15 > right = 14`, so the loop stops. `left` is the first capacity that ever worked - the minimum.\n\nAbout `log₂(46) ≈ 6` simulations instead of up to 46, each O(n).",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "15", state: "found" },
                { name: "right", value: "14", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "15", sub: "O(n log(sum)) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
