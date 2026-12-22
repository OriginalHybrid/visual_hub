import type { Lesson } from "../../lib/types";

export const maximumSwap: Lesson = {
  question: 670,
  statement:
    "You are given an integer `num`. You may swap two digits at most once. Return the maximum value you can obtain.",
  example: {
    input: "num = 2736",
    output: "7236",
    explanation: "Swap the digits 2 and 7: 2736 becomes 7236.",
  },
  tags: ["Math", "Greedy", "String"],
  approaches: [
    {
      id: "try-every-swap",
      name: "Try every swap",
      tagline: "Swap each pair, score the result, keep the best number seen.",
      time: "O(d³)",
      space: "O(d)",
      pseudocode: [
        "digits = list(str(num))",
        "best = num",
        "for i in range(len(digits)):",
        "    for j in range(i+1, len(digits)):",
        "        swap digits[i], digits[j]",
        "        best = max(best, int(''.join(digits)))",
        "        swap back",
        "return best",
      ],
      code: `def maximum_swap(num):
    digits = list(str(num))
    best = num
    for i in range(len(digits)):
        for j in range(i + 1, len(digits)):
            digits[i], digits[j] = digits[j], digits[i]
            best = max(best, int("".join(digits)))
            digits[i], digits[j] = digits[j], digits[i]
    return best`,
      steps: [
        {
          title: "Six swaps to try",
          body:
            "With 4 digits there are 4·3/2 = **6 index pairs**. The literal solution tries every one, rebuilds the number, and remembers the largest.\n\n`best` starts as the original `2736` - the answer for the case where no swap helps.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 7, 3, 6],
              caption: "pairs: (0,1) (0,2) (0,3) (1,2) (1,3) (2,3)",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "2736" },
                { name: "pairs left", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Swap 2↔7 → candidate 7236",
          body:
            "Swap positions 0 and 1: the digits become `7236`. Compare it with the current best: `7236 > 2736` is **True**, so `best` becomes 7236.\n\nThen the swap is undone before trying the next pair.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits after swap(0, 1)",
              values: [7, 2, 3, 6],
              states: { 0: "active", 1: "compare" },
            },
            {
              kind: "calc",
              left: "7236",
              op: ">",
              right: "2736",
              result: "True",
              verdict: "match",
              verdictText: "new best",
            },
            { kind: "vars", items: [{ name: "best", value: "7236", state: "found" }] },
          ],
        },
        {
          title: "Swap 2↔3 → candidate 3726",
          body:
            "Positions 0 and 2: `2736` becomes `3726`.\n\n`3726 > 7236` is **False** - the best stays 7236.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits after swap(0, 2)",
              values: [3, 7, 2, 6],
              states: { 0: "active", 2: "compare" },
            },
            {
              kind: "calc",
              left: "3726",
              op: ">",
              right: "7236",
              result: "False",
              verdictText: "not better",
            },
            { kind: "vars", items: [{ name: "best", value: "7236" }] },
          ],
        },
        {
          title: "Swap 2↔6 → candidate 6732",
          body:
            "Positions 0 and 3: `6732`.\n\n`6732 > 7236` is **False** - still 7236.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits after swap(0, 3)",
              values: [6, 7, 3, 2],
              states: { 0: "active", 3: "compare" },
            },
            {
              kind: "calc",
              left: "6732",
              op: ">",
              right: "7236",
              result: "False",
              verdictText: "not better",
            },
            { kind: "vars", items: [{ name: "best", value: "7236" }] },
          ],
        },
        {
          title: "Swap 7↔3 → candidate 2376",
          body:
            "Positions 1 and 2: `2736` becomes `2376` - the leading 2 is untouched, so the number shrinks at the second digit.\n\n`2376 > 7236` is **False**.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits after swap(1, 2)",
              values: [2, 3, 7, 6],
              states: { 1: "active", 2: "compare" },
            },
            {
              kind: "calc",
              left: "2376",
              op: ">",
              right: "7236",
              result: "False",
              verdictText: "not better",
            },
            { kind: "vars", items: [{ name: "best", value: "7236" }] },
          ],
        },
        {
          title: "Swap 7↔6 → candidate 2637",
          body:
            "Positions 1 and 3: `2637`.\n\n`2637 > 7236` is **False**.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits after swap(1, 3)",
              values: [2, 6, 3, 7],
              states: { 1: "active", 3: "compare" },
            },
            {
              kind: "calc",
              left: "2637",
              op: ">",
              right: "7236",
              result: "False",
              verdictText: "not better",
            },
            { kind: "vars", items: [{ name: "best", value: "7236" }] },
          ],
        },
        {
          title: "Swap 3↔6 → candidate 2763",
          body:
            "The last pair, positions 2 and 3: `2763`.\n\n`2763 > 7236` is **False**, so every pair is exhausted and 7236 is the maximum.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits after swap(2, 3)",
              values: [2, 7, 6, 3],
              states: { 2: "active", 3: "compare" },
            },
            {
              kind: "calc",
              left: "2763",
              op: ">",
              right: "7236",
              result: "False",
              verdictText: "not better",
            },
            { kind: "vars", items: [{ name: "best", value: "7236" }] },
          ],
        },
        {
          title: "Return 7236",
          body:
            "All six candidates were built and compared. `best = 7236` is returned.\n\nCorrect, but it does `O(d²)` swaps and each rebuild costs `O(d)` - for 8 digits that is already 28 candidates.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "best digits",
              values: [7, 2, 3, 6],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "7236",
              sub: "the best of all six swaps",
            },
          ],
        },
      ],
    },
    {
      id: "suffix-max",
      name: "Suffix max (one pass)",
      tagline: "Scan right to left, remember the biggest digit to the right, and keep the last improving pair.",
      time: "O(d)",
      space: "O(1)",
      pseudocode: [
        "digits = list(str(num))",
        "left = right = 0",
        "max_idx = len(digits) - 1",
        "for i from len-1 down to 0:",
        "    if digits[i] > digits[max_idx]: max_idx = i",
        "    elif digits[max_idx] > digits[i]: left, right = i, max_idx",
        "swap digits[left], digits[right]",
        "return int(''.join(digits))",
      ],
      code: `def maximum_swap(num):
    digits = list(str(num))
    left = right = 0
    max_idx = len(digits) - 1
    for i in range(len(digits) - 1, -1, -1):
        if digits[i] > digits[max_idx]:
            max_idx = i
        elif digits[max_idx] > digits[i]:
            left, right = i, max_idx
    digits[left], digits[right] = digits[right], digits[left]
    return int("".join(digits))`,
      steps: [
        {
          title: "Start from the rightmost digit",
          body:
            "A swap only helps if a **bigger** digit sits to the right of a smaller one. So scan from the right and keep `max_idx`, the position of the largest digit seen so far.\n\nIt starts at the last index, 3 (digit 6).",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 7, 3, 6],
              pointers: [{ name: "max_idx", index: 3, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "0" },
                { name: "max_idx", value: "3" },
              ],
            },
          ],
        },
        {
          title: "i = 3: compare 6 with 6",
          body:
            "`digits[3] = 6` and `digits[max_idx] = 6`. `6 > 6` is **False**, and the elif `6 > 6` is **False** too.\n\nNothing is recorded - a digit cannot be swapped with itself.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 7, 3, 6],
              states: { 3: "compare" },
              pointers: [
                { name: "i", index: 3 },
                { name: "max_idx", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "6",
              op: ">",
              right: "6",
              result: "False",
              verdictText: "equal - no change",
            },
          ],
        },
        {
          title: "i = 2: 6 > 3 → a swap is possible",
          body:
            "`digits[2] = 3` is smaller than `digits[max_idx] = 6`, so swapping them would help. Record the pair `(left, right) = (2, 3)`.\n\nThe candidate number is `2763`, better than `2736`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 7, 3, 6],
              states: { 2: "compare", 3: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "max_idx", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 3, label: "swap?", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "6",
              op: ">",
              right: "3",
              result: "True",
              verdictText: "record (2, 3)",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2", state: "new" },
                { name: "right", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1: 7 > 6 → new max",
          body:
            "`digits[1] = 7` is bigger than everything seen so far: `7 > 6` is **True**, so `max_idx` moves to 1.\n\nThe recorded pair stays `(2, 3)` for now.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 7, 3, 6],
              states: { 1: "compare" },
              pointers: [{ name: "max_idx", index: 1, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "7",
              op: ">",
              right: "6",
              result: "True",
              verdictText: "max_idx = 1",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "3" },
                { name: "max_idx", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 0: 7 > 2 → better swap",
          body:
            "`digits[0] = 2` is smaller than `digits[max_idx] = 7`, so `(left, right)` is overwritten with `(0, 1)`.\n\nBecause the scan goes right to left, the last pair written is the one with the **leftmost** first index - the most significant improvement.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 7, 3, 6],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "i", index: 0 },
                { name: "max_idx", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "swap!", tone: "mint" }],
            },
            {
              kind: "calc",
              left: "7",
              op: ">",
              right: "2",
              result: "True",
              verdictText: "record (0, 1)",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0", state: "new" },
                { name: "right", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Swap 2 and 7",
          body:
            "The loop is done with `left = 0`, `right = 1`. Swapping positions 0 and 1 turns `2736` into `7236`.\n\nOne swap, chosen by a single right-to-left pass.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "digits after the swap",
              values: [7, 2, 3, 6],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Return 7236",
          body:
            "Rebuild the number from the digits. Every digit is examined once, so the time is `O(d)` where `d` is the number of digits.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "7236",
              sub: "O(d) time · O(1) extra space",
            },
          ],
        },
      ],
    },
    {
      id: "last-index-map",
      name: "Last index map",
      tagline: "Store where each digit appears last, then take the first position that has a bigger digit later.",
      time: "O(d)",
      space: "O(1) (10 slots)",
      pseudocode: [
        "digits = list(str(num))",
        "last = {}                    # digit -> last index",
        "for i, d in enumerate(digits): last[int(d)] = i",
        "for i, d in enumerate(digits):",
        "    for big in range(9, int(d), -1):",
        "        if big in last and last[big] > i:",
        "            j = last[big]",
        "            swap digits[i], digits[j]",
        "            return int(''.join(digits))",
        "return num                   # already maximal",
      ],
      code: `def maximum_swap(num):
    digits = list(str(num))
    last = {}
    for i, d in enumerate(digits):
        last[int(d)] = i
    for i, d in enumerate(digits):
        for big in range(9, int(d), -1):
            if big in last and last[big] > i:
                j = last[big]
                digits[i], digits[j] = digits[j], digits[i]
                return int("".join(digits))
    return num`,
      steps: [
        {
          title: "Record the last index of each digit",
          body:
            "The leftmost digit matters most, so decide it first: at position `i`, the perfect partner is the **largest digit that still appears later**.\n\nOne pass builds `last`: digit → the index of its last occurrence. For 2736: 2→0, 7→1, 3→2, 6→3.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 7, 3, 6],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "2", value: "0" },
                { key: "7", value: "1" },
                { key: "3", value: "2" },
                { key: "6", value: "3" },
              ],
            },
          ],
        },
        {
          title: "i = 0: is there a 9 later?",
          body:
            "At position 0 the digit is 2. Try the biggest possible partner first: `big = 9`.\n\nLook it up in `last` - 9 is not a key, so nothing to swap with.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 7, 3, 6],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "2", value: "0" },
                { key: "7", value: "1" },
                { key: "3", value: "2" },
                { key: "6", value: "3" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "big", value: "9" },
                { name: "9 in last", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Try 8 → also missing",
          body:
            "`big = 8`: 8 is not in `last` either, so the inner loop continues downward.\n\nOnly digits that actually occur in the number can be partners.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 7, 3, 6],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "2", value: "0" },
                { key: "7", value: "1" },
                { key: "3", value: "2" },
                { key: "6", value: "3" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "big", value: "8" },
                { name: "8 in last", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Try 7 → found at index 1",
          body:
            "`big = 7` is in `last` with `last[7] = 1`. Check the position: `1 > 0` is **True**, so this 7 really is to the right of `i`.\n\nThis is the first improvement possible, and it is at the leftmost position - nothing can beat it.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 7, 3, 6],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 1, label: "swap", tone: "mint" }],
            },
            {
              kind: "hash",
              label: "last",
              entries: [
                { key: "2", value: "0" },
                { key: "7", value: "1", state: "found" },
                { key: "3", value: "2" },
                { key: "6", value: "3" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: ">",
              right: "0",
              result: "True",
              verdict: "match",
              verdictText: "7 appears after i = 0",
            },
          ],
        },
        {
          title: "Swap 2 and 7 → 7236",
          body:
            "`j = last[7] = 1`, then swap positions 0 and 1 and return immediately: `7236`.\n\nNo suffix scan is needed - the map already told us where the best partner is.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "digits after the swap",
              values: [7, 2, 3, 6],
              states: { 0: "found", 1: "found" },
            },
            { kind: "vars", items: [{ name: "j", value: "1" }] },
          ],
        },
        {
          title: "Return 7236",
          body:
            "The outer loop would try every position, but it returns at the first hit. If no hit exists (digits already descending), `num` is returned unchanged.\n\n`O(d)` time and only 10 map slots - `O(1)` extra space.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "7236",
              sub: "first improving swap · O(d) time",
            },
          ],
        },
      ],
    },
  ],
};
