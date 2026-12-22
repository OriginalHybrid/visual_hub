import type { Lesson } from "../../lib/types";

export const maximumNumberOfPeopleThatCanBeCaughtInTag: Lesson = {
  question: 1989,
  statement:
    "You are playing tag: `team[i] = 1` means the person at index `i` is “it”, while `team[i] = 0` means they are not. A person who is “it” at index `i` can catch one person whose index is in `[i - dist, i + dist]` and who is not “it”. Return the maximum number of people that can be caught.",
  example: {
    input: "team = [0, 1, 0, 1, 0], dist = 3",
    output: "2",
    explanation:
      "The “it” at index 1 catches index 2, and the “it” at index 3 catches index 0. Index 4 stays free.",
  },
  tags: ["Array", "Two Pointers", "Greedy"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every “it”, rescan the whole team for a free person in reach.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "caught = 0, taken = [False] * n",
        "for i in range(n):",
        "    if team[i] != 1: continue",
        "    for j in range(n):",
        "        if team[j] != 0 or taken[j]: continue",
        "        if abs(i - j) <= dist:",
        "            taken[j] = True",
        "            caught += 1",
        "            break",
        "return caught",
      ],
      code: `def catch_max_people(team, dist):
    n = len(team)
    caught = 0
    taken = [False] * n
    for i in range(n):
        if team[i] != 1:
            continue
        for j in range(n):
            if team[j] != 0 or taken[j]:
                continue
            if abs(i - j) <= dist:
                taken[j] = True
                caught += 1
                break
    return caught`,
      steps: [
        {
          title: "Set up the search",
          body:
            "For each person who is “it”, we try to find one free person to catch. `taken` remembers who has already been caught so nobody is counted twice.\n\nHere `n = 5` and `dist = 3`; the two catchers sit at indexes 1 and 3.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "team",
              values: [0, 1, 0, 1, 0],
              states: { 1: "active", 3: "active" },
              caption: "1 = “it” (catcher) · 0 = catchable",
            },
            {
              kind: "vars",
              items: [
                { name: "dist", value: "3" },
                { name: "caught", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0 is not “it”",
          body:
            "`team[0] = 0`: this person can be caught, but cannot catch anyone. The outer loop only does work when `team[i] == 1`, so `i` moves on.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "team",
              values: [0, 1, 0, 1, 0],
              states: { 0: "muted", 1: "active", 3: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
          ],
        },
        {
          title: "i = 1 catches j = 0",
          body:
            "For the “it” at index 1, the inner loop starts scanning at `j = 0`. That person is a free 0, and the distance `|1 − 0| = 1` fits inside `dist = 3`.\n\nSo mark index 0 as taken and raise `caught` to 1 - then break, because one catcher catches at most one person.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "team",
              values: [0, 1, 0, 1, 0],
              states: { 0: "found", 1: "active", 3: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 0, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "distance 1", tone: "mint" }],
            },
            {
              kind: "calc",
              label: "reach check",
              left: "1",
              op: "−",
              right: "0",
              result: "1",
              verdict: "match",
              verdictText: "|1 − 0| = 1 ≤ dist 3",
            },
            {
              kind: "vars",
              items: [
                { name: "caught", value: "1" },
                { name: "taken[0]", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 3 · j = 0 is taken",
          body:
            "The next catcher is at index 3 (index 2 is another 0, skipped). Its inner scan restarts at `j = 0`, but index 0 is already caught - a pair needs two different people.\n\nSo `j` moves on to 1.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "team",
              values: [0, 1, 0, 1, 0],
              states: { 0: "found", 3: "active" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "j = 1 is “it”",
          body:
            "`team[1] = 1`: a catcher cannot be caught, so this index is skipped too. `j` advances to 2, the next potential target.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "team",
              values: [0, 1, 0, 1, 0],
              states: { 0: "found", 1: "muted", 3: "active" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "i = 3 catches j = 2",
          body:
            "Index 2 is a free 0 and `|3 − 2| = 1 ≤ 3`, so catch them too: `taken[2] = True`, `caught = 2`.\n\nBoth catchers are now busy, which is the maximum here.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "team",
              values: [0, 1, 0, 1, 0],
              states: { 0: "found", 1: "muted", 2: "found", 3: "active" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "distance 1", tone: "mint" }],
            },
            {
              kind: "calc",
              label: "reach check",
              left: "3",
              op: "−",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "|3 − 2| = 1 ≤ dist 3",
            },
            {
              kind: "vars",
              items: [
                { name: "caught", value: "2" },
                { name: "taken[2]", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "`i = 4` is one more 0, so the outer loop finishes. Index 4 was never caught because both catchers were already busy.\n\nCorrect - but each “it” rescanned the whole array, which is why this is O(n²).",
          pseudoLine: 10,
          codeLine: 15,
          note: {
            kind: "warn",
            title: "The cost of rescanning",
            text: "With 100,000 people the worst case does about 10¹⁰ checks. The next approaches share the work instead of repeating it.",
          },
          visual: [
            {
              kind: "array",
              label: "team",
              values: [0, 1, 0, 1, 0],
              states: { 0: "found", 2: "found", 4: "muted" },
            },
            { kind: "answer", label: "return", value: "2", sub: "two people caught" },
          ],
        },
      ],
    },
    {
      id: "positions-two-pointers",
      name: "Positions + two pointers",
      tagline: "List where each group stands, then match the two sorted lists.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "its  = [i for i, x in enumerate(team) if x == 1]",
        "free = [i for i, x in enumerate(team) if x == 0]",
        "caught = a = b = 0",
        "while a < len(its) and b < len(free):",
        "    if abs(its[a] - free[b]) <= dist:",
        "        caught += 1",
        "        a += 1",
        "        b += 1",
        "    elif free[b] < its[a]:",
        "        b += 1",
        "    else:",
        "        a += 1",
        "return caught",
      ],
      code: `def catch_max_people(team, dist):
    its = [i for i, x in enumerate(team) if x == 1]
    free = [i for i, x in enumerate(team) if x == 0]
    caught = a = b = 0
    while a < len(its) and b < len(free):
        if abs(its[a] - free[b]) <= dist:
            caught += 1
            a += 1
            b += 1
        elif free[b] < its[a]:
            b += 1
        else:
            a += 1
    return caught`,
      steps: [
        {
          title: "List the “it” people",
          body:
            "One scan of `team` collects every index where the value is 1: `its = [1, 3]`. The list comes out sorted because we read left to right.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "team",
              values: [0, 1, 0, 1, 0],
              states: { 0: "muted", 1: "found", 2: "muted", 3: "found", 4: "muted" },
              caption: "keep the indexes of the 1s",
            },
            { kind: "vars", items: [{ name: "its", value: "[1, 3]" }] },
          ],
        },
        {
          title: "List the catchable people",
          body:
            "The same scan for the 0s gives `free = [0, 2, 4]`. Now the problem is purely about two sorted lists of positions.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "its", values: [1, 3] },
            { kind: "array", label: "free", values: [0, 2, 4] },
          ],
        },
        {
          title: "Pointers at the fronts",
          body:
            "`a` walks `its` and `b` walks `free`, both starting at 0. At every step we compare the two positions they point at.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "its",
              values: [1, 3],
              pointers: [{ name: "a", index: 0 }],
            },
            {
              kind: "array",
              label: "free",
              values: [0, 2, 4],
              pointers: [{ name: "b", index: 0, tone: "mint" }],
            },
          ],
        },
        {
          title: "Match 1 with 0",
          body:
            "Compute the distance: `|1 − 0| = 1`, which is ≤ `dist = 3` - the pair is valid.\n\nCount it and advance both pointers. (If they were too far apart, one of the `elif` branches would discard the side that can never match again.)",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "its",
              values: [1, 3],
              states: { 0: "found" },
              pointers: [{ name: "a", index: 0 }],
            },
            {
              kind: "array",
              label: "free",
              values: [0, 2, 4],
              states: { 0: "found" },
              pointers: [{ name: "b", index: 0, tone: "mint" }],
            },
            {
              kind: "calc",
              label: "distance",
              left: "1",
              op: "−",
              right: "0",
              result: "1",
              verdict: "match",
              verdictText: "1 ≤ dist 3",
            },
            { kind: "vars", items: [{ name: "caught", value: "1" }] },
          ],
        },
        {
          title: "Match 3 with 2",
          body:
            "The pointers now sit on `its[1] = 3` and `free[1] = 2`: `|3 − 2| = 1 ≤ 3` again, so `caught` becomes 2 and both pointers advance past the end of `its`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "its",
              values: [1, 3],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "a", index: 1 }],
            },
            {
              kind: "array",
              label: "free",
              values: [0, 2, 4],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "b", index: 1, tone: "mint" }],
            },
            {
              kind: "calc",
              label: "distance",
              left: "3",
              op: "−",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "1 ≤ dist 3",
            },
            { kind: "vars", items: [{ name: "caught", value: "2" }] },
          ],
        },
        {
          title: "No catchers left",
          body:
            "`a = 2` is not smaller than `len(its) = 2`, so the loop stops. `free[2] = 4` stays uncaught - nobody is left to catch them.\n\nEvery index was visited a constant number of times: O(n).",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "free",
              values: [0, 2, 4],
              states: { 0: "found", 1: "found", 2: "muted" },
              pointers: [{ name: "b", index: 2, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "two-pointers-in-place",
      name: "Two pointers in place",
      tagline: "Chase a catcher and a catchable person through the array - match when they meet, skip what can never pair.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "i = j = caught = 0",
        "while i < n and j < n:",
        "    if team[i] != 1: i += 1",
        "    elif team[j] != 0: j += 1",
        "    elif abs(i - j) <= dist:",
        "        caught += 1",
        "        i += 1",
        "        j += 1",
        "    elif j < i: j += 1",
        "    else: i += 1",
        "return caught",
      ],
      code: `def catch_max_people(team, dist):
    n = len(team)
    caught = 0
    i = j = 0
    while i < n and j < n:
        if team[i] != 1:
            i += 1
        elif team[j] != 0:
            j += 1
        elif abs(i - j) <= dist:
            caught += 1
            i += 1
            j += 1
        elif j < i:
            j += 1
        else:
            i += 1
    return caught`,
      steps: [
        {
          title: "One pass, two pointers",
          body:
            "`i` only stops on catchers (`1`) and `j` only stops on catchable people (`0`). Both start at 0, and `caught = 0`.\n\nUnlike the brute force, no index is ever scanned twice.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "team",
              values: [0, 1, 0, 1, 0],
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "caught", value: "0" },
                { name: "dist", value: "3" },
              ],
            },
          ],
        },
        {
          title: "i = 0 is not “it”",
          body:
            "`team[0] = 0`, so index 0 cannot catch anyone. `i` slides one cell right, to the first 1.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "team",
              values: [0, 1, 0, 1, 0],
              states: { 0: "muted" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "i = 1, j = 0: match",
          body:
            "`team[i] = 1` and `team[j] = 0`, so both are usable. Compute the gap: `|1 − 0| = 1 ≤ dist = 3`.\n\nThey pair up: `caught = 1`, and both pointers move on.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "team",
              values: [0, 1, 0, 1, 0],
              states: { 0: "found", 1: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 0, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "gap 1", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "0",
              result: "1",
              verdict: "match",
              verdictText: "|1 − 0| ≤ dist 3",
            },
            { kind: "vars", items: [{ name: "caught", value: "1" }] },
          ],
        },
        {
          title: "i = 2 is not “it”",
          body:
            "After the match `i = 2` and `j = 1`. Index 2 is a 0, not a catcher, so `i` advances to 3.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "team",
              values: [0, 1, 0, 1, 0],
              states: { 0: "found", 2: "muted" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "j = 1 is “it”",
          body:
            "`i = 3` is a catcher, but `j = 1` is also a 1 - not catchable. `j` moves to the next 0 at index 2.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "team",
              values: [0, 1, 0, 1, 0],
              states: { 0: "found", 1: "muted" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "i = 3, j = 2: match",
          body:
            "Both cells are usable and `|3 − 2| = 1 ≤ 3`. Pair them: `caught = 2`, and the pointers move to 4 and 3.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "team",
              values: [0, 1, 0, 1, 0],
              states: { 0: "found", 2: "found", 3: "active" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "gap 1", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "2",
              result: "1",
              verdict: "match",
              verdictText: "|3 − 2| ≤ dist 3",
            },
            { kind: "vars", items: [{ name: "caught", value: "2" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "`i = 4` is a 0, so `i` becomes 5 and the `while` loop stops. Each pointer only ever moved right: at most 2n moves in total.\n\nThat is O(n) time with O(1) extra space - the optimal shape.",
          pseudoLine: 11,
          codeLine: 18,
          note: {
            kind: "tip",
            title: "Why skipping is safe",
            text: "If j sits left of i − dist, every future catcher is even further right, so j can never be caught. Symmetrically, if j sits right of i + dist, every future target is even further right, so i can never catch. Discard the hopeless side.",
          },
          visual: [
            {
              kind: "array",
              label: "team",
              values: [0, 1, 0, 1, 0],
              states: { 0: "found", 2: "found", 4: "muted" },
              pointers: [{ name: "i", index: 4 }],
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
