import type { Lesson } from "../../lib/types";

export const monotonicArray: Lesson = {
  question: 896,
  statement:
    "An array is monotonic if it is monotone increasing (every `nums[i] <= nums[i+1]`) or monotone decreasing (every `nums[i] >= nums[i+1]`). Return `true` if `nums` is monotonic, otherwise return `false`.",
  example: {
    input: "nums = [1, 2, 2, 3]",
    output: "true",
    explanation: "1 ≤ 2 ≤ 2 ≤ 3, so the array is non-decreasing - monotone increasing.",
  },
  tags: ["Array"],
  approaches: [
    {
      id: "two-passes",
      name: "Two full checks",
      tagline: "Ask 'is it increasing?' and 'is it decreasing?' separately - one clean pass each.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "increasing = True",
        "for i in 0..n-2:",
        "    if nums[i] > nums[i+1]: increasing = False",
        "decreasing = True",
        "for i in 0..n-2:",
        "    if nums[i] < nums[i+1]: decreasing = False",
        "return increasing or decreasing",
      ],
      code: `def is_monotonic(nums):
    increasing = True
    for i in range(len(nums) - 1):
        if nums[i] > nums[i + 1]:
            increasing = False
    decreasing = True
    for i in range(len(nums) - 1):
        if nums[i] < nums[i + 1]:
            decreasing = False
    return increasing or decreasing`,
      steps: [
        {
          title: "Pass 1: assume non-decreasing",
          body:
            "A monotonic array is either non-decreasing (never goes down) or non-increasing (never goes up). The most literal solution tests the two properties with two independent passes, starting with non-decreasing.\n\n`increasing` starts `True` - a single adjacent drop will clear it.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2, 3] },
            {
              kind: "vars",
              items: [
                { name: "increasing", value: "True" },
                { name: "decreasing", value: "?" },
              ],
            },
          ],
        },
        {
          title: "i = 0: is 1 > 2?",
          body:
            "The only way to break non-decreasing is `nums[i] > nums[i+1]` - a drop. Check the first pair.\n\nCompute the comparison before touching the flag: `1 > 2` is false.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "1", op: ">", right: "2", result: "False" },
          ],
        },
        {
          title: "No drop → flag survives",
          body:
            "The comparison was false, so `increasing` stays `True` and the scan moves on to `i = 1`.\n\nOn this array every pair passes the same test - the flag is only ever cleared by a real drop.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "increasing", value: "True" }] },
          ],
        },
        {
          title: "i = 1: is 2 > 2?",
          body:
            "Equal neighbours are allowed: non-decreasing means `<=`, not `<`.\n\n`2 > 2` is false, so again nothing changes.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "2", op: ">", right: "2", result: "False" },
          ],
        },
        {
          title: "i = 2: is 2 > 3?",
          body:
            "Last pair of the first pass: `2 > 3` is false.\n\nNo drop anywhere, so pass 1 ends with `increasing = True`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "2", op: ">", right: "3", result: "False" },
            { kind: "vars", items: [{ name: "increasing", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Pass 2: assume non-increasing",
          body:
            "Now the opposite hypothesis, from scratch: `decreasing` starts `True` and any **rise** (`nums[i] < nums[i+1]`) will clear it.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2, 3] },
            {
              kind: "vars",
              items: [
                { name: "increasing", value: "True" },
                { name: "decreasing", value: "True" },
              ],
            },
          ],
        },
        {
          title: "i = 0: is 1 < 2?",
          body:
            "First pair again, but now we look for a rise: `1 < 2`.\n\nCompute it: `1 < 2` is true.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "1", op: "<", right: "2", result: "True" },
          ],
        },
        {
          title: "A rise → decreasing = False",
          body:
            "The rise is real, so the non-increasing hypothesis dies: `decreasing` becomes `False`.\n\nOne counterexample is enough - the second pass can never set it back to `True`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "increasing", value: "True" },
                { name: "decreasing", value: "False", state: "found" },
              ],
            },
          ],
        },
        {
          title: "The rest cannot revive it",
          body:
            "At `i = 1`, `2 < 2` is false. At `i = 2`, `2 < 3` is true - but `decreasing` is already `False`.\n\nFinal flags: `increasing = True`, `decreasing = False`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3],
              states: { 0: "out", 1: "visited", 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "2", op: "<", right: "3", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "increasing", value: "True" },
                { name: "decreasing", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Return True or False",
          body:
            "`increasing or decreasing` = `True or False` = `True`: the array is monotonic because it never decreases.\n\nTwo clean passes, no shared state - correct, but we walked the array twice for one answer.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "non-decreasing · [1, 2, 2, 3] is monotonic" },
          ],
        },
      ],
    },
    {
      id: "flag-scan",
      name: "Flag scan",
      tagline: "One pass, two flags: a rise sets inc, a fall sets dec. Both set means not monotonic.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "inc, dec = False, False",
        "for i in 0..n-2:",
        "    if nums[i] < nums[i+1]: inc = True",
        "    elif nums[i] > nums[i+1]: dec = True",
        "return not inc or not dec",
      ],
      code: `def is_monotonic(nums):
    inc, dec = False, False
    for i in range(len(nums) - 1):
        if nums[i] < nums[i + 1]:
            inc = True
        elif nums[i] > nums[i + 1]:
            dec = True
    return not inc or not dec`,
      steps: [
        {
          title: "Two flags, one pass",
          body:
            "Instead of two hypotheses tested separately, watch both at once: `inc` turns on at any rise, `dec` at any fall.\n\nIf both end up `True`, the array went up *and* down - it cannot be monotonic. Equal neighbours touch neither flag.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2, 3] },
            {
              kind: "vars",
              items: [
                { name: "inc", value: "False" },
                { name: "dec", value: "False" },
              ],
            },
          ],
        },
        {
          title: "i = 0: is 1 < 2?",
          body:
            "Per pair, the first test is for a rise: `nums[i] < nums[i+1]`.\n\n`1 < 2` is true - but don't update anything yet, just read the result.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "1", op: "<", right: "2", result: "True" },
          ],
        },
        {
          title: "Rise → inc = True",
          body:
            "The comparison was true, so `inc` is set. `dec` is untouched - it only reacts to falls.\n\nThe pair is done; move to `i = 1`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "inc", value: "True", state: "found" },
                { name: "dec", value: "False" },
              ],
            },
          ],
        },
        {
          title: "i = 1: is 2 < 2?",
          body:
            "Next pair: `2 < 2` is false, so the `if` branch is skipped.\n\nThat sends us to the `elif` - maybe it is a fall instead?",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "2", op: "<", right: "2", result: "False" },
          ],
        },
        {
          title: "elif: is 2 > 2?",
          body:
            "`2 > 2` is also false: equal values are neither a rise nor a fall.\n\nBoth flags stay exactly as they were - this is why flat stretches are harmless.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "2", op: ">", right: "2", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "inc", value: "True" },
                { name: "dec", value: "False" },
              ],
            },
          ],
        },
        {
          title: "i = 2: is 2 < 3?",
          body:
            "Last pair: `2 < 3` is true - another rise.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "2", op: "<", right: "3", result: "True" },
          ],
        },
        {
          title: "inc is already True",
          body:
            "The assignment `inc = True` runs again, but the value does not change.\n\nAfter the loop: `inc = True` (saw a rise), `dec = False` (never saw a fall).",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "inc", value: "True", state: "found" },
                { name: "dec", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Both flags → not monotonic",
          body:
            "Try `nums = [1, 3, 2]`: the rise 1 → 3 sets `inc`, the fall 3 → 2 sets `dec`. Both `True` means the array changed direction - not monotonic, and the final expression is `False`.\n\nFor `[1, 2, 2, 3]` only `inc` was ever set.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums (counterexample)",
              values: [1, 3, 2],
              states: { 0: "visited", 1: "visited", 2: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "inc", value: "True" },
                { name: "dec", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return not inc or not dec",
          body:
            "`not inc or not dec` = `not True or not False` = `False or True` = `True`.\n\nOne pass, two booleans, O(1) extra space - this is the reference solution.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "one pass · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "direction-lock",
      name: "Direction lock + early exit",
      tagline: "Commit to the first direction you see, then bail out at the first pair that contradicts it.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "direction = 0                    # 0 = unknown",
        "for i in 0..n-2:",
        "    if direction == 0 and nums[i] != nums[i+1]:",
        "        direction = 1 if nums[i+1] > nums[i] else -1",
        "    if direction == 1 and nums[i] > nums[i+1]: return False",
        "    if direction == -1 and nums[i] < nums[i+1]: return False",
        "return True",
      ],
      code: `def is_monotonic(nums):
    direction = 0
    for i in range(len(nums) - 1):
        if direction == 0 and nums[i] != nums[i + 1]:
            direction = 1 if nums[i + 1] > nums[i] else -1
        if direction == 1 and nums[i] > nums[i + 1]:
            return False
        if direction == -1 and nums[i] < nums[i + 1]:
            return False
    return True`,
      steps: [
        {
          title: "Direction unknown",
          body:
            "The flag scan keeps two hypotheses alive the whole time. A sharper idea: as soon as the array reveals its direction, **lock it in** and reject any pair that contradicts it - stopping at the first violation.\n\n`direction = 0` means 'not decided yet'.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "nums", values: [1, 2, 2, 3] },
            { kind: "vars", items: [{ name: "direction", value: "0 (unknown)" }] },
          ],
        },
        {
          title: "i = 0: 1 vs 2 differ",
          body:
            "The lock only happens on the first *unequal* pair. Compute the difference: `nums[i+1] - nums[i] = 2 - 1 = 1`.\n\nA positive difference means the array is rising.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "nums[i+1] − nums[i]", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "Lock direction = 1",
          body:
            "Store the sign: `direction = 1`. From now on the array may only stay flat or rise - any drop returns `False` immediately.\n\nThis is the whole advantage over the flag scan: one direction, one test per pair.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "direction", value: "1 (rising)", state: "found" }] },
          ],
        },
        {
          title: "Drop check: 1 > 2",
          body:
            "The violation test for a rising direction is `nums[i] > nums[i+1]`. It runs right after locking, on the same pair.\n\n`1 > 2` is false - no violation, continue.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "1", op: ">", right: "2", result: "False" },
          ],
        },
        {
          title: "Flat pair: 2, 2",
          body:
            "Equal values never contradict a direction, and `2 > 2` is false anyway.\n\nThe direction stays 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "2", op: ">", right: "2", result: "False" },
            { kind: "vars", items: [{ name: "direction", value: "1 (rising)" }] },
          ],
        },
        {
          title: "Drop check: 2 > 3",
          body:
            "Last pair: `2 > 3` is false.\n\nThe loop ends without a single violation, so the array is monotonic.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3],
              states: { 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "2", op: ">", right: "3", result: "False" },
          ],
        },
        {
          title: "A violation stops everything",
          body:
            "On `[1, 3, 2]` the direction locks to rising at 1 → 3. The next pair computes `3 > 2` = true, and the function returns `False` on the spot - pairs after it are never read.\n\nBest case (an early violation) this is O(1); worst case still O(n).",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums (counterexample)",
              values: [1, 3, 2],
              states: { 0: "visited", 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "3", op: ">", right: "2", result: "True" },
            { kind: "vars", items: [{ name: "direction", value: "1 (rising)" }] },
          ],
        },
        {
          title: "Return True",
          body:
            "For `[1, 2, 2, 3]` no pair ever contradicted the rising direction, so the answer is `True`.\n\nOne direction lock, one comparison per pair, and an early exit when it breaks.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [1, 2, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "direction locked to rising · early exit on violation" },
          ],
        },
      ],
    },
  ],
};
