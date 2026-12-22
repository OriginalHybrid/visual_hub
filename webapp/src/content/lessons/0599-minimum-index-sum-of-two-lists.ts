import type { Lesson } from "../../lib/types";

export const minimumIndexSumOfTwoLists: Lesson = {
  question: 599,
  statement:
    "Given two arrays of strings `list1` and `list2`, find the common strings with the least index sum. A string is common when it appears in both lists, and its index sum is its index in `list1` plus its index in `list2`. Return all common strings that reach the minimum sum, in any order.",
  example: {
    input:
      'list1 = ["Shogun","Tapioca Express","Burger King","KFC"], list2 = ["Piatti","The Grill at Torrey Pines","Hungry Hunter Steakhouse","Shogun"]',
    output: '["Shogun"]',
    explanation:
      "Shogun is at index 0 in list1 and index 3 in list2, so its index sum is 0 + 3 = 3 - and it is the only common string.",
  },
  tags: ["Array", "Hash Table", "String"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force pairs",
      tagline: "Compare every string of list1 with every string of list2 and track the smallest index sum.",
      time: "O(m·n·l)",
      space: "O(1)",
      pseudocode: [
        "best = infinity, result = []",
        "for i, s in enumerate(list1):",
        "    for j, t in enumerate(list2):",
        "        if s == t:",
        "            total = i + j",
        "            if total < best: best, result = total, [s]",
        "            elif total == best: result.append(s)",
        "return result",
      ],
      code: `def find_restaurant(list1, list2):
    best = float("inf")
    result = []
    for i, s in enumerate(list1):
        for j, t in enumerate(list2):
            if s == t:
                total = i + j
                if total < best:
                    best = total
                    result = [s]
                elif total == best:
                    result.append(s)
    return result`,
      steps: [
        {
          title: "best = ∞, result = []",
          body:
            "Compare every string of `list1` with every string of `list2`. On a match, the candidate score is `i + j`; keep the smallest score and every string that ties it.\n\n`best` starts at infinity so the first match always wins.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "list1",
              values: ["Shogun", "Tapioca Express", "Burger King", "KFC"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "list2",
              values: ["Piatti", "The Grill at Torrey Pines", "Hungry Hunter Steakhouse", "Shogun"],
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "∞" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Shogun vs Piatti → False",
          body:
            "Compute the comparison first: `\"Shogun\" == \"Piatti\"` is False, so this pair is skipped and `j` moves on.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "list1",
              values: ["Shogun", "Tapioca Express", "Burger King", "KFC"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "list2",
              values: ["Piatti", "The Grill at Torrey Pines", "Hungry Hunter Steakhouse", "Shogun"],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", left: '"Shogun"', op: "==", right: '"Piatti"', result: "False" },
          ],
        },
        {
          title: "j = 1, 2: two more misses",
          body:
            'Neither "The Grill at Torrey Pines" nor "Hungry Hunter Steakhouse" equals "Shogun". Both comparisons are False, so nothing updates.',
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "list2",
              values: ["Piatti", "The Grill at Torrey Pines", "Hungry Hunter Steakhouse", "Shogun"],
              states: { 1: "compare", 2: "compare" },
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "calc",
              left: '"Shogun"',
              op: "==",
              right: '"The Grill at Torrey Pines"',
              result: "False",
            },
            {
              kind: "calc",
              left: '"Shogun"',
              op: "==",
              right: '"Hungry Hunter Steakhouse"',
              result: "False",
            },
          ],
        },
        {
          title: "Shogun == Shogun → total = 0 + 3",
          body:
            "Equal at last: `i = 0` and `j = 3`. Before touching `best`, compute the index sum: `0 + 3 = 3`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "list1",
              values: ["Shogun", "Tapioca Express", "Burger King", "KFC"],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "list2",
              values: ["Piatti", "The Grill at Torrey Pines", "Hungry Hunter Steakhouse", "Shogun"],
              states: { 3: "found" },
              pointers: [{ name: "j", index: 3 }],
            },
            { kind: "calc", left: '"Shogun"', op: "==", right: '"Shogun"', result: "True" },
            { kind: "calc", label: "total = i + j", left: "0", op: "+", right: "3", result: "3" },
          ],
        },
        {
          title: "3 < ∞ → best = 3",
          body:
            'Now the decision: `3 < ∞` is True, so this is the best score so far. Set `best = 3` and `result = ["Shogun"]`.',
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "∞",
              result: "True",
              verdict: "match",
              verdictText: "a new best sum",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "3", state: "found" },
                { name: "result", value: '["Shogun"]', state: "found" },
              ],
            },
          ],
        },
        {
          title: "The other three never match",
          body:
            'For `i = 1, 2, 3` the inner loop still compares against all four strings of list2, and every comparison is False: Tapioca Express, Burger King and KFC do not appear there.\n\nSo `best` stays 3 and `result` stays `["Shogun"]`.',
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "list1",
              values: ["Shogun", "Tapioca Express", "Burger King", "KFC"],
              states: { 0: "found", 1: "out", 2: "out", 3: "out" },
            },
            {
              kind: "array",
              label: "list2",
              values: ["Piatti", "The Grill at Torrey Pines", "Hungry Hunter Steakhouse", "Shogun"],
              states: { 0: "out", 1: "out", 2: "out", 3: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "3" },
                { name: "result", value: '["Shogun"]' },
              ],
            },
          ],
        },
        {
          title: 'Return ["Shogun"]',
          body:
            "Done - one common string with index sum 3. The brute force needed 4 × 4 = 16 pair comparisons; the next approaches reuse indexes instead of re-scanning.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: '["Shogun"]', sub: "index sum 0 + 3 = 3" },
          ],
        },
      ],
    },
    {
      id: "two-index-maps",
      name: "Two index maps",
      tagline: "Map each list once, intersect the keys, then keep the strings with the smallest index sum.",
      time: "O(m + n)",
      space: "O(m + n)",
      pseudocode: [
        "idx1 = index of each string in list1",
        "idx2 = index of each string in list2",
        "common = strings present in both maps",
        "best = min(idx1[s] + idx2[s] for s in common)",
        "return [s for s in common if idx1[s] + idx2[s] == best]",
      ],
      code: `def find_restaurant(list1, list2):
    idx1 = {s: i for i, s in enumerate(list1)}
    idx2 = {s: j for j, s in enumerate(list2)}
    common = idx1.keys() & idx2.keys()
    best = min(idx1[s] + idx2[s] for s in common)
    return [s for s in common if idx1[s] + idx2[s] == best]`,
      steps: [
        {
          title: "Index map of list1",
          body:
            "Record where each string sits: `idx1 = {s: i}`. Any later lookup of a list1 position becomes O(1).",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "list1",
              values: ["Shogun", "Tapioca Express", "Burger King", "KFC"],
            },
            {
              kind: "hash",
              label: "idx1",
              entries: [
                { key: "Shogun", value: "0" },
                { key: "Tapioca Express", value: "1" },
                { key: "Burger King", value: "2" },
                { key: "KFC", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Index map of list2",
          body:
            "Same for the second list: `idx2` stores each string with its position. Both maps now hold every string of their list exactly once.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "list2",
              values: ["Piatti", "The Grill at Torrey Pines", "Hungry Hunter Steakhouse", "Shogun"],
            },
            {
              kind: "hash",
              label: "idx2",
              entries: [
                { key: "Piatti", value: "0" },
                { key: "The Grill at Torrey Pines", value: "1" },
                { key: "Hungry Hunter Steakhouse", value: "2" },
                { key: "Shogun", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Intersect the keys → {Shogun}",
          body:
            "A string is common exactly when it is a key of both maps: `idx1.keys() & idx2.keys()`. Only Shogun appears in both lists - every other key is unique to one map.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "idx1",
              entries: [
                { key: "Shogun", value: "0", state: "found" },
                { key: "Tapioca Express", value: "1", state: "muted" },
                { key: "Burger King", value: "2", state: "muted" },
                { key: "KFC", value: "3", state: "muted" },
              ],
            },
            {
              kind: "hash",
              label: "idx2",
              entries: [
                { key: "Piatti", value: "0", state: "muted" },
                { key: "The Grill at Torrey Pines", value: "1", state: "muted" },
                { key: "Hungry Hunter Steakhouse", value: "2", state: "muted" },
                { key: "Shogun", value: "3", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "common", value: "{Shogun}", state: "found" }] },
          ],
        },
        {
          title: "Index sum for Shogun: 0 + 3",
          body:
            'For each common string add its two positions: `idx1["Shogun"] + idx2["Shogun"] = 0 + 3 = 3`.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "0", op: "+", right: "3", result: "3" },
          ],
        },
        {
          title: "best = min(3) = 3",
          body:
            "The smallest sum among the common strings is 3. With several common strings `min` would pick the smallest of their sums - ties are kept by the final filter.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [{ name: "best", value: "3", state: "found" }],
            },
          ],
        },
        {
          title: 'Keep sums equal to 3 → ["Shogun"]',
          body:
            'Filter: `3 == 3` is True, so Shogun survives. Return `["Shogun"]`.\n\nBuilding both maps is one pass per list - O(m + n) time.',
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "==",
              right: "3",
              result: "True",
              verdict: "match",
              verdictText: "equal to the minimum",
            },
            {
              kind: "answer",
              label: "return",
              value: '["Shogun"]',
              sub: "O(m + n) time · O(m + n) space",
            },
          ],
        },
      ],
    },
    {
      id: "index-map-early-exit",
      name: "Index map + early exit",
      tagline: "Map list1, then scan list2 once and stop as soon as j exceeds the best sum.",
      time: "O(m + n)",
      space: "O(m)",
      pseudocode: [
        "lookup = index of each string in list1",
        "result, min_sum = [], infinity",
        "for j, s in enumerate(list2):",
        "    if j > min_sum: break",
        "    if s in lookup:",
        "        total = j + lookup[s]",
        "        if total < min_sum: result, min_sum = [s], total",
        "        elif total == min_sum: result.append(s)",
        "return result",
      ],
      code: `def find_restaurant(list1, list2):
    lookup = {s: i for i, s in enumerate(list1)}
    result = []
    min_sum = float("inf")
    for j, s in enumerate(list2):
        if j > min_sum:
            break
        if s in lookup:
            total = j + lookup[s]
            if total < min_sum:
                result = [s]
                min_sum = total
            elif total == min_sum:
                result.append(s)
    return result`,
      steps: [
        {
          title: "Index list1 once",
          body:
            "Build `lookup = {s: i}` for list1, exactly like before. The difference is what we do with list2: scan it once, and stop early.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "Shogun", value: "0" },
                { key: "Tapioca Express", value: "1" },
                { key: "Burger King", value: "2" },
                { key: "KFC", value: "3" },
              ],
            },
          ],
        },
        {
          title: "j = 0: guard 0 > ∞ → False",
          body:
            'The guard `if j > min_sum: break` is the early exit. Since `j` only grows, once it exceeds the best sum no later string can improve it.\n\n`0 > ∞` is False, so continue - then look up "Piatti": it is not in list1.',
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "0", op: ">", right: "∞", result: "False" },
            {
              kind: "array",
              label: "list2",
              values: ["Piatti", "The Grill at Torrey Pines", "Hungry Hunter Steakhouse", "Shogun"],
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "Shogun", value: "0" },
                { key: "Tapioca Express", value: "1" },
                { key: "Burger King", value: "2" },
                { key: "KFC", value: "3" },
              ],
            },
            { kind: "vars", items: [{ name: 'lookup["Piatti"]', value: "miss", state: "muted" }] },
          ],
        },
        {
          title: "j = 1, 2: still no hits",
          body:
            'Both guards are False (`1 > ∞`, `2 > ∞`), and neither "The Grill at Torrey Pines" nor "Hungry Hunter Steakhouse" is in list1.\n\n`min_sum` is still ∞, so the break can never fire yet.',
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2", op: ">", right: "∞", result: "False" },
            {
              kind: "array",
              label: "list2",
              values: ["Piatti", "The Grill at Torrey Pines", "Hungry Hunter Steakhouse", "Shogun"],
              states: { 1: "compare", 2: "compare" },
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: 'lookup["The Grill at Torrey Pines"]', value: "miss", state: "muted" },
                { name: 'lookup["Hungry Hunter Steakhouse"]', value: "miss", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "j = 3: Shogun is in lookup",
          body:
            'The guard `3 > ∞` is False. Now the lookup succeeds: `lookup["Shogun"] = 0`.',
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "3", op: ">", right: "∞", result: "False" },
            {
              kind: "array",
              label: "list2",
              values: ["Piatti", "The Grill at Torrey Pines", "Hungry Hunter Steakhouse", "Shogun"],
              states: { 3: "found" },
              pointers: [{ name: "j", index: 3 }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "Shogun", value: "0", state: "found" },
                { key: "Tapioca Express", value: "1", state: "muted" },
                { key: "Burger King", value: "2", state: "muted" },
                { key: "KFC", value: "3", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "total = 3 + 0 = 3",
          body:
            "Compute the candidate sum before comparing it: `j + lookup[s] = 3 + 0 = 3`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "3", op: "+", right: "0", result: "3" },
          ],
        },
        {
          title: "3 < ∞ → min_sum = 3",
          body:
            '`3 < ∞` is True, so replace the best: `result = ["Shogun"]` and `min_sum = 3`. A later sum equal to 3 would be appended by the `elif` branch.',
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "3",
              op: "<",
              right: "∞",
              result: "True",
              verdict: "match",
              verdictText: "new minimum",
            },
            {
              kind: "vars",
              items: [
                { name: "min_sum", value: "3", state: "found" },
                { name: "result", value: '["Shogun"]', state: "found" },
              ],
            },
          ],
        },
        {
          title: "The guard would break at j = 4",
          body:
            "If list2 had a fifth string, `4 > 3` would now be True and the loop would stop instantly - no later index sum can be below 3. Here the list simply ends.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "4",
              op: ">",
              right: "3",
              result: "True",
              verdict: "too-big",
              verdictText: "break - nothing better is possible",
            },
          ],
        },
        {
          title: 'Return ["Shogun"]',
          body:
            "One map build plus one scan with early exit: O(m + n) time and O(m) space - the expected interview solution.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["Shogun"]',
              sub: "O(m + n) time · O(m) space",
            },
          ],
        },
      ],
    },
  ],
};
