import type { Lesson } from "../../lib/types";

export const maxDifferenceYouCanGetFromChangingAnInteger: Lesson = {
  question: 1432,
  statement:
    "You are given an integer `num`. Twice you pick a digit `x` that occurs in `num` and a digit `y`, then replace every occurrence of `x` with `y` - once to make the number as large as possible and once to make it as small as possible, both starting from `num`. A result may not have leading zeros and may not be 0. Return the largest possible difference between the two results.",
  example: {
    input: "num = 123456",
    output: "820000",
    explanation:
      "Largest: 1 → 9 gives 923456. Smallest: 2 → 0 gives 103456 (1 → 0 would leave a leading zero). 923456 − 103456 = 820000.",
  },
  tags: ["Math", "String", "Greedy"],
  approaches: [
    {
      id: "all-pairs",
      name: "Brute force: every digit pair",
      tagline: "Try all 10 × 10 replacements, throw away invalid ones, keep the best and the worst.",
      time: "O(100 · d)",
      space: "O(d)",
      pseudocode: [
        "digits = str(num)",
        "hi = lo = num",
        "for x in each distinct digit:",
        "    for y in 0..9:",
        "        changed = digits.replace(x, y)",
        "        if changed starts with '0': skip",
        "        hi = max(hi, changed)",
        "        lo = min(lo, changed)",
        "return hi - lo",
      ],
      code: `def max_diff(num):
    digits = str(num)
    hi, lo = num, num
    for x in sorted(set(digits)):
        for y in "0123456789":
            changed = digits.replace(x, y)
            if changed[0] == "0":
                continue
            hi = max(hi, int(changed))
            lo = min(lo, int(changed))
    return hi - lo`,
      steps: [
        {
          title: "Six digits, 60 swaps to try",
          body:
            "`digits = 123456`, and `hi` and `lo` both start at the number itself - a swap `x → x` always reproduces it, so a valid baseline exists.\n\n6 distinct digits × 10 targets = at most 60 candidates. The brute force simply tries them all.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "digits", values: ["1", "2", "3", "4", "5", "6"], chars: true },
            {
              kind: "vars",
              items: [
                { name: "hi", value: "123456" },
                { name: "lo", value: "123456" },
              ],
            },
          ],
        },
        {
          title: "Swap 1 → 0: leading zero, rejected",
          body:
            "First candidate: every 1 becomes 0, giving `023456`. A number cannot start with 0, so the check skips it - neither `hi` nor `lo` moves.\n\nA swap with `y = x` would only rebuild the number, so it never wins either.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "changed",
              values: ["0", "2", "3", "4", "5", "6"],
              chars: true,
              states: { 0: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "x → y", value: "1 → 0" },
                { name: "changed", value: "023456", state: "muted" },
                { name: "accepted", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Swap 1 → 9: hi = 923456",
          body:
            "Next target for 1: nine. `923456` is valid and bigger than `hi`, so `hi` jumps up to it.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "changed",
              values: ["9", "2", "3", "4", "5", "6"],
              chars: true,
              states: { 0: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "changed", value: "923456", state: "found" },
                { name: "hi", value: "923456", state: "found" },
                { name: "lo", value: "123456" },
              ],
            },
          ],
        },
        {
          title: "Swap 2 → 9: 193456, not better",
          body:
            "Now `x = 2`. Replacing 2 with 9 gives `193456`. Compare with `hi = 923456`: smaller, so `hi` stays.\n\nOnly the most significant digit really matters for growing a number - exactly what the greedy approach will exploit.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "changed",
              values: ["1", "9", "3", "4", "5", "6"],
              chars: true,
              states: { 1: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "changed", value: "193456" },
                { name: "hi", value: "923456", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Swap 2 → 0: lo = 103456",
          body:
            "Target 0 this time: every 2 becomes 0, giving `103456`. It is valid (the leading 1 survives) and smaller than `lo`, so `lo` drops to it.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "changed",
              values: ["1", "0", "3", "4", "5", "6"],
              chars: true,
              states: { 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "changed", value: "103456", state: "found" },
                { name: "lo", value: "103456", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Swap 3 → 0: 120456, not better",
          body:
            "`x = 3`, `y = 0` gives `120456`. Smaller than the original, but bigger than `lo = 103456`, so nothing changes.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "changed",
              values: ["1", "2", "0", "4", "5", "6"],
              chars: true,
              states: { 2: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "changed", value: "120456" },
                { name: "lo", value: "103456", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 820000",
          body:
            "After all 60 candidates, `hi = 923456` and `lo = 103456`.\n\nDifference: `923456 - 103456 = 820000`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "923456", op: "−", right: "103456", result: "820000" },
            { kind: "answer", label: "return", value: "820000", sub: "923456 − 103456" },
          ],
        },
      ],
    },
    {
      id: "extreme-swaps",
      name: "Only 0, 1 and 9 can matter",
      tagline: "Drop every target that can never win - the same loop with three candidates instead of ten.",
      time: "O(30 · d)",
      space: "O(d)",
      pseudocode: [
        "digits = str(num)",
        "hi = lo = num",
        "for x in each distinct digit:",
        "    for y in 0, 1, 9:",
        "        changed = digits.replace(x, y)",
        "        if changed starts with '0': skip",
        "        hi = max(hi, changed)",
        "        lo = min(lo, changed)",
        "return hi - lo",
      ],
      code: `def max_diff(num):
    digits = str(num)
    hi, lo = num, num
    for x in sorted(set(digits)):
        for y in "019":
            changed = digits.replace(x, y)
            if changed[0] == "0":
                continue
            hi = max(hi, int(changed))
            lo = min(lo, int(changed))
    return hi - lo`,
      steps: [
        {
          title: "Only 0, 1 and 9 can win",
          body:
            "To maximize, any target below 9 is dominated: if swapping `x → y` helps, `x → 9` helps at least as much. To minimize, 0 is the smallest digit, and 1 is the smallest one allowed at the front.\n\nSo the 10 targets collapse to 3 - for 123456 that is 18 candidates instead of 60, with the identical answer.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why the middle digits never win",
            text: "A replacement only ever needs to push a digit to an extreme. 2..8 sit between 1 and 9, so whatever they achieve, 1 or 9 achieves at least as well.",
          },
          visual: [
            { kind: "array", label: "digits", values: ["1", "2", "3", "4", "5", "6"], chars: true },
            {
              kind: "vars",
              items: [
                { name: "targets", value: "0, 1, 9" },
                { name: "candidates", value: "6 × 3 = 18" },
              ],
            },
          ],
        },
        {
          title: "1 → 0: leading zero, rejected",
          body: "`023456` starts with 0, so it is skipped exactly as before.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "changed",
              values: ["0", "2", "3", "4", "5", "6"],
              chars: true,
              states: { 0: "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "x → y", value: "1 → 0" },
                { name: "changed", value: "023456", state: "muted" },
                { name: "accepted", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "1 → 9: hi = 923456",
          body: "The maximum target delivers the best possible growth: `hi = 923456`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "changed",
              values: ["9", "2", "3", "4", "5", "6"],
              chars: true,
              states: { 0: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "hi", value: "923456", state: "found" },
                { name: "lo", value: "123456" },
              ],
            },
          ],
        },
        {
          title: "2 → 0: lo = 103456",
          body: "The smallest target on the next digit: `lo = 103456`.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "changed",
              values: ["1", "0", "3", "4", "5", "6"],
              chars: true,
              states: { 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "lo", value: "103456", state: "found" },
                { name: "hi", value: "923456" },
              ],
            },
          ],
        },
        {
          title: "2 → 1: 113456, dominated",
          body:
            "Both checks fail: `113456` is neither below `lo = 103456` nor above `hi = 923456`.\n\nThis is the point of the pruning - the middle target wastes a row without ever winning.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "changed",
              values: ["1", "1", "3", "4", "5", "6"],
              chars: true,
              states: { 1: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "changed", value: "113456" },
                { name: "lo", value: "103456", state: "muted" },
                { name: "hi", value: "923456", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "2 → 9: 193456, not bigger",
          body: "`193456 < hi = 923456` - replacing a later digit can never beat replacing the first one.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "changed",
              values: ["1", "9", "3", "4", "5", "6"],
              chars: true,
              states: { 1: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "changed", value: "193456" },
                { name: "hi", value: "923456", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return 820000",
          body: "Same extremes as the full brute force, in a third of the work: `923456 - 103456 = 820000`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "923456", op: "−", right: "103456", result: "820000" },
            { kind: "answer", label: "return", value: "820000", sub: "18 candidates instead of 60" },
          ],
        },
      ],
    },
    {
      id: "greedy",
      name: "Greedy: pick the winning digit",
      tagline: "Read off the best digit to raise and the best one to lower - no loop over targets at all.",
      time: "O(d)",
      space: "O(d)",
      pseudocode: [
        "digits = str(num)",
        "big = first digit < 9",
        "small = first digit > 1",
        "hi = int(digits.replace(big, '9'))",
        "if digits[0] != '1':",
        "    lo = int(digits.replace(digits[0], '1'))",
        "else:",
        "    lo = int(digits.replace(small, '0'))",
        "return hi - lo",
      ],
      code: `def max_diff(num):
    digits = str(num)
    big = next((d for d in digits if d < '9'), '0')
    small = next((d for d in digits if d > '1'), '0')
    hi = int(digits.replace(big, '9'))
    if digits[0] != '1':
        lo = int(digits.replace(digits[0], '1'))
    else:
        lo = int(digits.replace(small, '0'))
    return hi - lo`,
      steps: [
        {
          title: "Read the digits",
          body:
            "Everything happens on the decimal string `123456`.\n\nThe two results are independent - one best growth, one best shrink - so we can build each directly.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "digits", values: ["1", "2", "3", "4", "5", "6"], chars: true },
            { kind: "vars", items: [{ name: "num", value: "123456" }] },
          ],
        },
        {
          title: "big = 1: first digit below 9",
          body:
            "Scan from the left for a digit that is not 9: the very first one, 1, qualifies - so `big = 1`.\n\nThe leftmost non-9 is the one worth raising: changing a more significant digit always beats changing a later one.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: ["1", "2", "3", "4", "5", "6"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "big", index: 0 }],
            },
            { kind: "vars", items: [{ name: "big", value: "1", state: "found" }] },
          ],
        },
        {
          title: "small = 2: first digit above 1",
          body:
            "Scan for a digit above 1 (0 and 1 are already as small as they can safely go): 1 is skipped, then 2 qualifies - `small = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: ["1", "2", "3", "4", "5", "6"],
              chars: true,
              states: { 0: "muted", 1: "active" },
              pointers: [{ name: "small", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "small", value: "2", state: "found" }] },
          ],
        },
        {
          title: "hi = 923456",
          body:
            "Replace every 1 with 9: `hi = 923456`, the largest number any swap can produce.\n\nIf no digit were below 9, `next` would fall back to `0` and the replace would be a no-op - `hi` would just stay `num`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "hi digits",
              values: ["9", "2", "3", "4", "5", "6"],
              chars: true,
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "hi", value: "923456", state: "found" }] },
          ],
        },
        {
          title: "Leading digit is 1 → else branch",
          body:
            "The `if` checks `digits[0] != '1'`: it is `1`, so the condition is false and we jump to the `else`.\n\nWe may not turn the leading 1 into 0 - leading zeros are forbidden - so we shrink the first digit after it instead.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: ["1", "2", "3", "4", "5", "6"],
              chars: true,
              states: { 0: "muted", 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "digits[0]", value: "1" },
                { name: "branch", value: "else", state: "active" },
              ],
            },
          ],
        },
        {
          title: "lo = 103456",
          body:
            "Replace every 2 with 0: `lo = 103456` - the leading 1 survives, and the first reducible digit drops to zero.\n\nIf the number started with something else, say `323456`, the `if` branch would replace that leading digit with 1 instead.",
          pseudoLine: 8,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "One swap, chosen not searched",
            text: "The first reducible digit is the most significant one, so lowering it wins over lowering any digit to its right.",
          },
          visual: [
            {
              kind: "array",
              label: "lo digits",
              values: ["1", "0", "3", "4", "5", "6"],
              chars: true,
              states: { 1: "found" },
            },
            { kind: "vars", items: [{ name: "lo", value: "103456", state: "found" }] },
          ],
        },
        {
          title: "Return 820000",
          body:
            "`923456 - 103456 = 820000`. Two scans over the digits - O(d) time instead of enumerating swaps.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "923456", op: "−", right: "103456", result: "820000" },
            { kind: "answer", label: "return", value: "820000", sub: "O(d) time · O(d) space" },
          ],
        },
      ],
    },
  ],
};
