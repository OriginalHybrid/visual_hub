import type { Lesson } from "../../lib/types";

export const relativeRanks: Lesson = {
  question: 506,
  statement:
    "You are given an integer array `score` where all values are distinct. Athletes are ranked by score, highest first. Return an array of strings: 1st place gets `Gold Medal`, 2nd `Silver Medal`, 3rd `Bronze Medal`, and everyone else gets their place number as a string - each label sitting at the original index of its score.",
  example: {
    input: "score = [5,4,3,2,1]",
    output: '["Gold Medal","Silver Medal","Bronze Medal","4","5"]',
    explanation: "5 is the highest score → Gold; 4 → Silver; 3 → Bronze; 2 is 4th → the string `4`; 1 is 5th → `5`.",
  },
  tags: ["Array", "Sorting"],
  approaches: [
    {
      id: "count-higher",
      name: "Count higher scores",
      tagline: "For each score, count how many athletes did better - that count plus one is the place.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "result = []",
        "for s in score:",
        "    rank = 1",
        "    for other in score:",
        "        if other > s: rank += 1",
        "    if rank == 1: result.append(\"Gold Medal\")",
        "    elif rank == 2: result.append(\"Silver Medal\")",
        "    elif rank == 3: result.append(\"Bronze Medal\")",
        "    else: result.append(str(rank))",
        "return result",
      ],
      code: `def find_relative_ranks(score):
    result = []
    for s in score:
        rank = 1
        for other in score:
            if other > s:
                rank += 1
        if rank == 1:
            result.append("Gold Medal")
        elif rank == 2:
            result.append("Silver Medal")
        elif rank == 3:
            result.append("Bronze Medal")
        else:
            result.append(str(rank))
    return result`,
      steps: [
        {
          title: "Take each score in turn",
          body:
            "The literal reading of the problem: for every score, count how many athletes scored higher, add 1, and that is the place. `result` collects the labels in the original order.\n\nThe outer loop starts with `s = score[0] = 5`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "score",
              values: [5, 4, 3, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "result", entries: [], emptyHint: "no labels yet" },
            { kind: "vars", items: [{ name: "s", value: "5" }] },
          ],
        },
        {
          title: "5: nobody is higher → rank 1",
          body:
            "Compare 5 with every score: 4, 3, 2, 1 are all smaller, so the count of greater scores is 0. Then `rank = 1 + count = 1 + 0 = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "score",
              values: [5, 4, 3, 2, 1],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "s", index: 0 }],
              caption: "muted = smaller than s, so not counted",
            },
            { kind: "vars", items: [{ name: "count greater", value: "0" }] },
            { kind: "calc", label: "rank = count + 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "rank 1 → Gold Medal",
          body:
            "Rank 1 hits the first branch, so append `Gold Medal` to `result`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "score",
              values: [5, 4, 3, 2, 1],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "s", index: 0 }],
            },
            {
              kind: "calc",
              left: "1",
              op: "==",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "Gold Medal",
            },
            { kind: "hash", label: "result", entries: [{ key: "5", value: "Gold Medal", state: "new" }] },
          ],
        },
        {
          title: "4: one is higher → rank 2",
          body:
            "Now `s = 4`: only 5 is greater, so `rank = 1 + 1 = 2`. Rank 2 is the silver branch.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "score",
              values: [5, 4, 3, 2, 1],
              states: { 0: "compare", 1: "active", 2: "muted", 3: "muted", 4: "muted" },
              pointers: [{ name: "s", index: 1 }],
            },
            { kind: "vars", items: [{ name: "count greater", value: "1" }] },
            {
              kind: "calc",
              label: "rank = count + 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdictText: "rank 2 → Silver Medal",
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "5", value: "Gold Medal" },
                { key: "4", value: "Silver Medal", state: "new" },
              ],
            },
          ],
        },
        {
          title: "3: two are higher → rank 3",
          body:
            "For 3, both 5 and 4 are greater: `rank = 1 + 2 = 3` → the bronze branch.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "score",
              values: [5, 4, 3, 2, 1],
              states: { 0: "compare", 1: "compare", 2: "active", 3: "muted", 4: "muted" },
              pointers: [{ name: "s", index: 2 }],
            },
            { kind: "vars", items: [{ name: "count greater", value: "2" }] },
            {
              kind: "calc",
              label: "rank = count + 1",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdictText: "rank 3 → Bronze Medal",
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "5", value: "Gold Medal" },
                { key: "4", value: "Silver Medal" },
                { key: "3", value: "Bronze Medal", state: "new" },
              ],
            },
          ],
        },
        {
          title: "2 and 1: ranks 4 and 5 → plain strings",
          body:
            "For 2 there are three greater scores, so `rank = 4`; for 1 there are four, so `rank = 5`. Both fall into the `else`, which stores `str(rank)` - the place as text, not a medal.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "score",
              values: [5, 4, 3, 2, 1],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "active", 4: "muted" },
              pointers: [{ name: "s", index: 3 }],
            },
            {
              kind: "calc",
              label: "rank = count + 1",
              left: "3",
              op: "+",
              right: "1",
              result: "4",
              verdictText: "rank 4 → str(4) · then rank 5 → str(5)",
            },
            {
              kind: "hash",
              label: "result",
              entries: [
                { key: "5", value: "Gold Medal" },
                { key: "4", value: "Silver Medal" },
                { key: "3", value: "Bronze Medal" },
                { key: "2", value: "4", state: "new" },
                { key: "1", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Return the labels",
          body:
            "`result` now holds one label per athlete, in the same order as `score`. The double loop did n comparisons for each of n scores - fine for small inputs, wasteful for big ones.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["Gold Medal", "Silver Medal", "Bronze Medal", "4", "5"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '["Gold Medal","Silver Medal","Bronze Medal","4","5"]',
              sub: "O(n²) time",
            },
          ],
        },
      ],
    },
    {
      id: "sort-rank-map",
      name: "Sort + rank map",
      tagline: "Sort the scores once, assign each place its label, then look every original score back up.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "order = sorted(score, reverse=True)",
        "ranks = {}",
        "for place, s in enumerate(order, 1):",
        "    if place == 1: ranks[s] = \"Gold Medal\"",
        "    elif place == 2: ranks[s] = \"Silver Medal\"",
        "    elif place == 3: ranks[s] = \"Bronze Medal\"",
        "    else: ranks[s] = str(place)",
        "return [ranks[s] for s in score]",
      ],
      code: `def find_relative_ranks(score):
    order = sorted(score, reverse=True)
    ranks = {}
    for place, s in enumerate(order, 1):
        if place == 1:
            ranks[s] = "Gold Medal"
        elif place == 2:
            ranks[s] = "Silver Medal"
        elif place == 3:
            ranks[s] = "Bronze Medal"
        else:
            ranks[s] = str(place)
    return [ranks[s] for s in score]`,
      steps: [
        {
          title: "Sort the scores, highest first",
          body:
            "Sorting answers all the rank questions at once: the first element is 1st place, the second is 2nd, and so on. `enumerate(order, 1)` walks this sorted list with a 1-based `place`.\n\n`ranks` will map each score to its label.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [5, 4, 3, 2, 1],
              indexLabels: ["1", "2", "3", "4", "5"],
              pointers: [{ name: "place", index: 0 }],
              caption: "the small number under each cell is its 1-based place",
            },
            { kind: "hash", label: "ranks", entries: [], emptyHint: "no labels assigned yet" },
          ],
        },
        {
          title: "Place 1: 5 → Gold Medal",
          body:
            "`place == 1` is checked first. It is true for the first element, so `ranks[5] = \"Gold Medal\"`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [5, 4, 3, 2, 1],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 0: "found" },
              pointers: [{ name: "place", index: 0 }],
            },
            { kind: "calc", left: "1", op: "==", right: "1", result: "True", verdict: "match", verdictText: "Gold Medal" },
            { kind: "hash", label: "ranks", entries: [{ key: "5", value: "Gold Medal", state: "new" }] },
          ],
        },
        {
          title: "Place 2: 4 → Silver Medal",
          body:
            "For the second element `place == 1` fails, but `place == 2` succeeds → `ranks[4] = \"Silver Medal\"`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [5, 4, 3, 2, 1],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "place", index: 1 }],
            },
            { kind: "calc", left: "2", op: "==", right: "2", result: "True", verdict: "match", verdictText: "Silver Medal" },
            {
              kind: "hash",
              label: "ranks",
              entries: [
                { key: "5", value: "Gold Medal" },
                { key: "4", value: "Silver Medal", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Place 3: 3 → Bronze Medal",
          body:
            "Third element, `place == 3` → `ranks[3] = \"Bronze Medal\"`. The medals are one contiguous block at the front of the sorted order.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [5, 4, 3, 2, 1],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 0: "visited", 1: "visited", 2: "found" },
              pointers: [{ name: "place", index: 2 }],
            },
            { kind: "calc", left: "3", op: "==", right: "3", result: "True", verdict: "match", verdictText: "Bronze Medal" },
            {
              kind: "hash",
              label: "ranks",
              entries: [
                { key: "5", value: "Gold Medal" },
                { key: "4", value: "Silver Medal" },
                { key: "3", value: "Bronze Medal", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Place 4: 2 → the string \"4\"",
          body:
            "No medal branch matches any more. First compute the comparison: `4 > 3` is true, so the `else` takes over and stores `str(4)`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [5, 4, 3, 2, 1],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "place", index: 3 }],
            },
            { kind: "calc", left: "4", op: ">", right: "3", result: "True", verdictText: "no medal → str(4)" },
            {
              kind: "hash",
              label: "ranks",
              entries: [
                { key: "5", value: "Gold Medal" },
                { key: "4", value: "Silver Medal" },
                { key: "3", value: "Bronze Medal" },
                { key: "2", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Place 5: 1 → the string \"5\"",
          body:
            "Last element: `5 > 3`, so `ranks[1] = \"5\"`. Every score now has a label.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [5, 4, 3, 2, 1],
              indexLabels: ["1", "2", "3", "4", "5"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "place", index: 4 }],
            },
            {
              kind: "hash",
              label: "ranks",
              entries: [
                { key: "5", value: "Gold Medal" },
                { key: "4", value: "Silver Medal" },
                { key: "3", value: "Bronze Medal" },
                { key: "2", value: "4" },
                { key: "1", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Rebuild in the original order",
          body:
            "One lookup per original score: `ranks[5], ranks[4], ranks[3], ranks[2], ranks[1]`. Since this example is already sorted, the output looks identical to the input - with `score = [3, 10, 8]` the rebuild would visibly reorder.",
          pseudoLine: 8,
          codeLine: 13,
          note: {
            kind: "tip",
            title: "Why this is optimal enough",
            text: "Sorting dominates at O(n log n); the map lookups are O(1) each. You cannot rank n distinct values faster than sorting them in the general comparison model.",
          },
          visual: [
            {
              kind: "array",
              label: "answer",
              values: ["Gold Medal", "Silver Medal", "Bronze Medal", "4", "5"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "position i holds the label for score[i]",
            },
            {
              kind: "answer",
              label: "return",
              value: '["Gold Medal","Silver Medal","Bronze Medal","4","5"]',
              sub: "O(n log n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
