import type { Lesson } from "../../lib/types";

export const maxWeeksYouCanWork: Lesson = {
  question: 1953,
  statement:
    "There are `n` projects. You are given an integer array `milestones`, where `milestones[i]` is the number of milestones project `i` still has. Every week you finish exactly one milestone of one project, but you may never work on the same project two weeks in a row. Return the maximum number of weeks you can keep working.",
  example: {
    input: "milestones = [1, 2, 3]",
    output: "6",
    explanation:
      "One optimal 6-week order is project 2, 1, 2, 0, 1, 2 - every milestone is used. For [5, 2, 1] the answer is 7: the largest project blocks the schedule.",
  },
  tags: ["Array", "Greedy", "Math"],
  approaches: [
    {
      id: "simulate",
      name: "Week-by-week simulation",
      tagline: "Each week, work the biggest pile you are allowed to touch.",
      time: "O(n · weeks)",
      space: "O(n)",
      pseudocode: [
        "piles = copy of milestones",
        "weeks, last = 0, -1",
        "while true:",
        "    best = largest pile with work left and index != last",
        "    if best == -1:",
        "        return weeks",
        "    piles[best] -= 1",
        "    weeks += 1",
        "    last = best",
      ],
      code: `def number_of_weeks(milestones):
    piles = milestones[:]
    weeks, last = 0, -1
    while True:
        best = -1
        for i, p in enumerate(piles):
            if p > 0 and i != last and (best == -1 or p > piles[best]):
                best = i
        if best == -1:
            return weeks
        piles[best] -= 1
        weeks += 1
        last = best`,
      steps: [
        {
          title: "Set up the piles",
          body:
            "Work on a copy so the input stays intact. `weeks` counts the weeks survived so far and `last` remembers which project was used last week (`-1` means none).\n\nWith `milestones = [1, 2, 3]` the piles start as 1, 2 and 3.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [1, 2, 3],
              caption: "milestones left per project",
            },
            {
              kind: "vars",
              items: [
                { name: "weeks", value: "0" },
                { name: "last", value: "none" },
              ],
            },
          ],
        },
        {
          title: "Week 1: work project 2",
          body:
            "Nothing was used last week, so every non-empty pile is allowed. The scan finds the largest: project 2 with 3 milestones.\n\nWork one: the pile drops to 2, `weeks = 1`, and project 2 becomes off-limits for next week.",
          pseudoLine: 4,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why work the biggest first?",
            text: "The largest pile is the one most likely to run out of different projects to sit next to, so spending it while others are still available never hurts.",
          },
          visual: [
            {
              kind: "array",
              label: "piles after week 1",
              values: [1, 2, 2],
              states: { 2: "found" },
              pointers: [{ name: "last", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "weeks", value: "1" },
                { name: "last", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Week 2: work project 1",
          body:
            "Project 2 is blocked, so the allowed piles are 1 (project 0) and 2 (project 1). The biggest is project 1 - work it: 2 becomes 1, `weeks = 2`, `last = 1`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "piles after week 2",
              values: [1, 1, 2],
              states: { 1: "found", 2: "muted" },
              pointers: [{ name: "last", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "weeks", value: "2" },
                { name: "last", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Week 3: work project 2",
          body:
            "Project 1 is blocked now. Allowed: project 0 (1) and project 2 (2). Take project 2: `weeks = 3`, `last = 2`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "piles after week 3",
              values: [1, 1, 1],
              states: { 2: "found", 1: "muted" },
              pointers: [{ name: "last", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "weeks", value: "3" },
                { name: "last", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Week 4: work project 0",
          body:
            "Projects 0 and 1 are tied at 1 milestone. The scan keeps the first strict maximum, so project 0 wins the tie: `weeks = 4`, `last = 0`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "piles after week 4",
              values: [0, 1, 1],
              states: { 0: "found", 2: "muted" },
              pointers: [{ name: "last", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "weeks", value: "4" },
                { name: "last", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Week 5: work project 1",
          body:
            "Project 0 is empty and blocked anyway. Projects 1 and 2 both have 1 - the scan picks project 1: `weeks = 5`, `last = 1`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "piles after week 5",
              values: [0, 0, 1],
              states: { 1: "found", 0: "muted" },
              pointers: [{ name: "last", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "weeks", value: "5" },
                { name: "last", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Week 6: work project 2",
          body:
            "Only project 2 has work left, and it was not used last week - so it is allowed. `weeks = 6`, `last = 2`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "piles after week 6",
              values: [0, 0, 0],
              states: { 2: "found", 1: "muted" },
              pointers: [{ name: "last", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "weeks", value: "6" },
                { name: "last", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Nothing left → return 6",
          body:
            "Every pile is empty, so the scan leaves `best = -1` and the loop returns `weeks = 6`.\n\nAll six milestones were used - this input has no blocking project.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "piles",
              values: [0, 0, 0],
              states: { 0: "out", 1: "out", 2: "out" },
            },
            {
              kind: "answer",
              label: "return",
              value: "6",
              sub: "every milestone scheduled",
            },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search the answer",
      tagline: "If W weeks are possible, every shorter W is too - so search for the largest feasible W.",
      time: "O(n log total)",
      space: "O(1)",
      pseudocode: [
        "total = sum(milestones)",
        "lo, hi = 0, total",
        "while lo < hi:",
        "    mid = (lo + hi + 1) // 2",
        "    capacity = sum(min(m, (mid + 1) // 2) for m in milestones)",
        "    if capacity >= mid:",
        "        lo = mid",
        "    else:",
        "        hi = mid - 1",
        "return lo",
      ],
      code: `def number_of_weeks(milestones):
    total = sum(milestones)
    lo, hi = 0, total
    while lo < hi:
        mid = (lo + hi + 1) // 2
        capacity = sum(min(m, (mid + 1) // 2) for m in milestones)
        if capacity >= mid:
            lo = mid
        else:
            hi = mid - 1
    return lo`,
      steps: [
        {
          title: "Search the answer, don't build it",
          body:
            "A schedule of `W` weeks, cut short, is a schedule of `W - 1` weeks - so feasibility is monotone. We can binary search for the largest feasible `W` between 0 and the total milestone count.\n\nFor `[1, 2, 3]`: `lo = 0`, `hi = 6`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "milestones",
              values: [1, 2, 3],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "6" },
                { name: "lo", value: "0" },
                { name: "hi", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Try mid = 3",
          body:
            "`mid = (lo + hi + 1) // 2` rounds up, so the search never gets stuck: `0 + 6 + 1 = 7`, and `7 // 2 = 3`.\n\nNow ask: can we actually work 3 weeks?",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi + 1) // 2",
              left: "7",
              op: "//",
              right: "2",
              result: "3",
            },
          ],
        },
        {
          title: "Cap each project at 2",
          body:
            "In a 3-week schedule there are 2 odd positions (weeks 1 and 3), so a single project can appear at most `(3 + 1) // 2 = 2` times - no two of its weeks can be adjacent.\n\nSo each project contributes at most `min(m, 2)`: `1 + 2 + 2 = 5` total capacity.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Why capacity decides feasibility",
            text: "If the capped total reaches mid, pick mid milestones without any project exceeding ceil(mid/2) - such a multiset can always be arranged with no two equal neighbours. Otherwise mid weeks are impossible.",
          },
          visual: [
            {
              kind: "calc",
              label: "cap = (mid + 1) // 2",
              left: "4",
              op: "//",
              right: "2",
              result: "2",
            },
            {
              kind: "array",
              label: "min(m, 2) per project",
              values: [1, 2, 2],
            },
            {
              kind: "vars",
              items: [{ name: "capacity", value: "5" }],
            },
          ],
        },
        {
          title: "5 ≥ 3 → raise lo",
          body:
            "Capacity 5 is at least the 3 weeks requested, so 3 weeks are feasible. Move the lower bound up: `lo = 3`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "5",
              op: ">=",
              right: "3",
              result: "true",
              verdict: "match",
              verdictText: "3 weeks can be scheduled",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "3" },
                { name: "hi", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Try mid = 5",
          body:
            "Next probe: `(3 + 6 + 1) // 2 = 10 // 2 = 5`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi + 1) // 2",
              left: "10",
              op: "//",
              right: "2",
              result: "5",
            },
          ],
        },
        {
          title: "Capacity at 5 is 6",
          body:
            "Cap: `(5 + 1) // 2 = 3`. Each project can give at most 3: `min(1,3) + min(2,3) + min(3,3) = 1 + 2 + 3 = 6`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "cap = (mid + 1) // 2",
              left: "6",
              op: "//",
              right: "2",
              result: "3",
            },
            {
              kind: "array",
              label: "min(m, 3) per project",
              values: [1, 2, 3],
            },
            {
              kind: "vars",
              items: [{ name: "capacity", value: "6" }],
            },
          ],
        },
        {
          title: "6 ≥ 5 → raise lo again",
          body: "5 weeks are feasible: `lo = 5`, `hi` stays 6.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "6",
              op: ">=",
              right: "5",
              result: "true",
              verdict: "match",
              verdictText: "5 weeks can be scheduled",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "5" },
                { name: "hi", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Try mid = 6",
          body: "`(5 + 6 + 1) // 2 = 12 // 2 = 6` - the top of the range.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "mid = (lo + hi + 1) // 2",
              left: "12",
              op: "//",
              right: "2",
              result: "6",
            },
          ],
        },
        {
          title: "Capacity at 6 is 6",
          body:
            "Cap: `(6 + 1) // 2 = 3`, so the projects can give `1 + 2 + 3 = 6` - exactly the 6 milestones we have.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "cap = (mid + 1) // 2",
              left: "7",
              op: "//",
              right: "2",
              result: "3",
            },
            {
              kind: "vars",
              items: [
                { name: "capacity", value: "6" },
                { name: "milestones", value: "6" },
              ],
            },
          ],
        },
        {
          title: "6 ≥ 6 → lo = 6",
          body:
            "Feasible again, so `lo = 6`. Now `lo == hi` and the loop ends - we have squeezed the range to a single value.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "6",
              op: ">=",
              right: "6",
              result: "true",
              verdict: "match",
              verdictText: "6 weeks can be scheduled",
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "6" },
                { name: "hi", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Return the converged lo",
          body:
            "`lo = 6` is the largest feasible week count, so return it. All milestones can be scheduled - the largest project (3) never exceeds the others' total plus one (4).",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "6",
              sub: "O(n log total) · binary search on the answer",
            },
          ],
        },
      ],
    },
    {
      id: "max-vs-rest",
      name: "Max vs the rest",
      tagline: "Only the largest project can block - compare it with the sum of all others.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "total = sum(milestones)",
        "largest = max(milestones)",
        "rest = total - largest",
        "if largest > rest + 1:",
        "    return 2 * rest + 1",
        "return total",
      ],
      code: `def number_of_weeks(milestones):
    total = sum(milestones)
    largest = max(milestones)
    rest = total - largest
    if largest > rest + 1:
        return 2 * rest + 1
    return total`,
      steps: [
        {
          title: "Total the milestones",
          body:
            "The absolute ceiling is the total number of milestones - we can never work more weeks than that. For `[1, 2, 3]`: `1 + 2 + 3 = 6`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "bars",
              label: "milestones",
              values: [1, 2, 3],
            },
            {
              kind: "calc",
              left: "1 + 2",
              op: "+",
              right: "3",
              result: "6",
            },
            {
              kind: "vars",
              items: [{ name: "total", value: "6" }],
            },
          ],
        },
        {
          title: "Biggest project: 3",
          body:
            "Only the largest pile can run out of *different* neighbours - the others can always alternate among themselves. Find it: `largest = 3`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "milestones",
              values: [1, 2, 3],
              states: { 2: "active" },
              pointers: [{ name: "max", index: 2 }],
            },
            {
              kind: "vars",
              items: [{ name: "largest", value: "3" }],
            },
          ],
        },
        {
          title: "Everyone else: 3",
          body:
            "`rest = total - largest = 6 - 3 = 3`. These are the milestones that can be placed *between* two weeks of the big project.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "bars",
              label: "milestones",
              values: [1, 2, 3],
              states: { 0: "found", 1: "found", 2: "muted" },
            },
            {
              kind: "calc",
              left: "6",
              op: "−",
              right: "3",
              result: "3",
            },
            {
              kind: "vars",
              items: [{ name: "rest", value: "3" }],
            },
          ],
        },
        {
          title: "Separators available: 4",
          body:
            "`rest` milestones can separate at most `rest + 1` weeks of one project (before, between, after). Compute that bound: `3 + 1 = 4`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
            },
            {
              kind: "vars",
              items: [{ name: "rest + 1", value: "4" }],
            },
          ],
        },
        {
          title: "3 ≤ 4 → no blocking",
          body:
            "Compare `largest > rest + 1`: `3 > 4` is false. The big project fits between the others, so every milestone can be used.\n\nWhen the comparison flips, the big project is the bottleneck.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "The other official example, [5, 2, 1]",
            text: "total = 8, largest = 5, rest = 3. Now 5 > 3 + 1, so after the 3 others separate 4 weeks of the big project we stop: 2·3 + 1 = 7 weeks, not 8.",
          },
          visual: [
            {
              kind: "calc",
              left: "3",
              op: ">",
              right: "4",
              result: "false",
              verdict: "too-small",
              verdictText: "3 ≤ 4 → the big project fits",
            },
          ],
        },
        {
          title: "Return total = 6",
          body:
            "The blocking branch is skipped, so `number_of_weeks([1, 2, 3])` returns `total = 6` in one linear pass.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "6",
              sub: "[1, 2, 3] → all milestones · [5, 2, 1] → 7",
            },
          ],
        },
      ],
    },
  ],
};
