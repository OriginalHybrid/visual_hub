import type { Lesson } from "../../lib/types";

export const boatsToSavePeople: Lesson = {
  question: 881,
  statement:
    "You are given `people`, where `people[i]` is the weight of the i-th person, and `limit`, the maximum total weight a boat can carry. Each boat carries at most two people. Return the minimum number of boats needed to rescue everyone.",
  example: {
    input: "people = [3, 2, 2, 1], limit = 3",
    output: "3",
    explanation: "One optimal packing: (3), (2, 1), (2).",
  },
  tags: ["Array", "Two Pointers", "Greedy", "Sorting"],
  approaches: [
    {
      id: "scan-for-extremes",
      name: "Heaviest-first scan",
      tagline: "Each round scan the pool for the heaviest and the lightest, then pair them if they fit.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "pool = copy of people",
        "boats = 0",
        "while pool:",
        "    heaviest = max(pool); pool.remove(heaviest)",
        "    partner = min(pool) if pool else None",
        "    if partner is not None and heaviest + partner <= limit:",
        "        pool.remove(partner)",
        "    boats += 1",
        "return boats",
      ],
      code: `def num_rescue_boats(people, limit):
    pool = list(people)
    boats = 0
    while pool:
        heaviest = max(pool)
        pool.remove(heaviest)
        partner = min(pool) if pool else None
        if partner is not None and heaviest + partner <= limit:
            pool.remove(partner)
        boats += 1
    return boats`,
      steps: [
        {
          title: "No sorting - scan every round",
          body:
            "One rule is certain: the heaviest person must cross in some boat. So each round takes the heaviest, then looks for the lightest person who could share the ride.\n\nWithout sorting, both lookups are full scans of the pool - that is where the cost comes from.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "pool", values: [3, 2, 2, 1] },
            { kind: "vars", items: [{ name: "boats", value: "0" }, { name: "limit", value: "3" }] },
          ],
        },
        {
          title: "max(pool) = 3",
          body:
            "Scan the pool for the heaviest: `3`, at index 0. Nothing is removed yet - we only located it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "pool",
              values: [3, 2, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "max", index: 0 }],
            },
            { kind: "vars", items: [{ name: "heaviest", value: "3" }] },
          ],
        },
        {
          title: "Remove 3 · lightest is 1",
          body:
            "`3` leaves the pool, then `min` scans what remains: `1`, at index 2.\n\nThe heaviest can only share with somebody light enough, so the lightest is the best candidate to test first.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "pool",
              values: [2, 2, 1],
              states: { 2: "active" },
              pointers: [{ name: "min", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "heaviest", value: "3" },
                { name: "partner", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Weigh: 3 + 1 = 4",
          body: "Compute the combined weight before deciding anything: `3 + 1 = 4`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "heaviest + partner",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdict: "too-big",
              verdictText: "4 > limit 3",
            },
            {
              kind: "vars",
              items: [
                { name: "heaviest", value: "3" },
                { name: "partner", value: "1" },
              ],
            },
          ],
        },
        {
          title: "4 > 3 → 1 stays · boats = 1",
          body:
            "The pair is too heavy, so `1` is not removed. And since `1` is the lightest, nobody could share with `3` - the heaviest sails alone and one boat is counted.\n\n`boats = 1`, pool = [2, 2, 1].",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "pool", values: [2, 2, 1] },
            { kind: "vars", items: [{ name: "boats", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Round 2: max = 2",
          body:
            "Another scan finds the heaviest `2` at index 0; it is removed, leaving [2, 1].",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "pool",
              values: [2, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "max", index: 0 }],
            },
            { kind: "vars", items: [{ name: "heaviest", value: "2" }] },
          ],
        },
        {
          title: "Partner: min = 1",
          body: "The lightest of the rest is `1`, at index 1.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "pool",
              values: [2, 1],
              states: { 1: "active" },
              pointers: [{ name: "min", index: 1 }],
            },
            { kind: "vars", items: [{ name: "partner", value: "1" }] },
          ],
        },
        {
          title: "Weigh: 2 + 1 = 3",
          body: "`2 + 1 = 3` - exactly the limit.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "pool",
              values: [2, 1],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "2 + 1", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "3 ≤ limit 3",
            },
          ],
        },
        {
          title: "They share: boats = 2",
          body:
            "`3 ≤ 3`, so `1` is removed as well and both cross in one boat. `boats = 2`, pool = [2].",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "pool", values: [2] },
            { kind: "vars", items: [{ name: "boats", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Last person: boats = 3",
          body:
            "One person is left: they become the heaviest, no partner remains, and a third boat is used - O(n²) in total, because every round rescanned the pool.\n\nSorting once would make the heaviest and lightest available instantly.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "array", label: "pool", values: [2], states: { 0: "out" }, caption: "pool is now empty" },
            { kind: "vars", items: [{ name: "boats", value: "3", state: "found" }] },
            { kind: "answer", label: "return", value: "3", sub: "3 boats · O(n²)" },
          ],
        },
      ],
    },
    {
      id: "sort-two-pointers",
      name: "Sort + two pointers",
      tagline: "Sort once, then always weigh the lightest against the heaviest and squeeze inward.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "people.sort()",
        "boats = 0",
        "left, right = 0, len(people) - 1",
        "while left < right:",
        "    if people[left] + people[right] <= limit:",
        "        left += 1",
        "    right -= 1",
        "    boats += 1",
        "if left == right:",
        "    boats += 1",
        "return boats",
      ],
      code: `def num_rescue_boats(people, limit):
    people.sort()
    boats = 0
    left, right = 0, len(people) - 1
    while left < right:
        if people[left] + people[right] <= limit:
            left += 1
        right -= 1
        boats += 1
    if left == right:
        boats += 1
    return boats`,
      steps: [
        {
          title: "Sort the weights",
          body:
            "Sorting costs O(n log n) once, but it puts the lightest on the left and the heaviest on the right - exactly the two people we compare each round.\n\nSorted: [1, 2, 2, 3].",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "people (sorted)",
              values: [1, 2, 2, 3],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "boats", value: "0" }, { name: "limit", value: "3" }] },
          ],
        },
        {
          title: "Weigh the ends: 1 + 3 = 4",
          body:
            "The heaviest must cross now; the only question is whether the lightest can join. Compute first: `1 + 3 = 4`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "people (sorted)",
              values: [1, 2, 2, 3],
              states: { 0: "active", 3: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 3, label: "1 + 3", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "3",
              result: "4",
              verdict: "too-big",
              verdictText: "4 > limit 3",
            },
          ],
        },
        {
          title: "4 > 3 → 3 goes alone",
          body:
            "Too heavy: the lightest cannot join, and nobody else is lighter - so `3` must cross alone. `left` stays, `right` moves to 2, one boat is used.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "people (sorted)",
              values: [1, 2, 2, 3],
              states: { 3: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "boats", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Weigh again: 1 + 2 = 3",
          body: "New pair, same computation: `1 + 2 = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "people (sorted)",
              values: [1, 2, 2, 3],
              states: { 0: "active", 2: "compare", 3: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "1 + 2", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
              verdict: "match",
              verdictText: "3 ≤ limit 3",
            },
          ],
        },
        {
          title: "3 ≤ 3 → both board",
          body:
            "The pair fits, so the lightest boards too (`left` → 1). The heaviest leaves either way (`right` → 1) and one boat is counted: `boats = 2`.\n\nThe pointers met - `left < right` is now false.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "people (sorted)",
              values: [1, 2, 2, 3],
              states: { 0: "found", 2: "found", 3: "out" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "boats", value: "2", state: "new" }] },
          ],
        },
        {
          title: "One person left in the middle",
          body:
            "`left == right` leaves person `2` without a partner. The loop only handles pairs, so the leftover gets a boat of their own: `boats = 3`.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "people (sorted)",
              values: [1, 2, 2, 3],
              states: { 0: "found", 1: "active", 2: "found", 3: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "1" },
                { name: "left == right", value: "True", state: "active" },
                { name: "boats", value: "2 → 3" },
              ],
            },
          ],
        },
        {
          title: "Return 3",
          body:
            "Three boats: (1, 2), (2), (3). The greedy is optimal: if the lightest cannot fit with the heaviest, nobody can, and when they do fit, pairing them never costs more boats than separating them.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "3", sub: "O(n log n) time · O(n) sort space" },
          ],
        },
      ],
    },
  ],
};
