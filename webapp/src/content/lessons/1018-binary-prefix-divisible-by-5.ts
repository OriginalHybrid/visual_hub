import type { Lesson } from "../../lib/types";

export const binaryPrefixDivisibleBy5: Lesson = {
  question: 1018,
  statement:
    "You are given a binary array `nums` (0-indexed). Let x_i be the number whose binary representation is the prefix `nums[0..i]`. Return a boolean array where answer[i] is `true` if x_i is divisible by 5.",
  example: {
    input: "nums = [0,1,1]",
    output: "[true,false,false]",
    explanation: "The prefixes are 0, 01 and 011 - that is 0, 1 and 3 in decimal. Only 0 is divisible by 5.",
  },
  tags: ["Array", "Math", "Bit Manipulation"],
  approaches: [
    {
      id: "rebuild-every-prefix",
      name: "Rebuild every prefix",
      tagline: "For each prefix, reset to 0 and fold all of its bits again. Simple, but the work repeats.",
      time: "O(n²)",
      space: "O(1) extra",
      pseudocode: [
        "answer = []",
        "for i in range(len(nums)):",
        "    value = 0",
        "    for j in range(i + 1):",
        "        value = value * 2 + nums[j]",
        "    answer.append(value % 5 == 0)",
        "return answer",
      ],
      code: `def prefixes_div_by5(nums):
    answer = []
    for i in range(len(nums)):
        value = 0
        for j in range(i + 1):
            value = value * 2 + nums[j]
        answer.append(value % 5 == 0)
    return answer`,
      steps: [
        {
          title: "i = 0 · start the first prefix",
          body:
            "Read each prefix as a binary number. The most literal way: for every `i`, reset `value = 0` and fold the whole prefix again, bit by bit.\n\nAt `i = 0` the prefix is just `nums[0]`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1],
              window: { from: 0, to: 0 },
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "vars", items: [{ name: "value", value: "0" }] },
          ],
        },
        {
          title: "Fold bit 0: 0 × 2 + 0 = 0",
          body:
            "`value = value * 2 + bit` doubles what has been read so far (shifting it left) and adds the new bit at the end.\n\nFirst bit: `0 × 2 + 0 = 0`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1],
              window: { from: 0, to: 0 },
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "calc", left: "0", op: "× 2 +", right: "0", result: "0" },
          ],
        },
        {
          title: "0 % 5 = 0 → append true",
          body:
            "Divisibility is a remainder question: `0 % 5 = 0`, so the prefix 0 is divisible by 5 and `true` is appended.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "0",
              op: "%",
              right: "5",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → divisible by 5",
            },
            { kind: "array", label: "answer", values: ["true"], states: { 0: "found" } },
          ],
        },
        {
          title: "i = 1 · reset and re-read",
          body:
            "The new prefix is `[0, 1]`. Nothing from the previous round is reused: `value` goes back to 0 and both bits are read again from the first one.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1],
              window: { from: 0, to: 1 },
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "value", value: "0" },
                { name: "previous value", value: "0 discarded", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Fold both bits: 0 → 1",
          body:
            "`j = 0`: `0 × 2 + 0 = 0`. Then `j = 1`: `0 × 2 + 1 = 1`.\n\nTwo multiplications for a value that was already sitting in `value` a moment ago.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1],
              window: { from: 0, to: 1 },
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "calc", left: "0", op: "× 2 +", right: "0", result: "0" },
            { kind: "calc", left: "0", op: "× 2 +", right: "1", result: "1" },
          ],
        },
        {
          title: "1 % 5 = 1 → append false",
          body: "`1 % 5 = 1` is not 0, so binary 01 = 1 is not divisible by 5.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "1", op: "%", right: "5", result: "1" },
            { kind: "array", label: "answer", values: ["true", "false"], states: { 1: "active" } },
          ],
        },
        {
          title: "i = 2 · rebuild three bits",
          body:
            "Prefix `[0, 1, 1]` from `value = 0`: `0 × 2 + 0 = 0`, then `0 × 2 + 1 = 1`, then `1 × 2 + 1 = 3`.\n\nEvery earlier prefix did part of this work already.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1],
              window: { from: 0, to: 2 },
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            { kind: "calc", left: "0", op: "× 2 +", right: "0", result: "0" },
            { kind: "calc", left: "0", op: "× 2 +", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "× 2 +", right: "1", result: "3" },
          ],
        },
        {
          title: "3 % 5 = 3 → append false",
          body: "`3 % 5 = 3`. The last prefix is 3, also not divisible by 5.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "3", op: "%", right: "5", result: "3" },
            {
              kind: "array",
              label: "answer",
              values: ["true", "false", "false"],
              states: { 2: "active" },
            },
          ],
        },
        {
          title: "Return [true, false, false]",
          body:
            "For n = 3 we folded 1 + 2 + 3 = 6 bits; in general n(n+1)/2 - quadratic work for a linear question.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[true, false, false]",
              sub: "only prefix 0 is divisible by 5",
            },
          ],
        },
      ],
    },
    {
      id: "incremental-value",
      name: "Incremental value",
      tagline: "Keep the running value and fold only the new bit - never restart from zero.",
      time: "O(n) arithmetic",
      space: "O(1) extra",
      pseudocode: [
        "answer = []",
        "value = 0",
        "for bit in nums:",
        "    value = value * 2 + bit",
        "    answer.append(value % 5 == 0)",
        "return answer",
      ],
      code: `def prefixes_div_by5(nums):
    answer = []
    value = 0
    for bit in nums:
        value = value * 2 + bit
        answer.append(value % 5 == 0)
    return answer`,
      steps: [
        {
          title: "Keep one running value",
          body:
            "The prefix at `i` is the prefix at `i - 1` with one extra bit. So keep `value` and just fold the new bit in - the earlier work is never thrown away.\n\nStart with `value = 0` before the first element.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "value", value: "0" }] },
          ],
        },
        {
          title: "bit 0: 0 × 2 + 0 = 0",
          body: "Take the first bit and fold it into the running value: double, then add.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "0", op: "× 2 +", right: "0", result: "0" },
          ],
        },
        {
          title: "0 % 5 = 0 → append true",
          body: "Check the remainder of the updated value and append the boolean.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "0",
              op: "%",
              right: "5",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → divisible by 5",
            },
            { kind: "array", label: "answer", values: ["true"], states: { 0: "found" } },
          ],
        },
        {
          title: "bit 1: 0 × 2 + 1 = 1",
          body: "The previous value 0 carries over; only the new bit is added to it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "0", op: "× 2 +", right: "1", result: "1" },
          ],
        },
        {
          title: "1 % 5 = 1 → append false",
          body: "1 is not divisible by 5.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "1", op: "%", right: "5", result: "1" },
            { kind: "array", label: "answer", values: ["true", "false"], states: { 1: "active" } },
          ],
        },
        {
          title: "bit 2: 1 × 2 + 1 = 3",
          body: "The value 1 from the previous prefix becomes 3 - one multiply-add instead of a full rebuild.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "1", op: "× 2 +", right: "1", result: "3" },
          ],
        },
        {
          title: "3 % 5 = 3 → append false",
          body: "3 leaves remainder 3, so the last entry is `false` too.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "3", op: "%", right: "5", result: "3" },
            {
              kind: "array",
              label: "answer",
              values: ["true", "false", "false"],
              states: { 2: "active" },
            },
          ],
        },
        {
          title: "Return [true, false, false]",
          body:
            "One pass, and every prefix reuses the last one. But `value` keeps growing: after n bits it is an n-bit integer, and arithmetic on huge integers is not free.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "The number grows with n",
            text: "For n = 30,000 bits the value has 30,000 binary digits. Each multiply-add then costs more than the one before - the next approach avoids this entirely.",
          },
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "[true, false, false]",
              sub: "O(n) folds · growing integer",
            },
          ],
        },
      ],
    },
    {
      id: "prefix-remainder",
      name: "Prefix remainder mod 5",
      tagline: "Track only the remainder mod 5. Appending a bit maps rem to (rem·2 + bit) % 5, and rem stays below 5.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "answer = []",
        "rem = 0",
        "for bit in nums:",
        "    rem = (rem * 2 + bit) % 5",
        "    answer.append(rem == 0)",
        "return answer",
      ],
      code: `def prefixes_div_by5(nums):
    answer = []
    rem = 0
    for bit in nums:
        rem = (rem * 2 + bit) % 5
        answer.append(rem == 0)
    return answer`,
      steps: [
        {
          title: "Only the remainder matters",
          body:
            "A number is divisible by 5 exactly when its remainder mod 5 is 0. Appending a bit sends `v` to `2v + bit`, and `(2v + bit) % 5 = (2·(v % 5) + bit) % 5`.\n\nSo `rem` alone predicts the next remainder - the full value is never needed.",
          pseudoLine: 2,
          codeLine: 3,
          note: {
            kind: "tip",
            title: "Why it works",
            text: "Appending a bit computes 2v + bit. If two numbers have the same remainder mod 5, doubling both and adding the same bit keeps their remainders equal - so the remainder alone predicts the next one.",
          },
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "rem", value: "0" }] },
          ],
        },
        {
          title: "bit 0: 0 × 2 + 0 = 0, then % 5",
          body:
            "Fold the bit into the remainder, then reduce mod 5. Both steps work on tiny numbers.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "0", op: "× 2 +", right: "0", result: "0" },
            { kind: "calc", left: "0", op: "%", right: "5", result: "0" },
          ],
        },
        {
          title: "rem = 0 → append true",
          body:
            "`rem == 0` is exactly the divisibility test - `rem` already is the remainder, so no second modulo is needed.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "rem", value: "0", state: "found" }] },
            { kind: "array", label: "answer", values: ["true"], states: { 0: "found" } },
          ],
        },
        {
          title: "bit 1: 0 × 2 + 1 = 1",
          body: "`rem` was 0, so `(0 × 2 + 1) % 5 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "0", op: "× 2 +", right: "1", result: "1" },
            { kind: "calc", left: "1", op: "%", right: "5", result: "1" },
          ],
        },
        {
          title: "rem = 1 → append false",
          body: "1 is not 0, so this prefix is not divisible by 5.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "rem", value: "1", state: "active" }] },
            { kind: "array", label: "answer", values: ["true", "false"], states: { 1: "active" } },
          ],
        },
        {
          title: "bit 2: 1 × 2 + 1 = 3",
          body: "`(1 × 2 + 1) % 5 = 3` - still a one-digit remainder.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 1],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "1", op: "× 2 +", right: "1", result: "3" },
            { kind: "calc", left: "3", op: "%", right: "5", result: "3" },
          ],
        },
        {
          title: "rem = 3 → append false",
          body: "3 is not 0 either, so the answer array is complete.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "rem", value: "3", state: "active" }] },
            {
              kind: "array",
              label: "answer",
              values: ["true", "false", "false"],
              states: { 2: "active" },
            },
          ],
        },
        {
          title: "Return [true, false, false]",
          body:
            "Every step uses numbers at most 9 (`rem ≤ 4`, so `rem × 2 + bit ≤ 9`). One pass, constant work per bit - the optimal solution.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "rem", value: "3" }, { name: "max intermediate", value: "9" }] },
            {
              kind: "answer",
              label: "return",
              value: "[true, false, false]",
              sub: "O(n) time · O(1) space",
            },
          ],
        },
      ],
    },
  ],
};
