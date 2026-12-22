import type { Lesson } from "../../lib/types";

export const smallestGreaterMultipleMadeOfTwoDigits: Lesson = {
  question: 1999,
  statement:
    "Given three integers `k`, `digit1` and `digit2`, return the smallest integer that is greater than `k`, is a multiple of `k`, and is made up only of the digits `digit1` and/or `digit2`. If no such integer exists, or it exceeds the signed 32-bit limit `2³¹ − 1`, return `-1`.",
  example: {
    input: "k = 2, digit1 = 0, digit2 = 2",
    output: "20",
    explanation:
      "20 is the first integer larger than 2 that is a multiple of 2 and contains only the digits 0 and 2.",
  },
  tags: ["Math", "Enumeration"],
  approaches: [
    {
      id: "check-multiples",
      name: "Check every multiple",
      tagline: "Walk the multiples of k above k and return the first one built only from the two digits.",
      time: "O(2³¹ / k)",
      space: "O(1)",
      pseudocode: [
        "allowed = {digit1, digit2}",
        "value = 2 * k                 # first multiple above k",
        "while value <= INT_MAX:",
        "    if every digit of value is in allowed:",
        "        return value",
        "    value += k",
        "return -1",
      ],
      code: `def find_integer(k, digit1, digit2):
    INT_MAX = 2**31 - 1
    allowed = {digit1, digit2}
    value = 2 * k
    while value <= INT_MAX:
        if all(int(c) in allowed for c in str(value)):
            return value
        value += k
    return -1`,
      steps: [
        {
          title: "Allowed digits: 0 and 2",
          body:
            "A valid answer may only contain `digit1` and `digit2` - here 0 and 2. It must also be a multiple of `k = 2` and strictly greater than `k`.\n\nThe smallest multiple above `k` is `2k = 4`, so the scan starts there.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "allowed",
              entries: [
                { key: "0", value: "allowed", state: "found" },
                { key: "2", value: "allowed", state: "found" },
              ],
            },
            { kind: "calc", label: "first multiple above k", left: "2", op: "×", right: "2", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "value", value: "4" },
              ],
            },
          ],
        },
        {
          title: "4 → digit 4 is not allowed",
          body:
            "Split 4 into its digits - just `4`. It is not in `{0, 2}`, so 4 is rejected and `value` jumps to the next multiple, 6.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits of 4",
              values: [4],
              states: { 0: "out" },
              caption: "4 ∉ {0, 2}",
            },
            {
              kind: "vars",
              items: [
                { name: "verdict", value: "reject", state: "muted" },
                { name: "next", value: "6" },
              ],
            },
          ],
        },
        {
          title: "6 → rejected too",
          body:
            "`6` is not one of the allowed digits either. Next multiple: 8.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits of 6",
              values: [6],
              states: { 0: "out" },
              caption: "6 ∉ {0, 2}",
            },
            { kind: "vars", items: [{ name: "next", value: "8" }] },
          ],
        },
        {
          title: "8 → rejected again",
          body:
            "`8` is not allowed, so the scan moves on - this time to 10, the first multiple with two digits.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits of 8",
              values: [8],
              states: { 0: "out" },
              caption: "8 ∉ {0, 2}",
            },
            { kind: "vars", items: [{ name: "next", value: "10" }] },
          ],
        },
        {
          title: "10 → 1 is not allowed",
          body:
            "10 has digits `1` and `0`. The 0 is fine, but 1 is not in `{0, 2}` - one bad digit is enough to reject the whole number. Next multiple: 12.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "digits of 10",
              values: [1, 0],
              states: { 0: "out", 1: "found" },
              caption: "one bad digit rejects the number",
            },
            { kind: "vars", items: [{ name: "next", value: "12" }] },
          ],
        },
        {
          title: "12 to 18 all contain 1",
          body:
            "Every multiple from 12 to 18 begins with the digit 1, which is not allowed - so all four are rejected without any further thought. The next multiple is 20.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "leading digit",
              values: [1],
              states: { 0: "out" },
              caption: "shared by 12, 14, 16 and 18",
            },
            {
              kind: "vars",
              items: [
                { name: "rejected", value: "12, 14, 16, 18", state: "muted" },
                { name: "next", value: "20" },
              ],
            },
          ],
        },
        {
          title: "20 → both digits allowed",
          body:
            "20 yields digits 2 and 0 - both in `{0, 2}`. It is also a multiple of 2 and greater than 2, so the loop returns it immediately.\n\nThe cost: when `k` is small this walk checks billions of multiples before giving up.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "digits of 20",
              values: [2, 0],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "calc",
              label: "multiple check",
              left: "20",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "20 is a multiple of 2 and 20 > 2",
            },
            { kind: "answer", label: "return", value: "20", sub: "first valid multiple" },
          ],
        },
      ],
    },
    {
      id: "dfs-all-candidates",
      name: "Build every candidate",
      tagline: "Grow numbers digit by digit from {digit1, digit2} and remember the smallest valid one.",
      time: "O(2¹⁰)",
      space: "O(1)",
      pseudocode: [
        "best = -1",
        "dfs(value, length):",
        "    if value > INT_MAX or length > 10: return",
        "    if value > k and value % k == 0:",
        "        if best == -1 or value < best: best = value",
        "        return",
        "    for d in (digit1, digit2):",
        "        if value == 0 and d == 0: continue",
        "        dfs(value * 10 + d, length + 1)",
        "dfs(0, 0)",
        "return best",
      ],
      code: `def find_integer(k, digit1, digit2):
    INT_MAX = 2**31 - 1
    best = -1
    def dfs(value, length):
        nonlocal best
        if value > INT_MAX or length > 10:
            return
        if value > k and value % k == 0:
            if best == -1 or value < best:
                best = value
            return
        for d in (digit1, digit2):
            if value == 0 and d == 0:
                continue
            dfs(value * 10 + d, length + 1)
    dfs(0, 0)
    return best`,
      steps: [
        {
          title: "Start with nothing",
          body:
            "Instead of testing arbitrary integers, build numbers that are legal by construction: start empty and append `digit1` or `digit2`. `best` starts at -1, meaning “none found yet”.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "vars", items: [{ name: "best", value: "-1" }, { name: "k", value: "2" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "value=0, length=0", state: "active" }],
            },
          ],
        },
        {
          title: "0 cannot lead",
          body:
            "At `value = 0` the digit 0 would keep the number at 0 - a leading zero is not a real digit. So only 2 is appended: call `dfs(2, 1)`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "digits tried",
              values: [0, 2],
              states: { 0: "out", 1: "active" },
              caption: "0 skipped at the front, 2 appended",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "value=2, length=1", state: "active" },
                { name: "dfs", args: "value=0, length=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "2 is not greater than k",
          body:
            "Inside `dfs(2, 1)`: is 2 > k = 2? No - it must be strictly greater. So 2 is not valid, and we extend it instead with 0: `dfs(20, 2)`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "value",
              values: [2],
              caption: "2 is a multiple of 2, but not > 2",
            },
            {
              kind: "calc",
              label: "is it a valid answer?",
              left: "2",
              op: ">",
              right: "2",
              result: "false",
              verdict: "too-small",
              verdictText: "must be strictly greater than k",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "value=20, length=2", state: "active" },
                { name: "dfs", args: "value=2, length=1", state: "waiting" },
                { name: "dfs", args: "value=0, length=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "20 is valid → best = 20",
          body:
            "Inside `dfs(20, 2)`: 20 > 2 and `20 % 2 = 0`, so 20 is a valid answer. Record `best = 20` and return - any extension of 20 would be larger anyway.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "value",
              values: [2, 0],
              states: { 0: "found", 1: "found" },
              caption: "value = 20",
            },
            {
              kind: "calc",
              label: "divisibility",
              left: "20",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "20 > 2 and 20 % 2 = 0 → best = 20",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "value=20, length=2", state: "returning" },
                { name: "dfs", args: "value=2, length=1", state: "waiting" },
                { name: "dfs", args: "value=0, length=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back up, try the other digit",
          body:
            "The caller `dfs(2, 1)` continues its loop with the second digit, 2, and calls `dfs(22, 2)`.\n\nThe search never stops at the first hit - another branch could still produce something smaller.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "value=22, length=2", state: "active" },
                { name: "dfs", args: "value=2, length=1", state: "waiting" },
                { name: "dfs", args: "value=0, length=0", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "best", value: "20", state: "found" }] },
          ],
        },
        {
          title: "22 is valid but not better",
          body:
            "`22 % 2 = 0` and 22 > 2, so 22 is valid too - but `best` is already 20, and 22 is not smaller. Keep 20.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              label: "divisibility",
              left: "22",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "valid, but 22 > best 20",
            },
            {
              kind: "vars",
              items: [
                { name: "candidate", value: "22" },
                { name: "best", value: "20", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs", args: "value=22, length=2", state: "returning" },
                { name: "dfs", args: "value=2, length=1", state: "waiting" },
                { name: "dfs", args: "value=0, length=0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "All branches explored",
          body:
            "Both digit choices at every level have been tried, so the recursion ends and returns `best = 20`.\n\nThere are at most 2 + 4 + … + 2¹⁰ ≈ 2,000 candidates - a constant, no matter how large `k` is.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dfs", args: "value=0, length=0", state: "done" }],
            },
            { kind: "answer", label: "return", value: "20", sub: "smallest valid candidate" },
          ],
        },
      ],
    },
    {
      id: "enumerate-by-length",
      name: "Enumerate by length",
      tagline: "Try every number made of the two digits, shortest first and smallest first - the first valid one wins.",
      time: "O(2¹⁰)",
      space: "O(1)",
      pseudocode: [
        "big, small = max(d1, d2), min(d1, d2)",
        "total = 2                     # masks for this length",
        "for length in range(1, 11):",
        "    for mask in range(total):",
        "        value, bit = 0, total >> 1",
        "        while bit:",
        "            value = value * 10 + (big if mask & bit else small)",
        "            bit >>= 1",
        "        if value > k and value <= INT_MAX and value % k == 0:",
        "            return value",
        "    total <<= 1",
        "return -1",
      ],
      code: `def find_integer(k, digit1, digit2):
    INT_MAX = 2**31 - 1
    big, small = max(digit1, digit2), min(digit1, digit2)
    total = 2
    for length in range(1, 11):
        for mask in range(total):
            value, bit = 0, total >> 1
            while bit:
                value = value * 10 + (big if mask & bit else small)
                bit >>= 1
            if value > k and value <= INT_MAX and value % k == 0:
                return value
        total <<= 1
    return -1`,
      steps: [
        {
          title: "Order the digits: big first",
          body:
            "Sort the two digits so `big ≥ small` - here `big = 2`, `small = 0`. A mask will pick `big` for a 1-bit and `small` for a 0-bit, and because masks count upward the generated numbers come out in increasing order.\n\nWe start with `length = 1`, which has `total = 2` masks.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "digits",
              values: [2, 0],
              indexLabels: ["big", "small"],
            },
            {
              kind: "vars",
              items: [
                { name: "length", value: "1" },
                { name: "total masks", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Length 1, mask 0 → 0",
          body:
            "The only bit is 0, so the digit is `small = 0`. Check `0 > k = 2`? No - reject and move to the next mask.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "value",
              values: [0],
              states: { 0: "out" },
            },
            {
              kind: "calc",
              label: "greater than k?",
              left: "0",
              op: ">",
              right: "2",
              result: "false",
              verdict: "too-small",
            },
            { kind: "vars", items: [{ name: "mask", value: "0" }] },
          ],
        },
        {
          title: "Length 1, mask 1 → 2",
          body:
            "The bit is 1, so the digit is `big = 2`. Check `2 > 2`? No - equal is not enough. No more masks at this length, so grow to `length = 2` with `total = 4`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "value",
              values: [2],
              states: { 0: "out" },
            },
            {
              kind: "calc",
              label: "greater than k?",
              left: "2",
              op: ">",
              right: "2",
              result: "false",
              verdict: "too-small",
            },
            { kind: "vars", items: [{ name: "next length", value: "2" }] },
          ],
        },
        {
          title: "Leading zeros repeat old values",
          body:
            "At length 2, mask 0 gives `00` (value 0) and mask 1 gives `02` (value 2) - the leading zero just repeats numbers we already rejected. Skip both.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "mask 0 → 0 0",
              values: [0, 0],
              states: { 0: "muted", 1: "muted" },
              caption: "value 0",
            },
            {
              kind: "array",
              label: "mask 1 → 0 2",
              values: [0, 2],
              states: { 0: "muted", 1: "muted" },
              caption: "value 2",
            },
          ],
        },
        {
          title: "Mask 2 → build 20",
          body:
            "`mask = 2` is binary `10`: the high bit picks `big = 2`, the low bit picks `small = 0`. Build the value left to right: `2`, then `2·10 + 0 = 20`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "digits chosen",
              values: [2, 0],
              states: { 0: "active", 1: "active" },
              indexLabels: ["high bit", "low bit"],
            },
            {
              kind: "calc",
              label: "value = value · 10 + digit",
              left: "(2 × 10)",
              op: "+",
              right: "0",
              result: "20",
            },
            { kind: "vars", items: [{ name: "mask", value: "2 (binary 10)" }] },
          ],
        },
        {
          title: "20 passes every test",
          body:
            "Check the three conditions: `20 > 2` ✓, `20 ≤ 2³¹ − 1` ✓, and `20 % 2 = 0` ✓. Return 20 immediately - every later candidate is larger by construction.\n\nAt most 2¹ + 2² + … + 2¹⁰ masks are ever built, so the work is bounded by a constant.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "calc",
              label: "divisibility",
              left: "20",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "20 > 2, within 32 bits, and divisible by 2",
            },
            { kind: "answer", label: "return", value: "20", sub: "first valid number in order" },
          ],
        },
      ],
    },
  ],
};
