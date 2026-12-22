import type { Lesson } from "../../lib/types";

export const sumOfDigitsInTheMinimumNumber: Lesson = {
  question: 1085,
  statement:
    "Given an array `nums` of positive integers, let `m` be the smallest element. Add up the digits of `m` and return `1` if that sum is even, otherwise `0`.",
  example: {
    input: "nums = [34, 23, 1, 24, 75, 33, 54, 8]",
    output: "0",
    explanation: "The minimum is 1, its digit sum is 1 (odd), so the answer is 0.",
  },
  tags: ["Array", "Math"],
  approaches: [
    {
      id: "sort-and-string",
      name: "Sort + string digits",
      tagline: "Sort to expose the smallest element, then add its digit characters.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "nums = sorted(nums)",
        "smallest = nums[0]",
        "total = 0",
        "for ch in str(smallest):",
        "    total += int(ch)",
        "return 1 if total % 2 == 0 else 0",
      ],
      code: `def sum_of_digits(nums):
    nums = sorted(nums)
    smallest = nums[0]
    total = 0
    for ch in str(smallest):
        total += int(ch)
    return 1 if total % 2 == 0 else 0`,
      steps: [
        {
          title: "Sort: smallest comes first",
          body:
            "Only the minimum matters, and the laziest way to find it is to sort the whole array - then it is simply the first cell.\n\n`[34, 23, 1, 24, 75, 33, 54, 8]` becomes `[1, 8, 23, 24, 33, 34, 54, 75]`. Sorting costs `O(n log n)`, which is the price of this easy approach.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums (given)", values: [34, 23, 1, 24, 75, 33, 54, 8], states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "muted" } },
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 8, 23, 24, 33, 34, 54, 75],
              states: { 0: "found" },
              caption: "sorted ascending - the minimum sits at index 0",
            },
          ],
        },
        {
          title: "The minimum is 1",
          body:
            "Read the front of the sorted array: `smallest = nums[0] = 1`.\n\nFrom here on we never touch the other seven values again - everything is about the number 1.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums (sorted)",
              values: [1, 8, 23, 24, 33, 34, 54, 75],
              states: { 0: "found" },
              pointers: [{ name: "smallest", index: 0 }],
            },
            { kind: "vars", items: [{ name: "smallest", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Turn 1 into its digit text",
          body:
            "`str(1)` is the string `\"1\"` - one character per digit. Walking the characters is the easy way to reach every digit, because Python strings are already iterable.\n\nFor a bigger minimum, say 33, this would give the two characters `\"3\"` and `\"3\"`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "str(smallest)", chars: true, values: ["1"], caption: "one digit character" },
            { kind: "vars", items: [{ name: "smallest", value: "1" }] },
          ],
        },
        {
          title: "Add the digit: total = 1",
          body:
            "`int(\"1\")` converts the character back to the number 1, and `total` grows from 0 to 1.\n\nThis is the only iteration - `\"1\"` has a single character, so the loop ends immediately.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "str(smallest)", chars: true, values: ["1"], states: { 0: "active" } },
            { kind: "calc", label: "total", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Even or odd? 1 % 2 = 1",
          body:
            "A number is even exactly when its remainder modulo 2 is 0. Here `1 % 2 = 1`, so the digit sum is **odd**.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "parity", left: "1", op: "%", right: "2", result: "1" },
            { kind: "vars", items: [{ name: "total % 2", value: "1 → odd", state: "muted" }] },
          ],
        },
        {
          title: "Odd → return 0",
          body:
            "The sum is odd, so the expression `1 if total % 2 == 0 else 0` yields 0 - the answer for the canonical example.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "The other official example",
            text: "[99, 77, 33, 66] → the minimum is 33 → 3 + 3 = 6 → even → return 1.",
          },
          visual: [{ kind: "answer", label: "return", value: "0", sub: "digit sum 1 is odd" }],
        },
      ],
    },
    {
      id: "scan-and-string",
      name: "Scan for the min + string digits",
      tagline: "Skip the sort - one pass finds the smallest value, then sum its digit characters.",
      time: "O(n + l)",
      space: "O(l)",
      pseudocode: [
        "smallest = nums[0]",
        "for num in nums[1:]:",
        "    if num < smallest:",
        "        smallest = num",
        "total = sum(int(ch) for ch in str(smallest))",
        "return 1 if total % 2 == 0 else 0",
      ],
      code: `def sum_of_digits(nums):
    smallest = nums[0]
    for num in nums[1:]:
        if num < smallest:
            smallest = num
    total = sum(int(ch) for ch in str(smallest))
    return 1 if total % 2 == 0 else 0`,
      steps: [
        {
          title: "Start with the first value: 34",
          body:
            "Instead of sorting, keep a running minimum. Seed it with the first element - it is the smallest value seen *so far* by definition.\n\nThe scan is `O(n)`; summing the digits afterwards adds `O(l)`, where `l` is the number of digits of the minimum.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [34, 23, 1, 24, 75, 33, 54, 8],
              states: { 0: "active" },
              pointers: [{ name: "smallest", index: 0 }],
            },
            { kind: "vars", items: [{ name: "smallest", value: "34" }] },
          ],
        },
        {
          title: "23 < 34 → take 23",
          body:
            "Compare the next value with the champion: `23 < 34` is true, so 23 replaces it.\n\nThe pointer jumps to the new minimum.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [34, 23, 1, 24, 75, 33, 54, 8],
              states: { 0: "out", 1: "found" },
              pointers: [{ name: "smallest", index: 1 }],
            },
            { kind: "calc", left: "23", op: "<", right: "34", result: "True", verdict: "match", verdictText: "smaller → update" },
            { kind: "vars", items: [{ name: "smallest", value: "23", state: "new" }] },
          ],
        },
        {
          title: "1 < 23 → take 1",
          body:
            "Next candidate: `1 < 23` is true again, so `smallest` becomes 1.\n\nThis is the value that will win: every remaining number is positive and larger.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [34, 23, 1, 24, 75, 33, 54, 8],
              states: { 0: "out", 1: "out", 2: "found" },
              pointers: [{ name: "smallest", index: 2 }],
            },
            { kind: "calc", left: "1", op: "<", right: "23", result: "True", verdict: "match", verdictText: "smaller → update" },
            { kind: "vars", items: [{ name: "smallest", value: "1", state: "new" }] },
          ],
        },
        {
          title: "The rest lose: 8 < 1 is False",
          body:
            "The remaining values 24, 75, 33, 54 and 8 are all compared and all fail - the last one is shown: `8 < 1` is false.\n\nNo update happens, so `smallest` stays 1 and the scan ends.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [34, 23, 1, 24, 75, 33, 54, 8],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "muted", 4: "muted", 5: "muted", 6: "muted", 7: "active" },
              pointers: [{ name: "num", index: 7, tone: "mint" }],
            },
            { kind: "calc", left: "8", op: "<", right: "1", result: "False" },
            { kind: "vars", items: [{ name: "smallest", value: "1" }] },
          ],
        },
        {
          title: "Sum the digits of 1",
          body:
            "Convert the winner to text, `\"1\"`, and let the generator expression add each digit: `sum(int(ch) for ch in \"1\") = 1`.\n\nOne pass for the minimum, then a tiny pass over its digits: `O(n + l)`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "str(smallest)", chars: true, values: ["1"], states: { 0: "active" } },
            { kind: "calc", label: "total", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "total", value: "1", state: "new" }] },
          ],
        },
        {
          title: "1 is odd → return 0",
          body:
            "`1 % 2 = 1`, not 0, so the digit sum is odd and the function returns 0.\n\nThe sort is gone - the array was read once and never rearranged.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "parity", left: "1", op: "%", right: "2", result: "1" },
            { kind: "answer", label: "return", value: "0", sub: "O(n + l) time · no sorting" },
          ],
        },
      ],
    },
    {
      id: "digit-peel",
      name: "Arithmetic digit peeling",
      tagline: "Find the minimum with min(), then strip digits with % 10 and // 10 - no strings at all.",
      time: "O(n + l)",
      space: "O(1)",
      pseudocode: [
        "m = min(nums)",
        "total = 0",
        "while m > 0:",
        "    total += m % 10",
        "    m //= 10",
        "return 1 if total % 2 == 0 else 0",
      ],
      code: `def sum_of_digits(nums):
    m = min(nums)
    total = 0
    while m > 0:
        total += m % 10
        m //= 10
    return 1 if total % 2 == 0 else 0`,
      steps: [
        {
          title: "min(nums) = 33",
          body:
            "The built-in `min` scans once and returns the smallest value. We trace the **second** official example, `[99, 77, 33, 66]`, because its minimum has two digits: `m = 33`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [99, 77, 33, 66],
              states: { 0: "muted", 1: "muted", 2: "found", 3: "muted" },
              pointers: [{ name: "min", index: 2, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "m", value: "33", state: "found" }] },
          ],
        },
        {
          title: "total = 0",
          body:
            "The accumulator starts empty. The loop will add one digit per iteration and destroy `m` as it goes.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [{ kind: "vars", items: [{ name: "m", value: "33" }, { name: "total", value: "0" }] }],
        },
        {
          title: "Peel the last digit: 33 % 10 = 3",
          body:
            "`m % 10` is the last digit - the remainder when dividing by ten. `33 % 10 = 3`, so `total` becomes `0 + 3 = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "last digit", left: "33", op: "%", right: "10", result: "3" },
            { kind: "vars", items: [{ name: "m", value: "33" }, { name: "total", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Drop it: 33 // 10 = 3",
          body:
            "Integer division by ten removes the digit we just used: `33 // 10 = 3`. Now `m` holds only the leading digit.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "remaining number", left: "33", op: "//", right: "10", result: "3" },
            { kind: "vars", items: [{ name: "m", value: "3", state: "new" }, { name: "total", value: "3" }] },
          ],
        },
        {
          title: "Peel again: 3 % 10 = 3",
          body:
            "`m = 3` is still positive, so the loop runs once more: `3 % 10 = 3` and `total` grows to `3 + 3 = 6`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "last digit", left: "3", op: "%", right: "10", result: "3" },
            { kind: "vars", items: [{ name: "m", value: "3" }, { name: "total", value: "6", state: "new" }] },
          ],
        },
        {
          title: "Drop it: 3 // 10 = 0 → stop",
          body:
            "`3 // 10 = 0`, so `m` becomes 0. The `while m > 0` check now fails and the loop is over.\n\nEvery digit was visited exactly once - that is `O(l)` digit work, with no string created.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "remaining number", left: "3", op: "//", right: "10", result: "0" },
            { kind: "vars", items: [{ name: "m", value: "0", state: "muted" }, { name: "while m > 0", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "6 is even → return 1",
          body:
            "`6 % 2 = 0`, so the digit sum is even and the answer is 1.\n\nConstant extra space, one scan of the array and one pass over the digits - the optimal approach.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Back to the canonical example",
            text: "[34, 23, 1, 24, 75, 33, 54, 8] → the minimum is 1 → the loop peels the single digit 1 → total 1 → odd → 0.",
          },
          visual: [
            { kind: "calc", label: "parity", left: "6", op: "%", right: "2", result: "0", verdict: "match", verdictText: "even → return 1" },
            { kind: "answer", label: "return", value: "1", sub: "O(n + l) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
