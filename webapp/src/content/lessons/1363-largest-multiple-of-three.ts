import type { Lesson } from "../../lib/types";

export const largestMultipleOfThree: Lesson = {
  question: 1363,
  statement:
    "Given an array of `digits`, form the largest multiple of three by concatenating some of the digits in any order, and return it as a string. If no such number exists, return an empty string `\"\"` - and since the answer may be huge, it is always returned as a string, never an integer.",
  example: {
    input: "digits = [8,6,7,1,0]",
    output: "\"8760\"",
    explanation: "The digit sum is 22; dropping the 1 leaves 8 + 7 + 6 + 0 = 21, and 8760 is the largest arrangement of those digits.",
  },
  tags: ["Array", "Math", "Greedy", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Every subset",
      tagline: "Enumerate all 2ⁿ subsets, keep those whose digit sum is divisible by 3, and remember the biggest.",
      time: "O(2ⁿ · n)",
      space: "O(2ⁿ)",
      pseudocode: [
        "best = \"\"",
        "for size from 1 to n:",
        "    for sub in all combinations of that size:",
        "        if sum(sub) % 3 != 0: skip",
        "        candidate = digits of sub sorted descending",
        "        if candidate beats best: best = candidate",
        "return best without leading zeros",
      ],
      code: `from itertools import combinations

def largest_multiple_of_three(digits):
    best = ""
    for size in range(1, len(digits) + 1):
        for sub in combinations(digits, size):
            if sum(sub) % 3 != 0:
                continue
            candidate = "".join(map(str, sorted(sub, reverse=True)))
            if (len(candidate), candidate) > (len(best), best):
                best = candidate
    return best.lstrip("0") or ("0" if best else "")`,
      steps: [
        {
          title: "31 subsets to inspect",
          body:
            "With `n = 5` digits there are `2⁵ − 1 = 31` non-empty subsets. Each subset is a valid number only if its digit sum is divisible by 3 - then we sort it descending to get the biggest arrangement of that subset.\n\n`best` starts empty and only grows when a longer (or lexicographically larger) candidate appears.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "digits", values: [8, 6, 7, 1, 0] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "subsets", value: "2⁵ − 1 = 31" },
                { name: "best", value: "\"\"" },
              ],
            },
          ],
        },
        {
          title: "size = 1: best is \"6\"",
          body:
            "Single digits: 8, 6, 7, 1, 0. Only 6 and 0 are divisible by 3 → candidates `\"6\"` and `\"0\"`.\n\nSame length, so compare text: `\"6\" > \"0\"` → `best = \"6\"`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [8, 6, 7, 1, 0],
              states: { 0: "muted", 1: "found", 2: "muted", 3: "muted", 4: "found" },
              caption: "8, 7, 1 are not multiples of 3",
            },
            {
              kind: "hash",
              label: "valid candidates",
              entries: [
                { key: "\"6\"", value: "sum 6 ✓", state: "found" },
                { key: "\"0\"", value: "sum 0 ✓", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "size = 2: best is \"87\"",
          body:
            "Of the 10 pairs, three have a sum divisible by 3: `8+7 = 15 → \"87\"`, `8+1 = 9 → \"81\"`, `6+0 = 6 → \"60\"`.\n\nThe longest candidate is 2 digits, and `\"87\"` is the largest of them → `best = \"87\"`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [8, 6, 7, 1, 0],
              states: { 0: "active", 1: "visited", 2: "active", 3: "visited", 4: "visited" },
              connectors: [{ from: 0, to: 2, label: "8 + 7", tone: "amber" }],
            },
            {
              kind: "hash",
              label: "valid candidates",
              entries: [
                { key: "\"87\"", value: "sum 15 ✓", state: "found" },
                { key: "\"81\"", value: "sum 9 ✓", state: "muted" },
                { key: "\"60\"", value: "sum 6 ✓", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "size = 3: best is \"876\"",
          body:
            "The 10 triples with sum divisible by 3: `8+6+7 = 21 → \"876\"`, `8+7+0 = 15 → \"870\"`, `8+6+1 = 15 → \"861\"`, `8+1+0 = 9 → \"810\"`.\n\n`\"876\"` wins → 3 digits now beat the 2-digit best.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [8, 6, 7, 1, 0],
              states: { 0: "active", 1: "active", 2: "active", 3: "visited", 4: "visited" },
            },
            {
              kind: "hash",
              label: "valid candidates",
              entries: [
                { key: "\"876\"", value: "sum 21 ✓", state: "found" },
                { key: "\"870\"", value: "sum 15 ✓", state: "muted" },
                { key: "\"861\"", value: "sum 15 ✓", state: "muted" },
                { key: "\"810\"", value: "sum 9 ✓", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "size = 4: best is \"8760\"",
          body:
            "Two quadruples qualify: `8+6+7+0 = 21 → \"8760\"` and `8+6+1+0 = 15 → \"8610\"`.\n\n`\"8760\"` is larger → best is now 4 digits, and no 5-digit subset can exist, so it is already the final answer.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [8, 6, 7, 1, 0],
              states: { 0: "active", 1: "active", 2: "active", 3: "muted", 4: "active" },
            },
            {
              kind: "hash",
              label: "valid candidates",
              entries: [
                { key: "\"8760\"", value: "sum 21 ✓", state: "found" },
                { key: "\"8610\"", value: "sum 15 ✓", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "size = 5: rejected → \"8760\"",
          body:
            "All five digits sum to `8+6+7+1+0 = 22`, and `22 % 3 = 1` - not divisible, so the full set is invalid.\n\nEvery subset has been checked. Return the best valid one.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "all five digits", left: "22", op: "%", right: "3", result: "1", verdictText: "remainder 1 → not a multiple of 3" },
            { kind: "answer", label: "return", value: "\"8760\"", sub: "largest valid subset" },
          ],
        },
      ],
    },
    {
      id: "sort-greedy",
      name: "Sort + drop the right digits",
      tagline: "A number is divisible by 3 exactly when its digit sum is. Sort, then remove one or two digits to fix the remainder.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "sort digits descending",
        "r = sum(digits) % 3",
        "if r != 0:",
        "    one = digits with d % 3 == r",
        "    two = digits with d % 3 == 3 - r",
        "    drop = smallest of one, or two smallest of two",
        "    remove dropped digits",
        "return digits joined, without leading zeros",
      ],
      code: `def largest_multiple_of_three(digits):
    digits.sort(reverse=True)
    r = sum(digits) % 3
    if r:
        one = [d for d in digits if d % 3 == r]
        two = [d for d in digits if d % 3 == 3 - r]
        drop = one[-1:] if one else two[-2:]
        for d in drop:
            digits.remove(d)
    result = "".join(map(str, digits))
    return result.lstrip("0") or ("0" if result else "")`,
      steps: [
        {
          title: "Sort descending",
          body:
            "The biggest number uses the biggest digits first, so sort `[8,6,7,1,0]` into `[8,7,6,1,0]`.\n\nFrom here on we only ever remove digits - never reorder.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [{ kind: "array", label: "digits", values: [8, 7, 6, 1, 0], caption: "descending" }],
        },
        {
          title: "Sum = 22, remainder 1",
          body:
            "`8+7+6+1+0 = 22` and `22 % 3 = 1`. A number is divisible by 3 exactly when its digit sum is, so we must remove digits whose remainders add up to 1 (mod 3).\n\nEither one digit ≡ 1, or two digits ≡ 2 each.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [{ kind: "calc", label: "r = sum % 3", left: "22", op: "%", right: "3", result: "1" }],
        },
        {
          title: "Group digits by remainder",
          body:
            "`d % 3`: 8→2, 7→1, 6→0, 1→1, 0→0.\n\nSo `one = [7, 1]` (digits ≡ r) and `two = [8]` (digits ≡ 3−r).",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "by remainder",
              entries: [
                { key: "d % 3 == 1", value: "7, 1", state: "active" },
                { key: "d % 3 == 2", value: "8" },
                { key: "d % 3 == 0", value: "6, 0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Drop the smallest of one: 1",
          body:
            "`one` is not empty, so `drop = one[-1:] = [1]` - the smallest digit ≡ 1, because removing the smallest keeps the largest remaining number. (Dropping 7 instead would leave 8610 < 8760.)\n\nNo need to touch `two`: the one-digit repair already works.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [8, 7, 6, 1, 0],
              states: { 3: "compare" },
              pointers: [{ name: "drop", index: 3, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "one", value: "[7, 1]" }, { name: "drop", value: "[1]" }] },
          ],
        },
        {
          title: "Remove it: 22 − 1 = 21",
          body:
            "Removing the 1 leaves `[8,7,6,0]` with sum `21`, and `21 % 3 = 0` - fixed.\n\nRemoving a digit only ever shortens the number by one, so we removed as few as possible.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [8, 7, 6, 1, 0],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "out", 4: "visited" },
            },
            { kind: "calc", left: "22", op: "−", right: "1", result: "21", verdict: "match", verdictText: "21 % 3 = 0 → divisible" },
          ],
        },
        {
          title: "Join → \"8760\"",
          body:
            "Join the remaining digits in the (still descending) order: `\"8760\"`. If the string started with `0` - say `[0,0]` - the answer would be just `\"0\"`, and a fully empty string means no multiple existed.\n\nHere the first digit is 8, so nothing is stripped.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "result", values: [8, 7, 6, 0], caption: "joined → \"8760\"" },
            { kind: "answer", label: "return", value: "\"8760\"", sub: "O(n log n) - dominated by the sort" },
          ],
        },
      ],
    },
    {
      id: "counting",
      name: "Counting sort",
      tagline: "Digits are 0-9: count them in an array of ten, decide the removals from the counts, and emit 9 → 0.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "count = frequency of each digit",
        "r = sum(digits) % 3",
        "if r != 0:",
        "    try to drop one digit ≡ r (mod 3), smallest first",
        "    else drop two digits ≡ 3-r (mod 3), smallest first",
        "build the number from 9 down to 0",
        "return it, as a single \"0\" if it starts with 0",
      ],
      code: `def take(count, order, k):
    for d in order:
        while k and count[d]:
            count[d] -= 1
            k -= 1
    return k == 0

def largest_multiple_of_three(digits):
    count = [0] * 10
    for d in digits:
        count[d] += 1
    r = sum(digits) % 3
    if r:
        one, two = range(r, 10, 3), range(3 - r, 10, 3)
        if not take(count, one, 1):
            take(count, two, 2)
    result = "".join(str(d) * count[d] for d in range(9, -1, -1))
    return "0" if result[:1] == "0" else result`,
      steps: [
        {
          title: "Count the digits",
          body:
            "There are only ten possible digits, so one pass fills a size-10 table: `count[d]` = how many times `d` appears.\n\nFor `[8,6,7,1,0]`: 0, 1, 6, 7 and 8 each appear once.",
          pseudoLine: 1,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "count[d]",
              values: [1, 1, 0, 0, 0, 0, 1, 1, 1, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              caption: "index = the digit, value = how many copies",
            },
          ],
        },
        {
          title: "Remainder 22 % 3 = 1",
          body:
            "Same remainder as before: `r = 1`. We need to improve the sum by 1 modulo 3.",
          pseudoLine: 2,
          codeLine: 12,
          visual: [{ kind: "calc", label: "r = sum % 3", left: "22", op: "%", right: "3", result: "1" }],
        },
        {
          title: "Drop one digit ≡ 1: the 1",
          body:
            "`one = range(1, 10, 3) = 1, 4, 7` - smallest first. `count[1] = 1 ≥ 1`, so `take` removes a single 1 and reports success.\n\nSmallest first matters: removing 1 leaves 8760, removing 7 would leave 8610.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "count[d]",
              values: [1, 0, 0, 0, 0, 0, 1, 1, 1, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 1: "out" },
              pointers: [{ name: "drop", index: 1, tone: "mint" }],
              caption: "count[1]: 1 → 0",
            },
            { kind: "vars", items: [{ name: "take(...)", value: "True" }] },
          ],
        },
        {
          title: "The two-digit fallback is skipped",
          body:
            "`take` returned True, so line 15 never runs. For the record it would have tried `two = 2, 5, 8`: only the 8 exists (`count[8] = 1`), so it could not have removed two digits anyway.\n\nThis is why the single removal is the only repair here.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "if we had needed two",
              entries: [
                { key: "count[2]", value: "0", state: "muted" },
                { key: "count[5]", value: "0", state: "muted" },
                { key: "count[8]", value: "1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Emit 9 → 0",
          body:
            "Read the table from 9 down to 0, repeating each digit `count[d]` times: `8 7 6 0` → `\"8760\"`.\n\nDescending order is exactly what makes it the largest.",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "count[d] after removal",
              values: [1, 0, 0, 0, 0, 0, 1, 1, 1, 0],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "found", 6: "found", 7: "found", 8: "found" },
            },
          ],
        },
        {
          title: "Guard leading zeros → \"8760\"",
          body:
            "If the built string starts with `0` (for example digits `[0,0,0]` → `\"000\"`), the answer is the single digit `\"0\"`. Here it starts with 8, so return it unchanged.\n\nOne pass to count, one pass to build: O(n) time, O(1) extra space.",
          pseudoLine: 7,
          codeLine: 18,
          visual: [{ kind: "answer", label: "return", value: "\"8760\"", sub: "O(n) time · O(1) space" }],
        },
      ],
    },
  ],
};
