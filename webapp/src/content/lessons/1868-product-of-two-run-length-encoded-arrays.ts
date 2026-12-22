import type { Lesson } from "../../lib/types";

export const productOfTwoRunLengthEncodedArrays: Lesson = {
  question: 1868,
  statement:
    "Two run-length encoded arrays `encoded1` and `encoded2` describe equally long plain arrays; a run is a pair `[value, count]`. Return the run-length encoding of their element-wise product, merging neighbouring runs that end up with the same value.",
  example: {
    input: "encoded1 = [[1,3],[2,3]], encoded2 = [[6,3],[3,3]]",
    output: "[[6,6]]",
    explanation:
      "encoded1 expands to [1,1,1,2,2,2] and encoded2 to [6,6,6,3,3,3]. The product is [6,6,6,6,6,6] - six equal values - so the answer is one run [[6,6]].",
  },
  tags: ["Array", "Two Pointers"],
  approaches: [
    {
      id: "decode-multiply",
      name: "Decode, multiply, re-encode",
      tagline: "Expand both encodings into plain lists, multiply element by element, then squeeze the product back into runs.",
      time: "O(N)",
      space: "O(N)",
      pseudocode: [
        "a = decode(encoded1)",
        "b = decode(encoded2)",
        "product = [x * y for x, y in zip(a, b)]",
        "result = []",
        "for x in product:",
        "    if result and result[-1][0] == x:",
        "        result[-1][1] += 1",
        "    else:",
        "        result.append([x, 1])",
        "return result",
      ],
      code: `def find_rle_product(encoded1, encoded2):
    a, b = [], []
    for value, count in encoded1:
        a.extend([value] * count)
    for value, count in encoded2:
        b.extend([value] * count)
    product = [x * y for x, y in zip(a, b)]
    result = []
    for x in product:
        if result and result[-1][0] == x:
            result[-1][1] += 1
        else:
            result.append([x, 1])
    return result`,
      steps: [
        {
          title: "Decode encoded1",
          body:
            "A run `[value, count]` means *value repeated count times*. The first encoding is `[[1,3],[2,3]]`: three 1s, then three 2s.\n\n`a.extend([value] * count)` appends them all, so `a = [1,1,1,2,2,2]` - six plain integers we can multiply.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "encoded1",
              values: ["1×3", "2×3"],
              states: { 0: "active", 1: "active" },
              caption: "value × count",
            },
            { kind: "array", label: "a", values: [1, 1, 1, 2, 2, 2], states: { 0: "active" } },
          ],
        },
        {
          title: "Decode encoded2",
          body:
            "The same expansion for `[[6,3],[3,3]]`: three 6s, then three 3s, giving `b = [6,6,6,3,3,3]`.\n\nBoth lists now have the same length - the product is defined index by index.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "encoded2",
              values: ["6×3", "3×3"],
              states: { 0: "active", 1: "active" },
              caption: "value × count",
            },
            { kind: "array", label: "b", values: [6, 6, 6, 3, 3, 3] },
          ],
        },
        {
          title: "Multiply the first pair: 1 × 6",
          body:
            "`zip(a, b)` walks both lists in lockstep, so index 0 pairs 1 with 6. Multiply exactly those two: `1 × 6 = 6`.\n\nThe same multiplication runs for all six positions - nothing is decided yet.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "array", label: "a", values: [1, 1, 1, 2, 2, 2], states: { 0: "active" } },
            { kind: "array", label: "b", values: [6, 6, 6, 3, 3, 3], states: { 0: "compare" } },
            { kind: "calc", left: "1", op: "×", right: "6", result: "6" },
          ],
        },
        {
          title: "The product is six 6s",
          body:
            "Every pair multiplies to 6: `1×6` three times, then `2×3` three times. So `product = [6,6,6,6,6,6]` - already one solid block of equal values.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "product",
              values: [6, 6, 6, 6, 6, 6],
              caption: "one position per decoded element",
            },
          ],
        },
        {
          title: "Re-encode: first element starts a run",
          body:
            "Squeeze back: walk the product and keep the last run in `result`. The first 6 has nothing to merge with, so the else branch stores `[x, 1]` → `result = [[6, 1]]`.\n\nA run is `[value, count]` again - exactly the input format.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "array", label: "product", values: [6, 6, 6, 6, 6, 6], states: { 0: "active" } },
            { kind: "array", label: "result", values: ["6×1"], states: { 0: "active" } },
          ],
        },
        {
          title: "Equal value → merge",
          body:
            "The next element is 6 again, and `result[-1][0] == 6`, so instead of a new run the count grows: `[[6, 2]]`.\n\nThis `if` is what keeps the encoding valid - two neighbouring runs with the same value must never survive.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "product", values: [6, 6, 6, 6, 6, 6], states: { 0: "visited", 1: "active" } },
            { kind: "array", label: "result", values: ["6×2"], states: { 0: "found" } },
          ],
        },
        {
          title: "Four more 6s → [[6,6]]",
          body:
            "The remaining four elements are all 6 as well, each incrementing the same run's count. Final `result = [[6,6]]`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "product",
              values: [6, 6, 6, 6, 6, 6],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
            { kind: "array", label: "result", values: ["6×6"], states: { 0: "found" } },
          ],
        },
        {
          title: "Return [[6,6]]",
          body:
            "Six 6s, encoded as one run - the answer keeps the same `[value, count]` format as the input.",
          pseudoLine: 10,
          codeLine: 14,
          note: {
            kind: "warn",
            title: "The decode can explode",
            text: "A single run like [7, 100000] becomes a list of 100 000 integers. It fits the input limits here, but the memory is paid for the expanded length N - the two-pointer approach avoids the expansion entirely.",
          },
          visual: [
            { kind: "array", label: "result", values: ["6×6"], states: { 0: "found" } },
            { kind: "answer", label: "return", value: "[[6, 6]]", sub: "O(N) time · O(N) space" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers over runs",
      tagline: "Walk both encodings at once, spending the smaller remaining count each round - nothing is ever decoded.",
      time: "O(m + n)",
      space: "O(1)",
      pseudocode: [
        "result = []",
        "i = j = 0, left1 = left2 = 0",
        "while both encodings still have elements:",
        "    if left1 == 0: left1, i = encoded1[i][1], i + 1",
        "    if left2 == 0: left2, j = encoded2[j][1], j + 1",
        "    take = min(left1, left2)",
        "    left1 -= take, left2 -= take",
        "    product = encoded1[i-1][0] * encoded2[j-1][0]",
        "    if result and result[-1][0] == product:",
        "        result[-1][1] += take",
        "    else:",
        "        result.append([product, take])",
        "return result",
      ],
      code: `def find_rle_product(encoded1, encoded2):
    result = []
    i = j = 0
    left1 = left2 = 0
    while (left1 or i < len(encoded1)) and (left2 or j < len(encoded2)):
        if left1 == 0:
            left1, i = encoded1[i][1], i + 1
        if left2 == 0:
            left2, j = encoded2[j][1], j + 1
        take = min(left1, left2)
        left1 -= take
        left2 -= take
        product = encoded1[i - 1][0] * encoded2[j - 1][0]
        if result and result[-1][0] == product:
            result[-1][1] += take
        else:
            result.append([product, take])
    return result`,
      steps: [
        {
          title: "Two cursors, no decoding",
          body:
            "`i` and `j` walk the runs of `encoded1` and `encoded2`; `left1` and `left2` remember how many elements of the loaded run are still unused.\n\n`result` collects the runs of the answer. Nothing has been expanded into a plain array.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "array", label: "encoded1", values: ["1×3", "2×3"], caption: "value × count" },
            { kind: "array", label: "encoded2", values: ["6×3", "3×3"], caption: "value × count" },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "j", value: "0" },
                { name: "left1", value: "0" },
                { name: "left2", value: "0" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Load encoded1[0] = [1, 3]",
          body:
            "`left1` is 0, so the first run is loaded: `left1 = 3`, and `i` moves past it to 1.\n\nThe count is kept in `left1` and spent down over the next rounds.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "encoded1", values: ["1×3", "2×3"], states: { 0: "active" } },
            { kind: "array", label: "encoded2", values: ["6×3", "3×3"] },
            {
              kind: "vars",
              items: [
                { name: "left1", value: "3", state: "new" },
                { name: "i", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Load encoded2[0] = [6, 3]",
          body:
            "Same for the second encoding: `left2 = 3` and `j = 1`.\n\nBoth buckets now hold 3 elements - one run of each array is in play.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "encoded1", values: ["1×3", "2×3"], states: { 0: "active" } },
            { kind: "array", label: "encoded2", values: ["6×3", "3×3"], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "left1", value: "3" },
                { name: "left2", value: "3", state: "new" },
                { name: "j", value: "1" },
              ],
            },
          ],
        },
        {
          title: "take = min(3, 3) = 3",
          body:
            "One round can only cover as many elements as *both* runs still have: `min(left1, left2) = 3`.\n\nIf the counts differed - say 2 and 5 - take would be 2: the shorter run would be used up and the longer one would keep 3 for the next round. That is exactly why the two counts are tracked separately.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "array", label: "encoded1", values: ["1×3", "2×3"], states: { 0: "active" } },
            { kind: "array", label: "encoded2", values: ["6×3", "3×3"], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "take = min(3, 3)", value: "3", state: "active" },
                { name: "left1", value: "3" },
                { name: "left2", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Spend 3 from both buckets",
          body:
            "`left1 -= 3` and `left2 -= 3` leave both at 0 - the two loaded runs are fully consumed.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            { kind: "array", label: "encoded1", values: ["1×3", "2×3"], states: { 0: "visited" } },
            { kind: "array", label: "encoded2", values: ["6×3", "3×3"], states: { 0: "visited" } },
            {
              kind: "vars",
              items: [
                { name: "left1", value: "0", state: "muted" },
                { name: "left2", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "product = 1 × 6 = 6",
          body:
            "The runs just spent are the ones *before* the cursors, hence `encoded1[i-1]` and `encoded2[j-1]`. Multiply their values: `1 × 6 = 6`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "array", label: "encoded1", values: ["1×3", "2×3"], states: { 0: "visited" } },
            { kind: "array", label: "encoded2", values: ["6×3", "3×3"], states: { 0: "visited" } },
            { kind: "calc", left: "1", op: "×", right: "6", result: "6" },
          ],
        },
        {
          title: "result is empty → append [6, 3]",
          body:
            "There is no last run to merge with, so the else branch appends `[product, take] = [6, 3]`.\n\nThat one run already stands for three multiplied elements.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            { kind: "array", label: "result", values: ["6×3"], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "take", value: "3" }, { name: "product", value: "6" }] },
          ],
        },
        {
          title: "Round 2: load the next runs",
          body:
            "Both buckets are empty again, so `encoded1[1] = [2,3]` gives `left1 = 3` (i → 2) and `encoded2[1] = [3,3]` gives `left2 = 3` (j → 2).\n\nTwo lines, one per encoding - both runs are now the active ones.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "encoded1", values: ["1×3", "2×3"], states: { 0: "visited", 1: "active" } },
            { kind: "array", label: "encoded2", values: ["6×3", "3×3"], states: { 0: "visited", 1: "active" } },
            {
              kind: "vars",
              items: [
                { name: "left1", value: "3", state: "new" },
                { name: "left2", value: "3", state: "new" },
                { name: "i", value: "2" },
                { name: "j", value: "2" },
              ],
            },
          ],
        },
        {
          title: "min(3, 3) = 3 again → spend it",
          body:
            "The smaller remaining count is 3, so both buckets drop to 0. Same two lines as before: `take = min(left1, left2)`, then the two subtractions.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "array", label: "encoded1", values: ["1×3", "2×3"], states: { 0: "visited", 1: "visited" } },
            { kind: "array", label: "encoded2", values: ["6×3", "3×3"], states: { 0: "visited", 1: "visited" } },
            {
              kind: "vars",
              items: [
                { name: "take", value: "3" },
                { name: "left1", value: "0", state: "muted" },
                { name: "left2", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "product = 2 × 3 = 6",
          body:
            "`encoded1[i-1][0] × encoded2[j-1][0] = 2 × 3 = 6`.\n\nThe value is 6 - the same as the run already sitting in `result`. That matters in the next step.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "2", op: "×", right: "3", result: "6" },
            { kind: "array", label: "result", values: ["6×3"], states: { 0: "compare" } },
          ],
        },
        {
          title: "6 == last value 6 → merge",
          body:
            "The check `result[-1][0] == product` is true: the last run is `[6, 3]` and the new product is 6. Instead of appending, its count grows by take → `[[6, 6]]`.\n\nWithout this check the output would be `[[6,3],[6,3]]` - the same decoded array, but not a valid run-length encoding, because neighbours would repeat.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "6", op: "==", right: "6", result: "True", verdict: "match", verdictText: "merge into the last run" },
            { kind: "array", label: "result", values: ["6×6"], states: { 0: "found" } },
          ],
        },
        {
          title: "Both cursors past the end → return",
          body:
            "`left1` and `left2` are 0 and `i = 2 = len(encoded1)`, `j = 2 = len(encoded2)`, so the while condition fails and `[[6,6]]` is returned.\n\nEach run was visited once: O(m + n) time, and only a few counters on top of the output.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            { kind: "array", label: "result", values: ["6×6"], states: { 0: "found" } },
            { kind: "answer", label: "return", value: "[[6, 6]]", sub: "O(m + n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
