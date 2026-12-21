import type { Lesson } from "../../lib/types";

export const poorPigs: Lesson = {
  question: 458,
  statement:
    "There are `buckets` buckets of liquid and exactly one is poisonous. You have `minutesToTest` minutes to find it by feeding pigs: a pig that drinks poison dies within `minutesToDie` minutes. You may feed any pig any buckets at any moments. Return the minimum number of pigs that guarantees finding the poisonous bucket.",
  example: {
    input: "buckets = 1000, minutesToDie = 15, minutesToTest = 60",
    output: "5",
    explanation: "Four rounds are possible, so each pig has 5 outcomes: 5⁴ = 625 < 1000 ≤ 3125 = 5⁵.",
  },
  tags: ["Math", "Combinatorics"],
  approaches: [
    {
      id: "grow-capacity",
      name: "Grow pigs while capacity is too small",
      tagline: "Each pig multiplies the distinguishable outcomes by tests + 1 - add pigs until the patterns cover every bucket.",
      time: "O(log buckets)",
      space: "O(1)",
      pseudocode: [
        "rounds = minutes_to_test // minutes_to_die",
        "states = rounds + 1        # die in 1..rounds, or survive",
        "pigs, capacity = 0, 1",
        "while capacity < buckets:",
        "    capacity *= states",
        "    pigs += 1",
        "return pigs",
      ],
      code: `def poor_pigs(buckets, minutes_to_die, minutes_to_test):
    rounds = minutes_to_test // minutes_to_die
    states = rounds + 1
    pigs, capacity = 0, 1
    while capacity < buckets:
        capacity *= states
        pigs += 1
    return pigs`,
      steps: [
        {
          title: "Rounds: 60 // 15 = 4",
          body:
            "A pig can be fed at minute 0, 15, 30 and 45 - four rounds - and a death shows up within 15 minutes, before the next feeding. So `rounds = minutesToTest // minutesToDie`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "60", op: "//", right: "15", result: "4" },
            { kind: "vars", items: [{ name: "rounds", value: "4" }, { name: "minutesToDie", value: "15" }] },
          ],
        },
        {
          title: "Each pig has 5 outcomes",
          body:
            "A pig either dies in round 1, 2, 3 or 4, or survives. That is `4 + 1 = 5` distinguishable states, so `p` pigs produce `5^p` different death patterns.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "dies r1..r4", value: "4 outcomes" },
                { name: "survives", value: "1 outcome" },
                { name: "per pig", value: "5", state: "found" },
              ],
            },
          ],
        },
        {
          title: "0 pigs cover 5⁰ = 1 pattern",
          body:
            "With no pigs there is exactly one outcome - nothing happens - so only one bucket could be identified. `1 < 1000`, so a pig is needed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "capacity = 5^pigs",
              values: [1, 5, 25, 125, 625, 3125],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 0: "compare" },
              caption: "one cell per pig count",
            },
            { kind: "vars", items: [{ name: "pigs", value: "0" }, { name: "capacity", value: "1" }, { name: "buckets", value: "1000" }] },
          ],
        },
        {
          title: "1 pig → 1 × 5 = 5",
          body: "Add a pig: the number of patterns multiplies by 5. `capacity = 1 · 5 = 5` and `pigs = 1`. Since `5 < 1000`, keep going.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "capacity = 5^pigs",
              values: [1, 5, 25, 125, 625, 3125],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "compare" },
            },
            { kind: "calc", left: "1", op: "×", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "pigs", value: "1" }, { name: "capacity", value: "5" }] },
          ],
        },
        {
          title: "2 pigs → 5 × 5 = 25",
          body: "`capacity = 5 · 5 = 25` and `pigs = 2`. Still `25 < 1000`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "capacity = 5^pigs",
              values: [1, 5, 25, 125, 625, 3125],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "muted", 2: "compare" },
            },
            { kind: "calc", left: "5", op: "×", right: "5", result: "25" },
            { kind: "vars", items: [{ name: "pigs", value: "2" }, { name: "capacity", value: "25" }] },
          ],
        },
        {
          title: "3 pigs → 25 × 5 = 125",
          body: "`capacity = 25 · 5 = 125` and `pigs = 3`. `125 < 1000`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "capacity = 5^pigs",
              values: [1, 5, 25, 125, 625, 3125],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "compare" },
            },
            { kind: "calc", left: "25", op: "×", right: "5", result: "125" },
            { kind: "vars", items: [{ name: "pigs", value: "3" }, { name: "capacity", value: "125" }] },
          ],
        },
        {
          title: "4 pigs → 125 × 5 = 625",
          body: "`capacity = 125 · 5 = 625` and `pigs = 4`. `625 < 1000` - one more pig.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "capacity = 5^pigs",
              values: [1, 5, 25, 125, 625, 3125],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "compare" },
            },
            { kind: "calc", left: "125", op: "×", right: "5", result: "625" },
            { kind: "vars", items: [{ name: "pigs", value: "4" }, { name: "capacity", value: "625" }] },
          ],
        },
        {
          title: "5 pigs → 625 × 5 = 3125",
          body: "`capacity = 625 · 5 = 3125` and `pigs = 5`. Now `3125 ≥ 1000`, so the loop stops.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "capacity = 5^pigs",
              values: [1, 5, 25, 125, 625, 3125],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted", 5: "found" },
            },
            { kind: "calc", left: "625", op: "×", right: "5", result: "3125" },
            { kind: "vars", items: [{ name: "pigs", value: "5" }, { name: "capacity", value: "3125", state: "found" }] },
          ],
        },
        {
          title: "Return 5",
          body:
            "Four pigs only distinguish `5⁴ = 625` patterns - fewer than 1000 buckets. Five pigs distinguish `5⁵ = 3125 ≥ 1000`, so 5 is the minimum.\n\nThe loop runs once per pig: O(log buckets) time, O(1) space.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "5⁴ = 625 < 1000 ≤ 3125 = 5⁵" }],
        },
      ],
    },
    {
      id: "base-digits",
      name: "Base-(tests + 1) digits",
      tagline: "Write the bucket labels in base 5 - each digit is one pig's death round, so count the digits of 999.",
      time: "O(log buckets)",
      space: "O(1)",
      pseudocode: [
        "base = minutes_to_test // minutes_to_die + 1",
        "pigs = 0",
        "value = buckets - 1",
        "while value > 0:",
        "    value //= base",
        "    pigs += 1",
        "return pigs",
      ],
      code: `def poor_pigs(buckets, minutes_to_die, minutes_to_test):
    base = minutes_to_test // minutes_to_die + 1
    pigs = 0
    value = buckets - 1
    while value > 0:
        value //= base
        pigs += 1
    return pigs`,
      steps: [
        {
          title: "base = 60 // 15 + 1 = 5",
          body:
            "The same starting fact as before: four rounds, and a pig has `4 + 1 = 5` outcomes. Base 5 means one digit per pig.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "60", op: "//", right: "15", result: "4" },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
            { kind: "vars", items: [{ name: "base", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Label the buckets 0..999",
          body:
            "Number the buckets `0 .. buckets-1` and write each label in base 5: `b = (d_{p-1} ... d_1 d_0)₅`. Pig `j` drinks from bucket `b` in round `r` exactly when digit `d_j = r`.\n\nIf `b` is poisonous, pig `j` dies in round `d_j` (or survives when the digit is 0) - the death pattern reads back the digits of `b`. So we need as many digits as the largest label, `1000 − 1 = 999`, has.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [{ kind: "vars", items: [{ name: "largest label", value: "999" }, { name: "base", value: "5" }] }],
        },
        {
          title: "999 // 5 = 199, remainder 4",
          body:
            "Peel the digits off from the right: `999 = 5 · 199 + 4`. The last digit is 4 and one pig is counted.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "999", op: "//", right: "5", result: "199" },
            { kind: "calc", label: "remainder", left: "999", op: "−", right: "995", result: "4" },
            { kind: "vars", items: [{ name: "digit₀", value: "4" }, { name: "pigs", value: "1" }] },
          ],
        },
        {
          title: "199 // 5 = 39, remainder 4",
          body: "`199 = 5 · 39 + 4` → digit 1 is 4, `pigs = 2`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "199", op: "//", right: "5", result: "39" },
            { kind: "calc", label: "remainder", left: "199", op: "−", right: "195", result: "4" },
            { kind: "vars", items: [{ name: "digit₁", value: "4" }, { name: "pigs", value: "2" }] },
          ],
        },
        {
          title: "39 // 5 = 7, remainder 4",
          body: "`39 = 5 · 7 + 4` → digit 2 is 4, `pigs = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "39", op: "//", right: "5", result: "7" },
            { kind: "calc", label: "remainder", left: "39", op: "−", right: "35", result: "4" },
            { kind: "vars", items: [{ name: "digit₂", value: "4" }, { name: "pigs", value: "3" }] },
          ],
        },
        {
          title: "7 // 5 = 1, remainder 2",
          body: "`7 = 5 · 1 + 2` → digit 3 is 2, `pigs = 4`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "7", op: "//", right: "5", result: "1" },
            { kind: "calc", label: "remainder", left: "7", op: "−", right: "5", result: "2" },
            { kind: "vars", items: [{ name: "digit₃", value: "2" }, { name: "pigs", value: "4" }] },
          ],
        },
        {
          title: "1 // 5 = 0, remainder 1",
          body: "`1 = 5 · 0 + 1` → digit 4 is 1, `pigs = 5`. Now `value = 0`, so the loop stops.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "1", op: "//", right: "5", result: "0" },
            { kind: "calc", label: "remainder", left: "1", op: "−", right: "0", result: "1" },
            { kind: "vars", items: [{ name: "digit₄", value: "1" }, { name: "pigs", value: "5", state: "found" }] },
          ],
        },
        {
          title: "The code is 12444₅",
          body:
            "Most significant first: `1 2 4 4 4`. Check by expanding: `1·625 + 2·125 + 4·25 + 4·5 + 4 = 625 + 250 + 100 + 20 + 4 = 999`.\n\nFour digits max out at `4444₅ = 624 < 999`, so five pigs are needed.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "digits of 999 (most significant first)",
              values: [1, 2, 4, 4, 4],
              indexLabels: ["5⁴", "5³", "5²", "5¹", "5⁰"],
            },
            { kind: "calc", left: "625 + 250", op: "+", right: "100 + 20 + 4", result: "999" },
          ],
        },
        {
          title: "Return 5",
          body:
            "Counting digits in base 5 gives the minimum pig count directly - the same O(log buckets) loop, read as a number system instead of a running product.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "5", sub: "999 = 12444₅ has 5 digits" }],
        },
      ],
    },
    {
      id: "log-ceil",
      name: "Logarithm",
      tagline: "Solve 5^p ≥ buckets for p with a logarithm: ceil(log(buckets) / log(5)).",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "base = minutes_to_test // minutes_to_die + 1",
        "p = log(buckets) / log(base)     # from base^p >= buckets",
        "return ceil(p)",
      ],
      code: `import math

def poor_pigs(buckets, minutes_to_die, minutes_to_test):
    base = minutes_to_test // minutes_to_die + 1
    # base**p >= buckets  <=>  p >= log(buckets) / log(base)
    return math.ceil(math.log(buckets) / math.log(base) - 1e-9)`,
      steps: [
        {
          title: "Rounds first: 60 // 15 = 4",
          body:
            "Before any logarithm, count the rounds and the outcomes: `rounds = 60 // 15 = 4` feedings, so each pig has `4 + 1 = 5` possible states.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "60", op: "//", right: "15", result: "4" },
            { kind: "calc", left: "4", op: "+", right: "1", result: "5" },
            { kind: "vars", items: [{ name: "base", value: "5" }] },
          ],
        },
        {
          title: "Need 5^p ≥ 1000",
          body:
            "`p` pigs cover `5^p` buckets, so we need the smallest integer `p` with `5^p ≥ 1000`.\n\n`log` is increasing, so it can be applied to both sides: `p · log 5 ≥ log 1000`, i.e. `p ≥ log 1000 / log 5`. Only now does the logarithm appear.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [{ kind: "vars", items: [{ name: "need", value: "5^p ≥ 1000" }, { name: "after log", value: "p ≥ log 1000 / log 5" }] }],
        },
        {
          title: "log 1000 = 3 · log 10",
          body: "`1000 = 10³` and `log 10 ≈ 2.302585`, so `log 1000 ≈ 3 × 2.302585 = 6.907755`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "3", op: "×", right: "2.302585", result: "6.907755" },
            { kind: "vars", items: [{ name: "log 1000", value: "≈ 6.9078" }] },
          ],
        },
        {
          title: "log 5 = log 10 − log 2",
          body: "`5 = 10 / 2`, so `log 5 = log 10 − log 2 ≈ 2.302585 − 0.693147 = 1.609438`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "2.302585", op: "−", right: "0.693147", result: "1.609438" },
            { kind: "vars", items: [{ name: "log 5", value: "≈ 1.6094" }] },
          ],
        },
        {
          title: "Divide: 6.9078 / 1.6094",
          body: "`p ≥ 6.907755 / 1.609438 ≈ 4.292` - the exponent must be at least 4.292.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [{ kind: "calc", left: "6.9078", op: "÷", right: "1.6094", result: "≈ 4.292" }],
        },
        {
          title: "Ceil: 4.292 → 5",
          body:
            "The smallest integer `p` with `p ≥ 4.292` is `ceil(4.292) = 5`.\n\nVerify against the powers: `5⁴ = 625 < 1000 ≤ 3125 = 5⁵`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "capacity = 5^pigs",
              values: [1, 5, 25, 125, 625, 3125],
              indexLabels: [0, 1, 2, 3, 4, 5],
              states: { 4: "compare", 5: "found" },
            },
            { kind: "vars", items: [{ name: "ceil(4.292)", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Return 5",
          body: "One division and one `ceil`: O(1) time, O(1) space. The loop approaches are the safe fallback when floating point misbehaves.",
          pseudoLine: 3,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "Careful with exact powers",
            text: "In doubles, log(125) / log(5) evaluates to 3.0000000000000004 - a plain ceil would answer 4 pigs for 125 buckets. The small 1e-9 subtraction in the code absorbs that noise.",
          },
          visual: [{ kind: "answer", label: "return", value: "5", sub: "O(1) time · O(1) space" }],
        },
      ],
    },
  ],
};
