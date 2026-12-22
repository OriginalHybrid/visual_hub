import type { Lesson } from "../../lib/types";

export const minTimeToRemoveIllegalGoods: Lesson = {
  question: 2167,
  statement:
    "A train is described by a binary string `s`: `'1'` is a car carrying illegal goods, `'0'` is a legal car. Removing an illegal car takes 1 second when it is the first or last car of the train, and 2 seconds otherwise (1 second to remove it, 1 second for the rest of the train to reconnect). Return the minimum number of seconds needed to remove every `'1'`.",
  example: {
    input: 's = "1100101"',
    output: "5",
    explanation: "Remove the last car (1s), the '1' at index 4 (2s), then the two leading cars (1s each): 1 + 2 + 1 + 1 = 5.",
  },
  tags: ["String", "Dynamic Programming"],
  approaches: [
    {
      id: "try-every-split",
      name: "Try every split",
      tagline: "Fix a boundary, price the left half from the front and the right half from the back, keep the cheapest.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "ones = prefix counts of '1'",
        "best = n",
        "for i in 0..n:                        # split point",
        "    left  = min(j + 2 * ones(s[j:i]))      for j in 0..i",
        "    right = min(n - j + 2 * ones(s[i:j]))  for j in i..n",
        "    best = min(best, left + right)",
        "return best",
      ],
      code: `def minimum_time(s):
    n = len(s)
    ones = [0] * (n + 1)
    for i, ch in enumerate(s):
        ones[i + 1] = ones[i] + (ch == '1')
    best = n
    for i in range(n + 1):
        left = min(j + 2 * (ones[i] - ones[j]) for j in range(i + 1))
        right = min(n - j + 2 * (ones[j] - ones[i]) for j in range(i, n + 1))
        best = min(best, left + right)
    return best`,
      steps: [
        {
          title: "Pick a split point i",
          body:
            "Fix a boundary: cars before `i` will only ever be removed from the front, cars from `i` on only from the back. With the split fixed, the two halves are independent.\n\nWe price split `i = 2` in detail: `s[:2] = '11'` from the front, `s[2:] = '00101'` from the back.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "0", "1", "0", "1"],
              chars: true,
              states: { 0: "active", 1: "active", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted" },
              pointers: [{ name: "i", index: 2 }],
              window: { from: 0, to: 1 },
              caption: "front-cleared part | back-cleared part",
            },
            { kind: "vars", items: [{ name: "split i", value: "2" }] },
          ],
        },
        {
          title: "Left cost: peel j cars, pay 2 for the rest",
          body:
            "For the left half you may remove the first `j` cars one by one from the front (1s each); every `'1'` still inside then costs 2s (1 to remove, 1 to close the gap).\n\nFor `'11'`: j=2 -> 2+0=2, j=1 -> 1+2=3, j=0 -> 0+4=4. Best: 2.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s[:2]",
              values: ["1", "1"],
              chars: true,
              states: { 0: "compare", 1: "compare" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "calc",
              label: "candidate j = 1",
              left: "1",
              op: "+",
              right: "2·1",
              result: "3",
              verdict: "too-big",
              verdictText: "peeling both cars costs 2",
            },
            { kind: "vars", items: [{ name: "left", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Right cost: peel from the back",
          body:
            "Symmetrically choose `j`: peel cars `j..n-1` from the back (`n - j` seconds), then every `'1'` left in `s[i:j]` costs 2s.\n\nFor `'00101'`: j=2 -> 5, j=3 -> 4, j=4 -> 3, j=6 -> 3, j=7 -> 4. Best: 3.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s[2:]",
              values: ["0", "0", "1", "0", "1"],
              chars: true,
              indexLabels: [2, 3, 4, 5, 6],
              states: { 0: "muted", 1: "muted", 2: "active", 3: "active", 4: "active" },
              caption: "peeling the last 3 cars from the back",
            },
            {
              kind: "calc",
              label: "candidate j = 4",
              left: "7 − 4",
              op: "+",
              right: "2·0",
              result: "3",
            },
            { kind: "vars", items: [{ name: "right", value: "3", state: "found" }] },
          ],
        },
        {
          title: "Split 2 total: 2 + 3 = 5",
          body: "Add the two halves: 5 seconds for split 2 - already the expected answer.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              left: "2",
              op: "+",
              right: "3",
              result: "5",
              verdict: "match",
              verdictText: "smallest total so far",
            },
            { kind: "vars", items: [{ name: "best", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Price every split",
          body:
            "Repeating the two walks for each boundary gives the totals below. The minimum is 5, reached by splits 2 through 6.\n\nEach split re-walks both sides, so the double loop is O(n²).",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "total per split",
              values: [7, 6, 5, 5, 5, 5, 5, 6],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 2: "found", 3: "found", 4: "found", 5: "found", 6: "found" },
              caption: "split i -> left cost + right cost",
            },
          ],
        },
        {
          title: "Return 5",
          body: "The best split wins: 5 seconds.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "minimum over all splits" }],
        },
      ],
    },
    {
      id: "suffix-dp",
      name: "Suffix DP + left sweep",
      tagline: "Precompute the cost of clearing every suffix from the back, then sweep the front and pair them up.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "right[n] = 0",
        "for i from n-1 down to 0:",
        "    right[i] = min(right[i+1] + 2*(s[i] == '1'), n - i)",
        "left = best = right[0]",
        "for i from 1 to n:",
        "    left = min(left + 2*(s[i-1] == '1'), i)",
        "    best = min(best, left + right[i])",
        "return best",
      ],
      code: `def minimum_time(s):
    n = len(s)
    right = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        right[i] = min(right[i + 1] + 2 * (s[i] == '1'), n - i)
    left = best = right[0]
    for i in range(1, n + 1):
        left = min(left + 2 * (s[i - 1] == '1'), i)
        best = min(best, left + right[i])
    return best`,
      steps: [
        {
          title: "right[i]: clear s[i:] from the back",
          body:
            "Define `right[i]` as the cheapest way to remove every `'1'` in `s[i:]` using only the back of the train. At the very end there is nothing to clear: `right[n] = 0`.\n\nFill the table from right to left.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "0", "1", "0", "1"],
              chars: true,
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "vars", items: [{ name: "right[7]", value: "0" }] },
          ],
        },
        {
          title: "i = 6: the last car is a '1'",
          body:
            "Two options: pay 2 for the middle car on top of `right[7] = 0`, or peel the whole suffix `s[6:]` from the back for `n - 6 = 1` second. The second wins.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "0", "1", "0", "1"],
              chars: true,
              states: { 6: "active" },
            },
            {
              kind: "calc",
              label: "right[6] = min(right[7] + 2, n − 6)",
              left: "0 + 2",
              op: "vs",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "peel the suffix",
            },
            { kind: "vars", items: [{ name: "right[6]", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 5: a '0' adds nothing",
          body: "`s[5] = '0'`, so the first option is just `right[6] = 1`; peeling `s[5:]` costs 2. Take 1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "0", "1", "0", "1"],
              chars: true,
              states: { 5: "active", 6: "visited" },
            },
            {
              kind: "calc",
              label: "right[5] = min(right[6] + 0, n − 5)",
              left: "1 + 0",
              op: "vs",
              right: "2",
              result: "1",
            },
            { kind: "vars", items: [{ name: "right[5]", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 4: a middle '1' costs 2",
          body:
            "`right[5] + 2 = 3`, and peeling `s[4:]` also costs `7 - 4 = 3`. Either way `right[4] = 3`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "0", "1", "0", "1"],
              chars: true,
              states: { 4: "active", 5: "visited", 6: "visited" },
            },
            {
              kind: "calc",
              label: "right[4] = min(right[5] + 2, n − 4)",
              left: "1 + 2",
              op: "vs",
              right: "3",
              result: "3",
              verdictText: "tie - both cost 3",
            },
            { kind: "vars", items: [{ name: "right[4]", value: "3", state: "new" }] },
          ],
        },
        {
          title: "i = 3 and i = 2: zeros keep it at 3",
          body:
            "Both characters are `'0'`, so the first option never grows: `right[3] = min(3 + 0, 4) = 3` and `right[2] = min(3 + 0, 5) = 3`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "0", "1", "0", "1"],
              chars: true,
              states: { 2: "active", 3: "active", 4: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "right[3]", value: "3", state: "new" },
                { name: "right[2]", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1: min(3 + 2, 6) = 5",
          body: "`s[1] = '1'`: paying 2 for it beats peeling the last 6 cars (6).",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "0", "1", "0", "1"],
              chars: true,
              states: { 1: "active", 2: "visited" },
            },
            {
              kind: "calc",
              label: "right[1] = min(right[2] + 2, n − 1)",
              left: "3 + 2",
              op: "vs",
              right: "6",
              result: "5",
            },
            { kind: "vars", items: [{ name: "right[1]", value: "5", state: "new" }] },
          ],
        },
        {
          title: "i = 0: min(5 + 2, 7) = 7",
          body:
            "The table is complete. Read it as: if the left half ends at `i`, clearing the right half costs `right[i]`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "right[0] = min(right[1] + 2, n − 0)",
              left: "5 + 2",
              op: "vs",
              right: "7",
              result: "7",
            },
            {
              kind: "array",
              label: "right[]",
              values: [7, 5, 3, 3, 3, 1, 1, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "Sweep left, combine with right[i]",
          body:
            "Now mirror the DP for the left half: `left` will be the cost of clearing `s[:i]` from the front. The code seeds `left = best = right[0] = 7` - the split at 0, where everything is cleared from the back.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "0", "1", "0", "1"],
              chars: true,
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "7" },
                { name: "best", value: "7" },
              ],
            },
          ],
        },
        {
          title: "i = 1: left = min(7 + 2, 1) = 1",
          body:
            "One car on the left: pay 2 for the `'1'`, or peel 1 car for 1 second. The split total is `left + right[1] = 1 + 5 = 6`, better than 7.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "0", "1", "0", "1"],
              chars: true,
              states: { 0: "active" },
            },
            {
              kind: "calc",
              label: "left = min(left + 2, i)",
              left: "0 + 2",
              op: "vs",
              right: "1",
              result: "1",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1", state: "active" },
                { name: "best", value: "6", state: "active" },
              ],
            },
          ],
        },
        {
          title: "i = 2: best drops to 5",
          body:
            "`left = min(1 + 2, 2) = 2`, then `best = min(6, 2 + right[2]) = min(6, 5) = 5`.\n\nThis is the same 5 the brute force found, but each value was computed once.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "0", "1", "0", "1"],
              chars: true,
              states: { 1: "active" },
            },
            {
              kind: "calc",
              label: "best = min(best, left + right[2])",
              left: "2 + 3",
              op: "vs",
              right: "6",
              result: "5",
              verdict: "match",
              verdictText: "new best",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2", state: "active" },
                { name: "best", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Later splits only tie",
          body:
            "At `i = 5`: `left = min(2 + 2, 5) = 4` and `4 + right[5] = 4 + 1 = 5`. Nothing beats 5 any more.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "0", "1", "0", "1"],
              chars: true,
              states: { 4: "active" },
            },
            {
              kind: "calc",
              label: "best = min(best, left + right[5])",
              left: "4 + 1",
              op: "vs",
              right: "5",
              result: "5",
              verdictText: "tie - no improvement",
            },
          ],
        },
        {
          title: "Return 5",
          body: "The best split total over the whole sweep is 5.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "rolling-dp",
      name: "Rolling DP",
      tagline: "The same recurrence, but the right[] table collapses into a single running best.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "left = 0, best = n",
        "for i in 1..n:",
        "    left = min(left + 2*(s[i-1] == '1'), i)",
        "    best = min(best, left + n - i)",
        "return best",
      ],
      code: `def minimum_time(s):
    n = len(s)
    left = 0
    best = n
    for i in range(1, n + 1):
        left = min(left + 2 * (s[i - 1] == '1'), i)
        best = min(best, left + n - i)
    return best`,
      steps: [
        {
          title: "One running number for the left",
          body:
            "`left` is the cheapest way to clear `s[:i]` from the front, and `best` tracks the best split total seen. No table is needed - each `i` only reads the previous `left`.\n\nBefore the loop: `left = 0` and `best = n = 7` (the split at 0, everything cleared from the back).",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "best", value: "7" },
              ],
            },
          ],
        },
        {
          title: "i = 1: left = min(0 + 2, 1) = 1",
          body:
            "`s[0] = '1'`: pay 2 for it, or peel 1 car for 1 second. Then `best = min(7, left + n - i) = min(7, 1 + 6) = 7` - no change yet.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "0", "1", "0", "1"],
              chars: true,
              states: { 0: "active" },
            },
            {
              kind: "calc",
              label: "left = min(left + 2, i)",
              left: "0 + 2",
              op: "vs",
              right: "1",
              result: "1",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1", state: "active" },
                { name: "best", value: "7", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 2: left = min(1 + 2, 2) = 2",
          body:
            "The second `'1'` costs 2, or peel both cars for 2 seconds - `left` becomes 2.\n\nPairing with the remaining 5 cars gives `2 + 5 = 7`, so `best` stays 7.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "0", "1", "0", "1"],
              chars: true,
              states: { 1: "active" },
            },
            {
              kind: "calc",
              label: "left = min(left + 2, i)",
              left: "1 + 2",
              op: "vs",
              right: "2",
              result: "2",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2", state: "active" },
                { name: "best", value: "7", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 3: a '0' costs nothing",
          body:
            "`left = min(2 + 0, 3) = 2`, and now `best = min(7, 2 + 4) = 6` - the first improvement.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "0", "1", "0", "1"],
              chars: true,
              states: { 2: "active" },
            },
            {
              kind: "calc",
              label: "left = min(left + 0, i)",
              left: "2 + 0",
              op: "vs",
              right: "3",
              result: "2",
            },
            { kind: "vars", items: [{ name: "best", value: "6", state: "active" }] },
          ],
        },
        {
          title: "i = 4: best drops to 5",
          body: "Another `'0'`: `left = min(2 + 0, 4) = 2`, then `best = min(6, 2 + 3) = 5`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "0", "1", "0", "1"],
              chars: true,
              states: { 3: "active" },
            },
            {
              kind: "calc",
              label: "best = min(best, left + n − i)",
              left: "2 + 3",
              op: "vs",
              right: "6",
              result: "5",
              verdict: "match",
              verdictText: "new best",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2", state: "active" },
                { name: "best", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 5: the second '1'",
          body:
            "`left = min(2 + 2, 5) = 4`, then `best = min(5, 4 + 2) = 5`. The extra illegal car is absorbed without raising the answer.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "0", "1", "0", "1"],
              chars: true,
              states: { 4: "active" },
            },
            {
              kind: "calc",
              label: "left = min(left + 2, i)",
              left: "2 + 2",
              op: "vs",
              right: "5",
              result: "4",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "4", state: "active" },
                { name: "best", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 6: a '0' again",
          body: "`left = min(4 + 0, 6) = 4`, `best = min(5, 4 + 1) = 5`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "0", "1", "0", "1"],
              chars: true,
              states: { 5: "active" },
            },
            {
              kind: "calc",
              label: "best = min(best, left + n − i)",
              left: "4 + 1",
              op: "vs",
              right: "5",
              result: "5",
            },
          ],
        },
        {
          title: "i = 7: the last '1'",
          body:
            "`left = min(4 + 2, 7) = 6`, `best = min(5, 6 + 0) = 5`. Every split has now been priced.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["1", "1", "0", "0", "1", "0", "1"],
              chars: true,
              states: { 6: "active" },
            },
            {
              kind: "calc",
              label: "left = min(left + 2, i)",
              left: "4 + 2",
              op: "vs",
              right: "7",
              result: "6",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "6", state: "active" },
                { name: "best", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 5",
          body:
            "`best` never went below 5: O(n) time with O(1) extra space - the optimal solution.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
