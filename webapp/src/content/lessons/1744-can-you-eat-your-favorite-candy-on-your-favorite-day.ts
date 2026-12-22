import type { Lesson } from "../../lib/types";

export const canYouEatYourFavoriteCandy: Lesson = {
  question: 1744,
  statement:
    "You have `candiesCount[i]` candies of type `i` and eat them in type order - type `i` only after every candy of types `0..i-1` is gone - eating at least one candy every day. For each query `[favoriteType, favoriteDay, dailyCap]`, return whether it is possible to eat a candy of `favoriteType` on day `favoriteDay` (days start at 0) without ever eating more than `dailyCap` candies in one day.",
  example: {
    input: "candiesCount = [7,4,5,3,8], queries = [[0,2,2],[4,2,4],[2,13,1000000000]]",
    output: "[true,false,true]",
    explanation:
      "Type 0 is still edible on day 2 with cap 2; type 4 starts at candy 20 but day 2 allows at most 12 candies; type 2 can be reached on day 13 thanks to the huge cap.",
  },
  tags: ["Array", "Prefix Sum"],
  approaches: [
    {
      id: "recount",
      name: "Recount per query",
      tagline: "For each query, re-add the candies before the type and test the day window.",
      time: "O(n·q)",
      space: "O(1) extra",
      pseudocode: [
        "for (t, d, cap) in queries:",
        "    before = sum(candiesCount[0:t])",
        "    up_to  = before + candiesCount[t]",
        "    earliest, latest = before // cap, up_to - 1",
        "    answer.append(earliest <= d <= latest)",
      ],
      code: `def canEat(candiesCount, queries):
    ans = []
    for t, d, cap in queries:
        before = sum(candiesCount[:t])
        up_to = before + candiesCount[t]
        earliest, latest = before // cap, up_to - 1
        ans.append(earliest <= d <= latest)
    return ans`,
      steps: [
        {
          title: "Query 0: type 0, day 2, cap 2",
          body:
            "Type `t` only becomes edible after every candy of types `0..t-1` is gone, so each query starts by counting those candies: `before = sum(candiesCount[:t])`.\n\nFor `t = 0` that is an empty sum, `before = 0`. Days are 0-indexed and you must eat at least one candy per day.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candiesCount",
              values: [7, 4, 5, 3, 8],
              states: { 0: "active" },
              pointers: [{ name: "t", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "t", value: "0" },
                { name: "d", value: "2" },
                { name: "cap", value: "2" },
                { name: "before", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Type 0 ends at candy 7",
          body:
            "`up_to = before + candiesCount[t] = 0 + 7 = 7`. Number the 27 candies 1..27: type 0 owns numbers 1..7, and `up_to = 7` is the first number *after* it.\n\nWith `before` and `up_to` we can describe the days on which type 0 can appear.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candiesCount",
              values: [7, 4, 5, 3, 8],
              states: { 0: "active" },
              pointers: [{ name: "t", index: 0 }],
            },
            { kind: "calc", left: "0", op: "+", right: "7", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "before", value: "0" },
                { name: "up_to", value: "7", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Day window [0, 6] contains day 2",
          body:
            "`earliest = before // cap = 0 // 2 = 0`: even eating 2 candies a day, day 0 is already enough to touch type 0. `latest = up_to - 1 = 6`: eating just one candy a day, the last candy of type 0 is eaten on day 6.\n\nDay 2 is inside `[0, 6]` → **true**.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "earliest = before // cap",
              left: "0",
              op: "//",
              right: "2",
              result: "0",
            },
            { kind: "calc", label: "latest = up_to − 1", left: "7", op: "−", right: "1", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "window", value: "[0, 6]" },
                { name: "d", value: "2" },
                { name: "answer", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Query 1: recount before type 4",
          body:
            "Next query: `[4, 2, 4]`. Nothing is reused - we add the earlier types again: `before = 7 + 4 + 5 + 3 = 19`.\n\nEvery query re-walks up to `t` cells; that is the cost this approach pays.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candiesCount",
              values: [7, 4, 5, 3, 8],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "t", index: 4 }],
            },
            { kind: "calc", left: "7 + 4 + 5", op: "+", right: "3", result: "19" },
          ],
        },
        {
          title: "Type 4 ends at candy 22",
          body: "`up_to = 19 + 3 = 22`, so type 4 is candy numbers 20..22.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candiesCount",
              values: [7, 4, 5, 3, 8],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "active" },
              pointers: [{ name: "t", index: 4 }],
            },
            { kind: "calc", left: "19", op: "+", right: "3", result: "22" },
          ],
        },
        {
          title: "Window [4, 21] - day 2 misses",
          body:
            "`earliest = 19 // 4 = 4`: even at 4 candies per day, four days are needed to get past the first 19 candies. `latest = 22 - 1 = 21`.\n\nDay 2 < 4, so type 4 is not edible yet → **false**.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "earliest = before // cap",
              left: "19",
              op: "//",
              right: "4",
              result: "4",
              verdict: "too-big",
              verdictText: "earliest 4 is after day 2",
            },
            { kind: "calc", label: "latest = up_to − 1", left: "22", op: "−", right: "1", result: "21" },
            {
              kind: "vars",
              items: [
                { name: "d", value: "2" },
                { name: "answer", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Query 2: recount before type 2",
          body: "`[2, 13, 1000000000]`: `before = 7 + 4 = 11` - type 2 begins at candy number 12.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candiesCount",
              values: [7, 4, 5, 3, 8],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "t", index: 2 }],
            },
            { kind: "calc", left: "7", op: "+", right: "4", result: "11" },
          ],
        },
        {
          title: "Type 2 ends at candy 16",
          body: "`up_to = 11 + 5 = 16`, so type 2 is candy numbers 12..16.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candiesCount",
              values: [7, 4, 5, 3, 8],
              states: { 0: "muted", 1: "muted", 2: "active" },
              pointers: [{ name: "t", index: 2 }],
            },
            { kind: "calc", left: "11", op: "+", right: "5", result: "16" },
          ],
        },
        {
          title: "Window [0, 15] holds day 13",
          body:
            "`earliest = 11 // 1000000000 = 0` - with a cap that huge, type 2 is reachable on day 0 - and `latest = 16 - 1 = 15`. Day 13 is inside → **true**.\n\nThe three answers are `[true, false, true]`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "11", op: "//", right: "1000000000", result: "0" },
            { kind: "calc", left: "16", op: "−", right: "1", result: "15" },
            {
              kind: "vars",
              items: [
                { name: "window", value: "[0, 15]" },
                { name: "d", value: "13" },
                { name: "answer", value: "true", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "[true, false, true]", sub: "O(n·q) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "prefix-sums",
      name: "Prefix sums",
      tagline: "One running-total table turns every query into two lookups and a comparison.",
      time: "O(n + q)",
      space: "O(n)",
      pseudocode: [
        "prefix = [0]",
        "for c in candiesCount:",
        "    prefix.append(prefix[-1] + c)",
        "for (t, d, cap) in queries:",
        "    earliest, latest = prefix[t] // cap, prefix[t + 1] - 1",
        "    answer.append(earliest <= d <= latest)",
      ],
      code: `def canEat(candiesCount, queries):
    prefix = [0]
    for c in candiesCount:
        prefix.append(prefix[-1] + c)
    ans = []
    for t, d, cap in queries:
        earliest, latest = prefix[t] // cap, prefix[t + 1] - 1
        ans.append(earliest <= d <= latest)
    return ans`,
      steps: [
        {
          title: "prefix[i] = candies before type i",
          body:
            "Instead of recounting for every query, build the running totals once. Start with `prefix = [0]`: zero candies before type 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "candiesCount", values: [7, 4, 5, 3, 8] },
            { kind: "array", label: "prefix", values: [0], indexLabels: [0] },
          ],
        },
        {
          title: "Fold in type 0: 0 + 7 = 7",
          body: "Each type is added with `prefix.append(prefix[-1] + c)`. After type 0 the list is `[0, 7]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "candiesCount",
              values: [7, 4, 5, 3, 8],
              states: { 0: "active" },
            },
            { kind: "calc", left: "0", op: "+", right: "7", result: "7" },
            { kind: "array", label: "prefix", values: [0, 7], indexLabels: [0, 1] },
          ],
        },
        {
          title: "Finish the table: [0, 7, 11, 16, 19, 27]",
          body:
            "`7 + 4 = 11`, `11 + 5 = 16`, `16 + 3 = 19`, `19 + 8 = 27`. Now `prefix[t]` is the candies before type `t` and `prefix[t + 1]` the candies up to and including it - exactly the `before` / `up_to` pair from the brute force, read in O(1).",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 7, 11, 16, 19, 27],
              indexLabels: [0, 1, 2, 3, 4, 5],
              caption: "prefix[t] = candies of types 0..t-1",
            },
          ],
        },
        {
          title: "Query 0: [0, 6] again",
          body:
            "`earliest = prefix[0] // 2 = 0`, `latest = prefix[1] - 1 = 6`. Day 2 is inside → **true** - same answer as before, now from two lookups.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 7, 11, 16, 19, 27],
              states: { 0: "active", 1: "active" },
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            { kind: "calc", left: "0", op: "//", right: "2", result: "0" },
            { kind: "calc", left: "7", op: "−", right: "1", result: "6" },
          ],
        },
        {
          title: "Query 1: window [4, 26] misses day 2",
          body:
            "`earliest = prefix[4] // 4 = 19 // 4 = 4`, `latest = prefix[5] - 1 = 27 - 1 = 26`. Day 2 is outside → **false**.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 7, 11, 16, 19, 27],
              states: { 4: "active", 5: "active" },
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            { kind: "calc", left: "19", op: "//", right: "4", result: "4" },
            { kind: "calc", left: "27", op: "−", right: "1", result: "26" },
          ],
        },
        {
          title: "Query 2: [0, 15] contains day 13",
          body:
            "`earliest = prefix[2] // 1000000000 = 11 // 1000000000 = 0`, `latest = prefix[3] - 1 = 15`. Day 13 is inside → **true**.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prefix",
              values: [0, 7, 11, 16, 19, 27],
              states: { 2: "active", 3: "active" },
              indexLabels: [0, 1, 2, 3, 4, 5],
            },
            { kind: "calc", left: "11", op: "//", right: "1000000000", result: "0" },
            { kind: "calc", left: "16", op: "−", right: "1", result: "15" },
          ],
        },
        {
          title: "O(1) per query after O(n) setup",
          body:
            "`[true, false, true]` - the same output, but each query now costs two array reads and one comparison.\n\nThe compact chain form `prefix[t] // cap < d + 1 <= prefix[t + 1]` is the same test rearranged: the left side says day `d` is not too early, the right side says type `t` still has candy.",
          pseudoLine: 6,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why the window formula works",
            text: "By the end of day d you can have eaten at most (d+1)·cap candies, so you need (d+1)·cap ≥ before+1 - that is d ≥ before // cap. And you eat at least one candy a day, so the last candy of type t (number up_to) is gone once d ≥ up_to - hence d ≤ up_to - 1.",
          },
          visual: [
            { kind: "answer", label: "return", value: "[true, false, true]", sub: "O(n + q) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
