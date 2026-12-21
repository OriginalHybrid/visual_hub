import type { Lesson } from "../../lib/types";

export const missingRanges: Lesson = {
  question: 163,
  statement:
    "You are given an inclusive range `[lower, upper]` and a sorted, unique integer array `nums` whose elements all lie inside it. A number is missing when it is in `[lower, upper]` but not in `nums`. Return the shortest sorted list of ranges that covers exactly the missing numbers - `\"a\"` for a single number, `\"a->b\"` for a run.",
  example: {
    input: "nums = [0, 1, 3, 50, 75], lower = 0, upper = 99",
    output: '["2", "4->49", "51->74", "76->99"]',
    explanation:
      "Every number in [0, 99] except 0, 1, 3, 50 and 75 is missing; consecutive missing numbers are merged into one range.",
  },
  tags: ["Array", "Two Pointers"],
  approaches: [
    {
      id: "walk-every-integer",
      name: "Walk every integer",
      tagline: "Mark what exists, then visit each number from lower to upper and collect missing runs.",
      time: "O(upper - lower + 1)",
      space: "O(n)",
      pseudocode: [
        "present = set(nums)",
        "x = lower, result = []",
        "while x <= upper:",
        "    if x in present: x += 1; continue",
        "    start = x",
        "    while x <= upper and x not in present: x += 1",
        "    append format(start, x - 1)",
        "return result",
      ],
      code: `def find_missing_ranges(nums, lower, upper):
    present = set(nums)
    result = []
    x = lower
    while x <= upper:
        if x in present:
            x += 1
            continue
        start = x
        while x <= upper and x not in present:
            x += 1
        end = x - 1
        result.append(str(start) if start == end else f"{start}->{end}")
    return result`,
      steps: [
        {
          title: "Walk every integer from lower",
          body:
            "The most literal solution: collect the existing numbers in a set, then visit every integer from `lower` to `upper`, grouping consecutive missing ones into runs.\n\n`present = {0, 1, 3, 50, 75}`, `x = 0`, `result = []`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "present",
              entries: [
                { key: "0", value: "✓" },
                { key: "1", value: "✓" },
                { key: "3", value: "✓" },
                { key: "50", value: "✓" },
                { key: "75", value: "✓" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "x", value: "0" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "x = 0 and 1 exist → x = 2",
          body:
            "`0 in present` and `1 in present` are both True, so each is skipped with `x += 1` and `continue`. The walk lands on `x = 2`, the first number that is not in the set.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "present",
              entries: [
                { key: "0", value: "✓", state: "found" },
                { key: "1", value: "✓", state: "found" },
                { key: "3", value: "✓" },
                { key: "50", value: "✓" },
                { key: "75", value: "✓" },
              ],
            },
            { kind: "vars", items: [{ name: "x", value: "2", state: "active" }] },
          ],
        },
        {
          title: "x = 2 is missing → run [2, 2]",
          body:
            "`2` is not in `present`, so `start = 2`. The inner loop then advances `x` while numbers stay missing: `2` is missing, `3` is present - so the run ends just before 3.\n\n`end = x - 1 = 3 - 1 = 2`. Since `start == end`, the range prints as just `2`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 3, 50, 75],
              states: { 1: "visited", 2: "active" },
              connectors: [{ from: 1, to: 2, label: "missing 2", tone: "amber" }],
            },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "start = end", value: "2", state: "found" },
                { name: "push", value: '"2"' },
                { name: "result", value: '["2"]' },
              ],
            },
          ],
        },
        {
          title: "Next run: 4 through 49",
          body:
            "`x` reached 3, which is present, so it is skipped and the walk resumes at 4. From 4 on, every number is missing until 50.\n\n`end = 50 - 1 = 49`. Now `start != end`, so the range is printed with an arrow: `4->49`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 3, 50, 75],
              states: { 2: "visited", 3: "active" },
              connectors: [{ from: 2, to: 3, label: "4..49", tone: "amber" }],
            },
            { kind: "calc", left: "50", op: "−", right: "1", result: "49" },
            {
              kind: "vars",
              items: [
                { name: "start", value: "4" },
                { name: "end", value: "49" },
                { name: "push", value: '"4->49"' },
                { name: "result", value: '["2", "4->49"]' },
              ],
            },
          ],
        },
        {
          title: "Next run: 51 through 74",
          body:
            "Skip 50, then the gap runs from 51 up to 75: `end = 75 - 1 = 74`, pushed as `51->74`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 3, 50, 75],
              states: { 3: "visited", 4: "active" },
              connectors: [{ from: 3, to: 4, label: "51..74", tone: "amber" }],
            },
            { kind: "calc", left: "75", op: "−", right: "1", result: "74" },
            {
              kind: "vars",
              items: [
                { name: "start", value: "51" },
                { name: "end", value: "74" },
                { name: "push", value: '"51->74"' },
                { name: "result", value: '["2", "4->49", "51->74"]' },
              ],
            },
          ],
        },
        {
          title: "Final run: 76 through 99",
          body:
            "After skipping 75, every remaining number is missing: the inner loop stops only when `x` passes `upper`, at `x = 100`.\n\n`end = 100 - 1 = 99`, pushed as `76->99`. The outer loop then ends too.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 3, 50, 75],
              states: { 4: "active" },
              caption: "nothing exists after 75, so x runs to upper = 99 and then to 100",
            },
            { kind: "calc", left: "100", op: "−", right: "1", result: "99" },
            {
              kind: "vars",
              items: [
                { name: "start", value: "76" },
                { name: "end", value: "99" },
                { name: "push", value: '"76->99"' },
                { name: "result", value: '["2", "4->49", "51->74", "76->99"]' },
              ],
            },
          ],
        },
        {
          title: "Return the four ranges",
          body:
            "Every integer in `[0, 99]` was visited exactly once, so the cost is O(upper - lower + 1) - the next approaches skip the empty stretches entirely.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "answer", label: "return", value: '["2", "4->49", "51->74", "76->99"]', sub: "O(upper − lower + 1) time" },
          ],
        },
      ],
    },
    {
      id: "next-expected",
      name: "Track the next expected number",
      tagline: "Jump from one existing number to the next: everything from start up to num - 1 is missing.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "result = [], start = lower",
        "for num in nums:",
        "    if num > start:",
        "        append fmt(start, num - 1)",
        "    start = num + 1",
        "if start <= upper:",
        "    append fmt(start, upper)",
        "return result",
      ],
      code: `def find_missing_ranges(nums, lower, upper):
    def fmt(a, b):
        return str(a) if a == b else f"{a}->{b}"
    result = []
    start = lower
    for num in nums:
        if num > start:
            result.append(fmt(start, num - 1))
        start = num + 1
    if start <= upper:
        result.append(fmt(start, upper))
    return result`,
      steps: [
        {
          title: "start = the first number that may be missing",
          body:
            "Instead of walking every integer, jump from one existing number to the next. Keep `start`, the smallest number not yet covered by `nums`.\n\n`start = lower = 0`. The helper `fmt(a, b)` prints `a` alone when `a == b`, otherwise `a->b`.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 3, 50, 75],
              states: { 0: "active" },
              pointers: [{ name: "num", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "0" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "num = 0: 0 > 0 is False",
          body:
            "If `num == start`, the number exists - nothing is missing before it. `0 > 0` is False, so no range is emitted and `start` moves past it: `start = num + 1 = 1`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 3, 50, 75],
              states: { 0: "active" },
              pointers: [{ name: "num", index: 0 }],
            },
            { kind: "calc", left: "num = 0", op: ">", right: "start = 0", result: "False" },
            { kind: "vars", items: [{ name: "start", value: "1", state: "active" }] },
          ],
        },
        {
          title: "num = 1: 1 > 1 is False",
          body: "Same story - 1 is present, so `start` advances to 2. Still no range.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 3, 50, 75],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "num", index: 1 }],
            },
            { kind: "calc", left: "num = 1", op: ">", right: "start = 1", result: "False" },
            { kind: "vars", items: [{ name: "start", value: "2", state: "active" }] },
          ],
        },
        {
          title: "num = 3: 3 > 2 is True",
          body:
            "Now the current number jumps past `start`. Compute the end of the missing run first: `num - 1 = 3 - 1 = 2`.\n\nThe run is `[2, 2]` - one missing number.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 3, 50, 75],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "num", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "missing", tone: "amber" }],
            },
            { kind: "calc", left: "num = 3", op: ">", right: "start = 2", result: "True" },
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
          ],
        },
        {
          title: "Push \"2\", then start = 4",
          body:
            "`fmt(2, 2)` sees equal ends and returns `2`. Then `start = num + 1 = 4` - the next number that could be missing.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 3, 50, 75],
              states: { 2: "visited" },
              pointers: [{ name: "num", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "push", value: '"2"', state: "found" },
                { name: "result", value: '["2"]' },
                { name: "start", value: "4" },
              ],
            },
          ],
        },
        {
          title: "num = 50: 50 > 4 is True",
          body:
            "A big jump: `50 > 4` is True, so everything from 4 to `50 - 1 = 49` is missing.\n\n`fmt(4, 49)` returns `4->49`, and `start` becomes 51.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 3, 50, 75],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "num", index: 3 }],
              connectors: [{ from: 2, to: 3, label: "4..49", tone: "amber" }],
            },
            { kind: "calc", left: "num = 50", op: ">", right: "start = 4", result: "True" },
            { kind: "calc", left: "50", op: "−", right: "1", result: "49" },
            {
              kind: "vars",
              items: [
                { name: "push", value: '"4->49"', state: "found" },
                { name: "start", value: "51" },
              ],
            },
          ],
        },
        {
          title: "num = 75: 75 > 51 is True",
          body:
            "`75 > 51` is True and `75 - 1 = 74`, so the run `51->74` is pushed and `start` becomes 76.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 3, 50, 75],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "num", index: 4 }],
              connectors: [{ from: 3, to: 4, label: "51..74", tone: "amber" }],
            },
            { kind: "calc", left: "num = 75", op: ">", right: "start = 51", result: "True" },
            { kind: "calc", left: "75", op: "−", right: "1", result: "74" },
            {
              kind: "vars",
              items: [
                { name: "push", value: '"51->74"', state: "found" },
                { name: "start", value: "76" },
              ],
            },
          ],
        },
        {
          title: "Tail: start = 76 ≤ upper = 99",
          body:
            "The loop is over, but numbers after the last element may still be missing: `start = 76 ≤ upper = 99` is True.\n\nPush `fmt(76, 99) = 76->99`. If `start` had passed `upper`, this branch would be skipped.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 3, 50, 75],
              states: { 4: "visited" },
              caption: "no numbers left to scan - only the tail remains",
            },
            { kind: "calc", left: "start = 76", op: "≤", right: "upper = 99", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "push", value: '"76->99"', state: "found" },
                { name: "result", value: '["2", "4->49", "51->74", "76->99"]' },
              ],
            },
          ],
        },
        {
          title: "Return the four ranges",
          body:
            "Each element of `nums` is read once, so the cost is O(n) - independent of how wide `[lower, upper]` is.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: '["2", "4->49", "51->74", "76->99"]', sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
    {
      id: "sentinel-pass",
      name: "Sentinel pass",
      tagline: "Bracket the data with lower - 1 and upper + 1, then every gap is just a difference.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "result = []",
        "pre = lower - 1",
        "for cur in nums + [upper + 1]:",
        "    if cur - pre >= 2:",
        "        append fmt(pre + 1, cur - 1)",
        "    pre = cur",
        "return result",
      ],
      code: `def find_missing_ranges(nums, lower, upper):
    def fmt(a, b):
        return str(a) if a == b else f"{a}->{b}"
    result = []
    pre = lower - 1
    for cur in nums + [upper + 1]:
        if cur - pre >= 2:
            result.append(fmt(pre + 1, cur - 1))
        pre = cur
    return result`,
      steps: [
        {
          title: "Pretend lower - 1 and upper + 1 exist",
          body:
            "Add two virtual numbers around the range: `pre = lower - 1 = -1` before it and `upper + 1 = 100` after it. Now every real gap in the data is simply the distance between consecutive values.\n\n`cur` walks over `nums` and then over the sentinel 100.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 3, 50, 75],
              states: { 0: "active" },
              pointers: [{ name: "cur", index: 0 }],
              caption: "cur visits these, then the virtual 100",
            },
            {
              kind: "vars",
              items: [
                { name: "pre", value: "-1" },
                { name: "sentinel", value: "100" },
                { name: "result", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "cur = 0: gap = 0 - (-1) = 1",
          body:
            "Compute the distance first: `0 - (-1) = 1`. A gap of 1 means the two values are adjacent - no integer fits between them, so nothing is missing.\n\nAdvance: `pre = 0`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 3, 50, 75],
              states: { 0: "active" },
              pointers: [{ name: "cur", index: 0 }],
            },
            { kind: "calc", left: "cur = 0", op: "−", right: "pre = -1", result: "1" },
            { kind: "vars", items: [{ name: "pre", value: "0", state: "active" }] },
          ],
        },
        {
          title: "cur = 1: gap = 1 - 0 = 1",
          body: "Again `1 - 0 = 1` - adjacent values, no missing number. `pre` becomes 1.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 3, 50, 75],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "cur", index: 1 }],
            },
            { kind: "calc", left: "cur = 1", op: "−", right: "pre = 0", result: "1" },
            { kind: "vars", items: [{ name: "pre", value: "1", state: "active" }] },
          ],
        },
        {
          title: "cur = 3: gap = 3 - 1 = 2",
          body:
            "`3 - 1 = 2` - a gap of 2 means exactly one integer fits between: `[pre + 1, cur - 1] = [2, 2]`.\n\n`fmt` sees equal ends and pushes `2`. Then `pre = 3`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 3, 50, 75],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "cur", index: 2 }],
              connectors: [{ from: 1, to: 2, label: "[2, 2]", tone: "amber" }],
            },
            { kind: "calc", left: "cur = 3", op: "−", right: "pre = 1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "range", value: "[2, 2]", state: "found" },
                { name: "push", value: '"2"' },
                { name: "pre", value: "3" },
              ],
            },
          ],
        },
        {
          title: "cur = 50: gap = 50 - 3 = 47",
          body:
            "A big jump: `50 - 3 = 47`. The missing run is `[pre + 1, cur - 1] = [4, 49]` - that is 47 - 1 = 46 numbers.\n\n`fmt(4, 49)` returns `4->49`; then `pre = 50`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 3, 50, 75],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "cur", index: 3 }],
              connectors: [{ from: 2, to: 3, label: "[4, 49]", tone: "amber" }],
            },
            { kind: "calc", left: "cur = 50", op: "−", right: "pre = 3", result: "47" },
            {
              kind: "vars",
              items: [
                { name: "range", value: "[4, 49]", state: "found" },
                { name: "push", value: '"4->49"' },
                { name: "pre", value: "50" },
              ],
            },
          ],
        },
        {
          title: "cur = 75: gap = 75 - 50 = 25",
          body:
            "`75 - 50 = 25`, so `[51, 74]` is missing and `51->74` is pushed. `pre` becomes 75.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 3, 50, 75],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "cur", index: 4 }],
              connectors: [{ from: 3, to: 4, label: "[51, 74]", tone: "amber" }],
            },
            { kind: "calc", left: "cur = 75", op: "−", right: "pre = 50", result: "25" },
            {
              kind: "vars",
              items: [
                { name: "range", value: "[51, 74]", state: "found" },
                { name: "push", value: '"51->74"' },
                { name: "pre", value: "75" },
              ],
            },
          ],
        },
        {
          title: "cur = 100: gap = 100 - 75 = 25",
          body:
            "The sentinel `100 = upper + 1` handles the tail: `100 - 75 = 25`, so `[76, 99]` is missing and `76->99` is pushed.\n\n`pre` becomes 100 and the loop ends.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [0, 1, 3, 50, 75],
              states: { 4: "visited" },
              caption: "cur = 100 is the virtual sentinel after the last real number",
            },
            { kind: "calc", left: "cur = 100", op: "−", right: "pre = 75", result: "25" },
            {
              kind: "vars",
              items: [
                { name: "range", value: "[76, 99]", state: "found" },
                { name: "push", value: '"76->99"' },
                { name: "pre", value: "100" },
              ],
            },
          ],
        },
        {
          title: "Return the four ranges",
          body:
            "Every number is visited once and the sentinels removed all edge cases - O(n) time, O(1) space beyond the output.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: '["2", "4->49", "51->74", "76->99"]', sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
