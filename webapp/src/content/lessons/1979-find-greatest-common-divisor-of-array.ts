import type { Lesson } from "../../lib/types";

export const findGCDOfArray: Lesson = {
  question: 1979,
  statement:
    "Given an integer array `nums`, return the greatest common divisor of the smallest number and the largest number in `nums`. The greatest common divisor of two numbers is the largest positive integer that divides both of them.",
  example: {
    input: "nums = [2, 5, 6, 9, 10]",
    output: "2",
    explanation: "The smallest number is 2 and the largest is 10, and gcd(2, 10) = 2.",
  },
  tags: ["Array", "Math", "Number Theory"],
  approaches: [
    {
      id: "scan-divisors",
      name: "Scan every divisor",
      tagline: "Find the two extremes, then test every candidate divisor from 1 up to the smallest.",
      time: "O(n + min(nums))",
      space: "O(1)",
      pseudocode: [
        "small, large = min(nums), max(nums)",
        "best = 1",
        "for d in range(1, small + 1):",
        "    if small % d == 0 and large % d == 0:",
        "        best = d",
        "return best",
      ],
      code: `def find_gcd(nums):
    small, large = min(nums), max(nums)
    best = 1
    for d in range(1, small + 1):
        if small % d == 0 and large % d == 0:
            best = d
    return best`,
      steps: [
        {
          title: "Smallest 2, largest 10",
          body:
            "A common divisor must divide both the smallest and the largest number, so first find those two extremes. Walk `nums` once and keep the minimum and the maximum.\n\nHere the smallest is `2` at index 0 and the largest is `10` at index 4 - the two highlighted cells.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 6, 9, 10],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "found" },
              pointers: [
                { name: "min", index: 0 },
                { name: "max", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "small", value: "2" },
                { name: "large", value: "10" },
              ],
            },
          ],
        },
        {
          title: "Start with best = 1",
          body:
            "1 divides every integer, so it is always a common divisor - a safe floor for `best`. The loop will try every candidate `d` from 1 up to `small` and raise `best` whenever both remainders are 0.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "best", value: "1" },
                { name: "small", value: "2" },
                { name: "large", value: "10" },
              ],
            },
          ],
        },
        {
          title: "d = 1: check the remainders",
          body:
            "First candidate: `d = 1`. Compute both remainders: `2 % 1 = 0` and `10 % 1 = 0`.\n\nA remainder of 0 means the division is exact, so 1 divides both numbers.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "d", value: "1" },
                { name: "best", value: "1" },
              ],
            },
            {
              kind: "calc",
              label: "small % d",
              left: "2",
              op: "%",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "1 divides 2",
            },
            {
              kind: "calc",
              label: "large % d",
              left: "10",
              op: "%",
              right: "1",
              result: "0",
              verdict: "match",
              verdictText: "1 divides 10",
            },
          ],
        },
        {
          title: "Both divide → best = 1",
          body:
            "Both remainders are 0, so the `if` body runs and `best` is assigned `d = 1`. It was already 1, so nothing changes - but the loop is not done.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "d", value: "1" },
                { name: "best", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "d = 2: check the remainders",
          body:
            "Next candidate: `d = 2`. Compute `2 % 2 = 0` and `10 % 2 = 0`.\n\nBoth numbers are even, so both divisions are exact again.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "d", value: "2" },
                { name: "best", value: "1" },
              ],
            },
            {
              kind: "calc",
              label: "small % d",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "2 divides 2",
            },
            {
              kind: "calc",
              label: "large % d",
              left: "10",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "2 divides 10",
            },
          ],
        },
        {
          title: "Both divide → best = 2",
          body:
            "Again both remainders are 0, so `best` becomes 2. Since `d` only goes up to `small = 2`, this is the last candidate the loop will test.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "d", value: "2" },
                { name: "best", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Loop ends → return 2",
          body:
            "The range is exhausted, so the loop exits and returns `best = 2`. No common divisor of 2 and 10 can be larger than 2.\n\nThe loop can run up to `min(nums)` times - slow when the smallest value is large.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 6, 9, 10],
              states: { 0: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "gcd(2, 10) = 2" },
          ],
        },
      ],
    },
    {
      id: "euclid-subtraction",
      name: "Euclid by subtraction",
      tagline: "Repeatedly subtract the smaller number from the larger until both are equal - that value is the gcd.",
      time: "O(n + max(nums))",
      space: "O(1)",
      pseudocode: [
        "a, b = min(nums), max(nums)",
        "while a != b:",
        "    if a > b:",
        "        a -= b",
        "    else:",
        "        b -= a",
        "return a",
      ],
      code: `def find_gcd(nums):
    a, b = min(nums), max(nums)
    while a != b:
        if a > b:
            a -= b
        else:
            b -= a
    return a`,
      steps: [
        {
          title: "Start with 2 and 10",
          body:
            "Only the extremes matter, and this approach uses them directly as two numbers: `a = 2` and `b = 10`.\n\nThe bars show them as lengths - `b` is the taller one.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 6, 9, 10],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "found" },
              pointers: [
                { name: "min", index: 0 },
                { name: "max", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "bars",
              label: "a vs b",
              values: [2, 10],
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "a ≠ b → enter the loop",
          body:
            "The loop repeats while the two numbers differ. Right now `2 != 10`, so we go in.\n\nInside, the larger number is reduced by subtracting the smaller. Since `10 > 2`, the `else` branch will shrink `b`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "2" },
                { name: "b", value: "10" },
                { name: "a != b", value: "true", state: "active" },
              ],
            },
          ],
        },
        {
          title: "b = 10 − 2 = 8",
          body:
            "Subtract: `10 - 2 = 8`, so `b` becomes 8. Any number dividing both 2 and 10 also divides their difference, so the gcd is unchanged.\n\nThat invariant, `gcd(a, b) = gcd(a, b - a)`, is the heart of Euclid's algorithm.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "a vs b",
              values: [2, 8],
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "10",
              op: "−",
              right: "2",
              result: "8",
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "2" },
                { name: "b", value: "8", state: "new" },
              ],
            },
          ],
        },
        {
          title: "b = 8 − 2 = 6",
          body:
            "Check again: `2 != 8` and 8 is still the larger one, so subtract once more: `8 - 2 = 6`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "a vs b",
              values: [2, 6],
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "8", op: "−", right: "2", result: "6" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "2" },
                { name: "b", value: "6", state: "new" },
              ],
            },
          ],
        },
        {
          title: "b = 6 − 2 = 4",
          body:
            "`2 != 6` again, and 6 is larger: `6 - 2 = 4`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "a vs b",
              values: [2, 4],
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "6", op: "−", right: "2", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "2" },
                { name: "b", value: "4", state: "new" },
              ],
            },
          ],
        },
        {
          title: "b = 4 − 2 = 2",
          body:
            "One more subtraction: `4 - 2 = 2`. Now both numbers are 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "a vs b",
              values: [2, 2],
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "2" },
                { name: "b", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "a == b → loop ends",
          body:
            "Now `a != b` is false (`2 == 2`), so the loop stops.\n\nWe subtracted until both sides were equal - that common value must be the greatest common divisor.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "bars",
              label: "a vs b",
              values: [2, 2],
              states: { 0: "found", 1: "found" },
              pointers: [
                { name: "a", index: 0, tone: "mint" },
                { name: "b", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "a", value: "2", state: "found" },
                { name: "b", value: "2", state: "found" },
                { name: "a != b", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return a = 2",
          body:
            "Return `a = 2`. Here it took four subtractions, but for `a = 1` and `b = 1,000,000` it would take about a million - which is exactly what the modulo version fixes.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "gcd(2, 10) = 2" },
          ],
        },
      ],
    },
    {
      id: "euclid-modulo",
      name: "One pass + Euclid's algorithm",
      tagline: "Find min and max in one pass, then let the modulo Euclidean algorithm finish in O(log) steps.",
      time: "O(n + log(min(nums)))",
      space: "O(1)",
      pseudocode: [
        "small, large = min(nums), max(nums)",
        "a, b = small, large",
        "while b:",
        "    a, b = b, a % b",
        "return a",
      ],
      code: `def find_gcd(nums):
    small, large = min(nums), max(nums)
    a, b = small, large
    while b:
        a, b = b, a % b
    return a`,
      steps: [
        {
          title: "Smallest 2, largest 10",
          body:
            "Same starting point: the answer only depends on the smallest and largest values. `small = 2`, `large = 10`.\n\nFinding them is one linear pass over `nums`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 6, 9, 10],
              states: { 0: "found", 1: "muted", 2: "muted", 3: "muted", 4: "found" },
              pointers: [
                { name: "min", index: 0 },
                { name: "max", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "small", value: "2" },
                { name: "large", value: "10" },
              ],
            },
          ],
        },
        {
          title: "a = 2, b = 10",
          body:
            "Copy the extremes into the working pair `a = 2`, `b = 10`. The loop will repeatedly replace `(a, b)` with `(b, a % b)`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "2" },
                { name: "b", value: "10" },
              ],
            },
          ],
        },
        {
          title: "b = 10 → loop runs",
          body:
            "`while b:` means the loop continues as long as `b` is not 0. Here `b = 10`, so we enter.\n\nNothing has been computed yet - the next step is the modulo.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "2" },
                { name: "b", value: "10" },
                { name: "b != 0", value: "true", state: "active" },
              ],
            },
          ],
        },
        {
          title: "a % b = 2 % 10 = 2",
          body:
            "Compute the remainder: `2 % 10 = 2`. Since 2 is smaller than 10, 10 does not fit into 2 at all and the remainder is just 2.\n\nThe assignment on the next line needs this value.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "a % b", left: "2", op: "%", right: "10", result: "2" },
          ],
        },
        {
          title: "a, b = 10, 2",
          body:
            "Apply `a, b = b, a % b` with the remainder we just computed: `a` becomes the old `b = 10`, and `b` becomes `2`.\n\nThe larger value of the pair dropped from 10 to 2 - that is the shrinking that makes the loop short.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "10", state: "new" },
                { name: "b", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "b = 2 → loop runs again",
          body:
            "`b = 2` is still not 0, so the loop body runs once more with `a = 10`, `b = 2`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "10" },
                { name: "b", value: "2" },
                { name: "b != 0", value: "true", state: "active" },
              ],
            },
          ],
        },
        {
          title: "a % b = 10 % 2 = 0",
          body:
            "Compute `10 % 2 = 0`: 2 divides 10 exactly, with nothing left over.\n\nA remainder of 0 is the signal that the gcd has been reached.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "a % b", left: "10", op: "%", right: "2", result: "0" },
          ],
        },
        {
          title: "a, b = 2, 0",
          body:
            "Assign: `a` becomes 2 and `b` becomes the remainder 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "2", state: "new" },
                { name: "b", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "b = 0 → loop ends",
          body:
            "`while b:` now sees `b = 0` and stops. In Euclid's algorithm the last non-zero remainder - stored in `a` - is the greatest common divisor.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "a", value: "2", state: "found" },
                { name: "b", value: "0", state: "muted" },
                { name: "b != 0", value: "false", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return a = 2",
          body:
            "Return `a = 2`. The scan for min and max is `O(n)`, and the pair shrinks like the Fibonacci numbers in the worst case, so the loop adds only `O(log min(nums))` steps.\n\nThat is the reference solution: `gcd(min(nums), max(nums))`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [2, 5, 6, 9, 10],
              states: { 0: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n + log min(nums)) · O(1) space" },
          ],
        },
      ],
    },
  ],
};
