import type { Lesson } from "../../lib/types";

export const bulbSwitcherIv: Lesson = {
  question: 1529,
  statement:
    "There is a row of `n` bulbs, all off at first. A flip at bulb `i` toggles bulb `i` and every bulb to its right. Given the target state as a string `target` of `0`s and `1`s, return the minimum number of flips needed to reach it.",
  example: {
    input: 'target = "10111"',
    output: "3",
    explanation: "Flip at 0 → 11111, flip at 1 → 10000, flip at 2 → 10111.",
  },
  tags: ["String", "Greedy"],
  approaches: [
    {
      id: "simulate-flips",
      name: "Simulate the flips",
      tagline: "Keep the bulbs in a list and flip the whole suffix whenever the current bulb is wrong.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        'bulbs = ["0"] * n',
        "flips = 0",
        "for i in range(n):",
        "    if bulbs[i] != target[i]:",
        "        flips += 1",
        "        for j in range(i, n):",
        "            bulbs[j] = flip(bulbs[j])",
        "return flips",
      ],
      code: `def min_flips(target):
    bulbs = ["0"] * len(target)
    flips = 0
    for i in range(len(target)):
        if bulbs[i] != target[i]:
            flips += 1
            for j in range(i, len(target)):
                bulbs[j] = "1" if bulbs[j] == "0" else "0"
    return flips`,
      steps: [
        {
          title: "Start with every bulb off",
          body:
            "A flip is a real physical operation: it changes bulb `i` **and** every bulb to its right. The most literal solution keeps the current bulbs in a list and performs exactly that.\n\nAll five bulbs start at `0`, and `i` starts at the left edge.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["1", "0", "1", "1", "1"] },
            { kind: "array", label: "bulbs", values: ["0", "0", "0", "0", "0"], pointers: [{ name: "i", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "flips", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: bulb 0 is wrong",
          body:
            "Compare the current bulb with what the target wants at position 0: `bulbs[0] = '0'` but `target[0] = '1'`.\n\nThey differ, so this bulb must be flipped.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["1", "0", "1", "1", "1"], states: { 0: "active" } },
            { kind: "array", label: "bulbs", values: ["0", "0", "0", "0", "0"], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "calc", label: "bulbs[0] vs target[0]", left: "'0'", op: "≠", right: "'1'", result: "True", verdictText: "differ → flip" },
          ],
        },
        {
          title: "Flip suffix 0..4 → all on",
          body:
            "`flips` becomes 1, then the inner loop toggles every bulb from `i = 0` to the end. Five zeros become five ones.\n\nThe window shows exactly the suffix that was flipped.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["1", "0", "1", "1", "1"], states: { 0: "found" } },
            {
              kind: "array",
              label: "bulbs",
              values: ["1", "1", "1", "1", "1"],
              window: { from: 0, to: 4 },
              states: { 0: "active", 1: "active", 2: "active", 3: "active", 4: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "flips", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 1: bulb 1 is wrong",
          body:
            "Bulb 1 is now on (`1`) but the target wants `0` there.\n\nAgain a mismatch, so a second flip is needed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["1", "0", "1", "1", "1"], states: { 0: "found", 1: "active" } },
            { kind: "array", label: "bulbs", values: ["1", "1", "1", "1", "1"], states: { 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "calc", label: "bulbs[1] vs target[1]", left: "'1'", op: "≠", right: "'0'", result: "True", verdictText: "differ → flip" },
          ],
        },
        {
          title: "Flip suffix 1..4",
          body:
            "`flips = 2`, and bulbs 1-4 toggle: `1111` → `0000`. Bulb 0 is outside the suffix, so it keeps its value.\n\nAfter the flip the row reads `10000`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["1", "0", "1", "1", "1"], states: { 0: "found", 1: "found" } },
            {
              kind: "array",
              label: "bulbs",
              values: ["1", "0", "0", "0", "0"],
              window: { from: 1, to: 4 },
              states: { 0: "found", 1: "active", 2: "active", 3: "active", 4: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "flips", value: "2", state: "new" }] },
          ],
        },
        {
          title: "i = 2: bulb 2 is wrong",
          body:
            "Bulb 2 is off but the target wants it on: `'0' ≠ '1'`.\n\nOne more flip is forced.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["1", "0", "1", "1", "1"], states: { 0: "found", 1: "found", 2: "active" } },
            { kind: "array", label: "bulbs", values: ["1", "0", "0", "0", "0"], states: { 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "calc", label: "bulbs[2] vs target[2]", left: "'0'", op: "≠", right: "'1'", result: "True", verdictText: "differ → flip" },
          ],
        },
        {
          title: "Flip suffix 2..4 → target reached",
          body:
            "`flips = 3` and bulbs 2-4 toggle to `111`. The row is now `10111`, exactly the target.\n\nPosition 0 and position 1 were correct when we passed them, and nothing to their right can ever change them again - flips only affect suffixes starting at or after the pointer.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["1", "0", "1", "1", "1"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "array",
              label: "bulbs",
              values: ["1", "0", "1", "1", "1"],
              window: { from: 2, to: 4 },
              states: { 0: "found", 1: "found", 2: "active", 3: "active", 4: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "flips", value: "3", state: "new" }] },
          ],
        },
        {
          title: "i = 3, 4: already correct",
          body:
            "For the last two positions `bulbs[i] == target[i]`, so the `if` is False and no flip happens.\n\nThe greedy choice was safe: once position `i` matches, later flips start at `i+1` or beyond and cannot disturb it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["1", "0", "1", "1", "1"], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" } },
            { kind: "array", label: "bulbs", values: ["1", "0", "1", "1", "1"], states: { 3: "compare", 4: "compare" }, pointers: [{ name: "i", index: 4 }], caption: "i = 3 and i = 4: bulbs already equal target" },
            { kind: "vars", items: [{ name: "flips", value: "3" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "The loop ends and `flips` is returned: `3` flips are enough for `10111`.\n\nBut the inner toggle loop can touch O(n) bulbs per flip, so this simulation is O(n²) - the next approach removes the inner loop.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "bulbs", values: ["1", "0", "1", "1", "1"], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" } },
            { kind: "answer", label: "return", value: "3", sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "track-parity",
      name: "Track the flip parity",
      tagline: "Every flip toggles all remaining bulbs together, so one bit describes the whole suffix.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "flips = 0",
        "parity = 0                  # current bulb state: 0 off, 1 on",
        "for i, want in enumerate(target):",
        "    state = str(parity)",
        "    if state != want:",
        "        flips += 1",
        "        parity ^= 1",
        "return flips",
      ],
      code: `def min_flips(target):
    flips = 0
    parity = 0
    for i, want in enumerate(target):
        state = str(parity)
        if state != want:
            flips += 1
            parity ^= 1
    return flips`,
      steps: [
        {
          title: "One bit for the whole suffix",
          body:
            "Instead of toggling every bulb, notice that bulbs `i..n-1` have all been toggled by exactly the same flips, so they always share one state. Call it `parity`: 0 means off, 1 means on.\n\nInitially `parity = 0` - everything is off.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["1", "0", "1", "1", "1"] },
            { kind: "array", label: "bulbs (implied)", values: ["0", "0", "0", "0", "0"], pointers: [{ name: "i", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "flips", value: "0" },
                { name: "parity", value: "0" },
              ],
            },
          ],
        },
        {
          title: "i = 0: state 0, want 1",
          body:
            "The current bulb state is just `str(parity) = '0'`. Compare it with `target[0] = '1'`.\n\nThey differ, so the bulb must change.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["1", "0", "1", "1", "1"], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "bulbs (implied)", values: ["0", "0", "0", "0", "0"], states: { 0: "active" } },
            { kind: "calc", label: "state vs want", left: "'0'", op: "≠", right: "'1'", result: "True", verdictText: "differ → flip" },
          ],
        },
        {
          title: "Flip: parity 0 → 1",
          body:
            "`flips = 1` and `parity ^= 1` flips the bit to 1. In the real room this one flip toggled bulbs 0-4, which is why the whole row is now on.\n\nNo loop over bulbs was needed - the suffix is flipped lazily.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["1", "0", "1", "1", "1"], states: { 0: "found" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "bulbs (implied)", values: ["1", "1", "1", "1", "1"], states: { 0: "found", 1: "active", 2: "active", 3: "active", 4: "active" } },
            {
              kind: "vars",
              items: [
                { name: "flips", value: "1", state: "new" },
                { name: "parity", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1: state 1, want 0",
          body:
            "`parity` is still 1, so bulb 1 is on - but the target wants `0` there.\n\nAnother forced flip.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["1", "0", "1", "1", "1"], states: { 0: "found", 1: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "bulbs (implied)", values: ["1", "1", "1", "1", "1"], states: { 1: "active" } },
            { kind: "calc", label: "state vs want", left: "'1'", op: "≠", right: "'0'", result: "True", verdictText: "differ → flip" },
          ],
        },
        {
          title: "Flip: parity 1 → 0",
          body:
            "`flips = 2`, `parity = 0`. Bulbs 1-4 are now off while bulb 0 stays on: the row reads `10000`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["1", "0", "1", "1", "1"], states: { 0: "found", 1: "found" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "array", label: "bulbs (implied)", values: ["1", "0", "0", "0", "0"], states: { 1: "found", 2: "active", 3: "active", 4: "active" } },
            {
              kind: "vars",
              items: [
                { name: "flips", value: "2", state: "new" },
                { name: "parity", value: "0", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 2: state 0, want 1",
          body:
            "Bulb 2 is off, the target wants it on → flip again.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["1", "0", "1", "1", "1"], states: { 0: "found", 1: "found", 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "array", label: "bulbs (implied)", values: ["1", "0", "0", "0", "0"], states: { 2: "active" } },
            { kind: "calc", label: "state vs want", left: "'0'", op: "≠", right: "'1'", result: "True", verdictText: "differ → flip" },
          ],
        },
        {
          title: "Flip: parity 0 → 1",
          body:
            "`flips = 3`, `parity = 1`. The implied row is `10111` - exactly the target.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["1", "0", "1", "1", "1"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "bulbs (implied)",
              values: ["1", "0", "1", "1", "1"],
              states: { 2: "found", 3: "active", 4: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "flips", value: "3", state: "new" },
                { name: "parity", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 3, 4: no more flips",
          body:
            "For both remaining positions `state` is `'1'` and `want` is `'1'`, so the `if` is skipped and `parity` stays 1.\n\nThe lazy version never loops over bulbs, so it is O(n) time and O(1) space.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["1", "0", "1", "1", "1"], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" }, pointers: [{ name: "i", index: 4 }] },
            { kind: "array", label: "bulbs (implied)", values: ["1", "0", "1", "1", "1"], states: { 3: "compare", 4: "compare" } },
            { kind: "calc", label: "state vs want at i = 4", left: "'1'", op: "==", right: "'1'", result: "True", verdict: "match", verdictText: "no flip needed" },
          ],
        },
        {
          title: "Return 3",
          body:
            "`flips = 3` is returned. Each position was examined once and the suffix work was replaced by a single XOR.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "bulbs (implied)", values: ["1", "0", "1", "1", "1"], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" } },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "count-transitions",
      name: "Count the transitions",
      tagline: "Every flip is forced where the target changes value - just count those boundaries.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "flips = 0",
        'prev = "0"                # state before the first bulb',
        "for c in target:",
        "    if c != prev:",
        "        flips += 1        # a new run starts: one flip is forced",
        "        prev = c",
        "return flips",
      ],
      code: `def min_flips(target):
    flips = 0
    prev = "0"
    for c in target:
        if c != prev:
            flips += 1
            prev = c
    return flips`,
      steps: [
        {
          title: "Walk the target left to right",
          body:
            "A flip at position `i` is the **only** operation that toggles bulb `i` but not bulb `i-1`. So the difference between neighbouring bulbs is decided entirely by whether a flip starts at `i`.\n\nWalk the string comparing each character with the one before it, starting from `prev = '0'` (the imaginary bulb left of the row).",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["1", "0", "1", "1", "1"], pointers: [{ name: "c", index: 0 }] },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "'0'" },
                { name: "flips", value: "0" },
              ],
            },
          ],
        },
        {
          title: "c = '1' vs prev = '0'",
          body:
            "The first bulb differs from the imaginary `0` on its left.\n\nCompute the comparison first: `'1' ≠ '0'` is True.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["1", "0", "1", "1", "1"], states: { 0: "active" }, pointers: [{ name: "c", index: 0 }] },
            { kind: "calc", left: "'1'", op: "≠", right: "'0'", result: "True", verdictText: "boundary → flip" },
            { kind: "vars", items: [{ name: "prev", value: "'0'" }, { name: "flips", value: "0" }] },
          ],
        },
        {
          title: "Flip 1: prev becomes '1'",
          body:
            "`flips = 1` and `prev = '1'`. After this flip the whole suffix is `1`, matching the first run of the target.\n\nNow move to the next character.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["1", "0", "1", "1", "1"], states: { 0: "found" }, pointers: [{ name: "c", index: 1 }] },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "'1'", state: "new" },
                { name: "flips", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "c = '0' vs prev = '1'",
          body:
            "`target[1] = '0'` while the previous run was `1` - the string changes value here.\n\n`'0' ≠ '1'` → another forced flip.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["1", "0", "1", "1", "1"], states: { 0: "compare", 1: "active" }, pointers: [{ name: "c", index: 1 }] },
            { kind: "calc", left: "'0'", op: "≠", right: "'1'", result: "True", verdictText: "boundary → flip" },
            { kind: "vars", items: [{ name: "prev", value: "'1'" }, { name: "flips", value: "1" }] },
          ],
        },
        {
          title: "Flip 2: prev becomes '0'",
          body:
            "`flips = 2`, `prev = '0'`. Two runs of the target have been consumed, so two flips have started.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["1", "0", "1", "1", "1"], states: { 0: "found", 1: "found" }, pointers: [{ name: "c", index: 2 }] },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "'0'", state: "new" },
                { name: "flips", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "c = '1' vs prev = '0'",
          body:
            "The third run starts: `'1' ≠ '0'` → a third flip is forced.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["1", "0", "1", "1", "1"], states: { 1: "compare", 2: "active" }, pointers: [{ name: "c", index: 2 }] },
            { kind: "calc", left: "'1'", op: "≠", right: "'0'", result: "True", verdictText: "boundary → flip" },
            { kind: "vars", items: [{ name: "prev", value: "'0'" }, { name: "flips", value: "2" }] },
          ],
        },
        {
          title: "Flip 3: prev becomes '1'",
          body:
            "`flips = 3`, `prev = '1'`. The flip at index 2 turns all remaining bulbs on, which is exactly what the target wants for its final run.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["1", "0", "1", "1", "1"], states: { 0: "found", 1: "found", 2: "found" }, pointers: [{ name: "c", index: 3 }] },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "'1'", state: "new" },
                { name: "flips", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Two more '1's: no flip",
          body:
            "`target[3]` and `target[4]` both equal `prev = '1'`, so the `if` is False and nothing changes - they are part of the same run.\n\nEach boundary forced exactly one flip, and each flip was necessary, so 3 is optimal.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "target", chars: true, values: ["1", "0", "1", "1", "1"], states: { 0: "found", 1: "found", 2: "found", 3: "active", 4: "compare" }, pointers: [{ name: "c", index: 4 }], caption: "cells 3 and 4 are both '1', same as prev" },
            { kind: "calc", left: "'1'", op: "==", right: "'1'", result: "True", verdict: "match", verdictText: "same run → no flip" },
            { kind: "vars", items: [{ name: "prev", value: "'1'" }, { name: "flips", value: "3" }] },
          ],
        },
        {
          title: "Return 3",
          body:
            "One pass, one comparison per character, nothing stored: `flips = 3`.\n\nThis is the optimal solution - O(n) time and O(1) space, and it never simulates a single bulb.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why counting boundaries is optimal",
            text: "At every index i where target[i] differs from target[i-1], any valid flip sequence must contain a flip at i - no other operation changes bulb i without also changing i-1. The greedy performs exactly those flips, so it matches the lower bound.",
          },
          visual: [
            { kind: "array", label: "target", chars: true, values: ["1", "0", "1", "1", "1"], states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" } },
            { kind: "answer", label: "return", value: "3", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
