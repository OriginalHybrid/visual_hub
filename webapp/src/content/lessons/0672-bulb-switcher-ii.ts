import type { Lesson } from "../../lib/types";

export const bulbSwitcherII: Lesson = {
  question: 672,
  statement:
    "There is a room with `n` bulbs, all initially on. Four buttons can be pressed: 1) flip all bulbs, 2) flip even-numbered bulbs, 3) flip odd-numbered bulbs, 4) flip bulbs 1, 4, 7, ... (positions `1 + 3k`). Given exactly `presses` presses, return how many different bulb states are possible.",
  example: {
    input: "n = 3, presses = 1",
    output: "4",
    explanation:
      "One press gives 000 (button 1), 101 (button 2), 010 (button 3) or 011 (button 4) - four distinct states.",
  },
  tags: ["Bit Manipulation", "Depth-First Search", "Breadth-First Search"],
  approaches: [
    {
      id: "brute-force-rounds",
      name: "Brute force: every press round",
      tagline: "Track the set of reachable bulb states and press each of the four buttons from every state, exactly `presses` times.",
      time: "O(4^presses · 2^n) states",
      space: "O(2^n)",
      pseudocode: [
        "masks = [all, even, odd, 1+3k]",
        "states = {all-on}",
        "repeat presses times:",
        "    next = set()",
        "    for s in states, for m in masks:",
        "        next.add(s XOR m)",
        "    states = next",
        "return len(states)",
      ],
      code: `def flip_lights(n, presses):
    full = (1 << n) - 1
    masks = [full,
             sum(1 << i for i in range(n) if i % 2 == 1),
             sum(1 << i for i in range(n) if i % 2 == 0),
             sum(1 << i for i in range(n) if i % 3 == 0)]
    states = {full}
    for _ in range(presses):
        states = {s ^ m for s in states for m in masks}
    return len(states)`,
      steps: [
        {
          title: "Start: all bulbs on (111)",
          body:
            "Encode a state as a bitmask: bit i is bulb i+1, 1 = on. With `n = 3` everything starts on: `111` in binary, which is 7.\n\n`states` holds every state reachable after the presses done so far - initially just the start.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "bulbs",
              values: [1, 1, 1],
              indexLabels: ["b1", "b2", "b3"],
              states: { 0: "active", 1: "active", 2: "active" },
              caption: "state = 111 (binary)",
            },
            {
              kind: "hash",
              label: "states",
              entries: [{ key: "111", value: "start", state: "active" }],
            },
          ],
        },
        {
          title: "Build the four flip masks",
          body:
            "Each button is an XOR mask. For `n = 3`: button 1 flips all → `111`; button 2 flips even bulbs → `010`; button 3 flips odd → `101`; button 4 flips 1, 4, 7, ... → `001`.\n\nXOR with a mask flips exactly the bits set in it.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "masks (binary)",
              entries: [
                { key: "button 1", value: "111", state: "new" },
                { key: "button 2", value: "010", state: "new" },
                { key: "button 3", value: "101", state: "new" },
                { key: "button 4", value: "001", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Button 1: 111 XOR 111 = 000",
          body:
            "From the only current state, press button 1. XOR flips exactly the bits set in the mask - here all three bulbs.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "press 1 (binary)", left: "111", op: "XOR", right: "111", result: "000" },
            {
              kind: "array",
              label: "resulting state",
              values: [0, 0, 0],
              indexLabels: ["b1", "b2", "b3"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
          ],
        },
        {
          title: "Button 2: 111 XOR 010 = 101",
          body:
            "Press button 2 instead: only bulb 2 flips, so bulbs 1 and 3 stay on.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "press 2 (binary)", left: "111", op: "XOR", right: "010", result: "101" },
            {
              kind: "array",
              label: "resulting state",
              values: [1, 0, 1],
              indexLabels: ["b1", "b2", "b3"],
              states: { 1: "compare" },
            },
          ],
        },
        {
          title: "Button 3: 111 XOR 101 = 010",
          body:
            "Button 3 flips bulbs 1 and 3, leaving only bulb 2 on.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "press 3 (binary)", left: "111", op: "XOR", right: "101", result: "010" },
            {
              kind: "array",
              label: "resulting state",
              values: [0, 1, 0],
              indexLabels: ["b1", "b2", "b3"],
              states: { 0: "compare", 2: "compare" },
            },
          ],
        },
        {
          title: "Button 4: 111 XOR 001 = 011",
          body:
            "Button 4 flips bulb 1 (then 4, 7, ... - none exist here), so bulbs 2 and 3 stay on.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "press 4 (binary)", left: "111", op: "XOR", right: "001", result: "011" },
            {
              kind: "array",
              label: "resulting state",
              values: [0, 1, 1],
              indexLabels: ["b1", "b2", "b3"],
              states: { 0: "compare" },
            },
          ],
        },
        {
          title: "One round done: 4 distinct states",
          body:
            "After exactly one press the reachable set is `{000, 101, 010, 011}` - four different states, no duplicates.\n\nWith more presses each of these would be expanded again, which is why the state set can explode.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "states after 1 press",
              entries: [
                { key: "000", value: "from button 1", state: "found" },
                { key: "101", value: "from button 2", state: "found" },
                { key: "010", value: "from button 3", state: "found" },
                { key: "011", value: "from button 4", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "No presses remain, so the answer is the size of the set: 4.\n\nFor `n = 3, presses = 1` that is the complete search.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "states",
              entries: [
                { key: "000", value: "reachable" },
                { key: "101", value: "reachable" },
                { key: "010", value: "reachable" },
                { key: "011", value: "reachable" },
              ],
            },
            { kind: "answer", label: "return", value: "4", sub: "4 distinct bulb states" },
          ],
        },
      ],
    },
    {
      id: "press-parity",
      name: "Press parity + reduced state",
      tagline: "Pressing a button twice cancels, so only each button's parity matters - check the 16 subsets instead of sequences.",
      time: "O(1) - at most 16 subsets",
      space: "O(1)",
      pseudocode: [
        "n = min(n, 6)                      # pattern repeats every 6",
        "masks = [all, even, odd, 1+3k]",
        "states = set()",
        "for subset in 0..15:",
        "    bits = buttons in subset",
        "    if len(bits) <= presses and len(bits) % 2 == presses % 2:",
        "        state = all-on",
        "        for b in bits: state ^= masks[b]",
        "        states.add(state)",
        "return len(states)",
      ],
      code: `def flip_lights(n, presses):
    n = min(n, 6)
    full = (1 << n) - 1
    masks = [full,
             sum(1 << i for i in range(n) if i % 2 == 1),
             sum(1 << i for i in range(n) if i % 2 == 0),
             sum(1 << i for i in range(n) if i % 3 == 0)]
    states = set()
    for subset in range(16):
        bits = [b for b in range(4) if subset >> b & 1]
        if len(bits) <= presses and len(bits) % 2 == presses % 2:
            state = full
            for b in bits:
                state ^= masks[b]
            states.add(state)
    return len(states)`,
      steps: [
        {
          title: "Only the first 6 bulbs matter",
          body:
            "Button 1 never changes (period 1), buttons 2 and 3 alternate (period 2) and button 4 hits every third bulb (period 3). The combined pattern repeats every lcm(2, 3) = 6 bulbs.\n\nSo the whole row is decided by the first `min(n, 6)` bulbs - here `min(3, 6) = 3`, nothing is cut.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "button patterns, bulbs 1..6",
              rows: [
                [1, 1, 1, 1, 1, 1],
                [0, 1, 0, 1, 0, 1],
                [1, 0, 1, 0, 1, 0],
                [1, 0, 0, 1, 0, 0],
              ],
              caption: "rows: buttons 1-4 · every column pattern repeats after 6",
            },
            { kind: "vars", items: [{ name: "n", value: "min(3, 6) = 3" }] },
          ],
        },
        {
          title: "Build the masks for n = 3",
          body:
            "Same masks as before: `111`, `010`, `101`, `001`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "masks (binary)",
              entries: [
                { key: "button 1", value: "111" },
                { key: "button 2", value: "010" },
                { key: "button 3", value: "101" },
                { key: "button 4", value: "001" },
              ],
            },
          ],
        },
        {
          title: "Subset {}: parity 0 ≠ 1 → skip",
          body:
            "Instead of sequences, think in parities: pressing a button twice is the same as not pressing it, because XOR cancels. Any final state is the XOR of a subset of the four masks.\n\nAn empty subset means 0 actual presses. `0 <= 1` holds, but `0 % 2 == 1 % 2` is `0 == 1` → False, so it is skipped.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "subset size % 2", left: "0", op: "%", right: "2", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "presses % 2", value: "1" },
                { name: "size <= presses", value: "True" },
                { name: "parity matches", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Subsets of size 2 need 2 presses → skip",
          body:
            "With one press available, any subset of two buttons fails the `len(bits) <= presses` test: `2 <= 1` is False.\n\nThat is the whole reduction - 16 fixed subsets instead of endless sequences.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "size <= presses ?", left: "2", op: "<=", right: "1", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "subset", value: "{1, 2}" },
                { name: "size", value: "2" },
                { name: "kept", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Subset {1}: 111 XOR 111 = 000",
          body:
            "The first reachable subset: one bit, odd size matching one press. Start from all-on and XOR the masks in the subset: `111 XOR 111 = 000`.\n\nAdd it to `states`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "state XOR mask 1", left: "111", op: "XOR", right: "111", result: "000" },
            { kind: "hash", label: "states", entries: [{ key: "000", value: "added", state: "new" }] },
          ],
        },
        {
          title: "Subset {2}: 111 XOR 010 = 101",
          body:
            "The same check passes for button 2. `111 XOR 010 = 101` joins the set.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "state XOR mask 2", left: "111", op: "XOR", right: "010", result: "101" },
            {
              kind: "hash",
              label: "states",
              entries: [
                { key: "000", value: "added" },
                { key: "101", value: "added", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Subset {3}: 111 XOR 101 = 010",
          body: "Button 3 gives `111 XOR 101 = 010`.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "state XOR mask 3", left: "111", op: "XOR", right: "101", result: "010" },
            {
              kind: "hash",
              label: "states",
              entries: [
                { key: "000", value: "added" },
                { key: "101", value: "added" },
                { key: "010", value: "added", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Subset {4}: 111 XOR 001 = 011",
          body:
            "Button 4 gives `111 XOR 001 = 011`. Every other subset either needs 2+ presses or has the wrong parity.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "state XOR mask 4", left: "111", op: "XOR", right: "001", result: "011" },
            {
              kind: "hash",
              label: "states",
              entries: [
                { key: "000", value: "added" },
                { key: "101", value: "added" },
                { key: "010", value: "added" },
                { key: "011", value: "added", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Count the set → 4",
          body:
            "`len(states)` is 4, the same answer as brute force - but computed by checking 16 fixed subsets instead of simulating sequences.\n\nThis is the pattern behind the constant-time solution.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "vars", items: [{ name: "len(states)", value: "4", state: "found" }] },
            { kind: "answer", label: "return", value: "4", sub: "O(1) after the reduction" },
          ],
        },
      ],
    },
    {
      id: "case-table",
      name: "O(1) case table",
      tagline: "All that search collapses into six if-checks: n only matters up to 3 and presses only up to 3.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "if presses == 0: return 1",
        "if n == 1: return 2",
        "if presses == 1 and n == 2: return 3",
        "if presses == 1 or n == 2: return 4",
        "if presses == 2: return 7",
        "return 8",
      ],
      code: `def flip_lights(n, presses):
    if presses == 0:
        return 1
    if n == 1:
        return 2
    if presses == 1 and n == 2:
        return 3
    if presses == 1 or n == 2:
        return 4
    if presses == 2:
        return 7
    return 8`,
      steps: [
        {
          title: "The whole answer is a small table",
          body:
            "Because only 6 bulbs and a few press parities create new states, every input collapses into a tiny table.\n\nRows are `n = 1`, `n = 2`, `n >= 3`; columns are `presses = 0, 1, 2, >= 3`. The example `n = 3, presses = 1` is the bottom row's second entry: 4.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "states by (n, presses)",
              rows: [
                [1, 2, 2, 2],
                [1, 3, 4, 4],
                [1, 4, 7, 8],
              ],
              states: { "2,1": "found" },
              caption: "rows: n = 1, n = 2, n >= 3 · columns: presses = 0, 1, 2, >= 3",
            },
          ],
        },
        {
          title: "presses == 0? 1 == 0 → False",
          body:
            "The checks run top to bottom and the first match returns. Compute the first test: with one press required, `presses == 0` is False.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "first check", left: "1", op: "==", right: "0", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "presses", value: "1" },
              ],
            },
          ],
        },
        {
          title: "n == 1? 3 == 1 → False",
          body:
            "A single bulb can only be on or off, which is why the `n == 1` row of the table is all 2s. But our n is 3, so this branch is skipped.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "second check", left: "3", op: "==", right: "1", result: "False" },
          ],
        },
        {
          title: "presses == 1 and n == 2? → False",
          body:
            "`1 == 1` is True, but `3 == 2` is False, and `and` needs both - so the special two-bulb case does not apply.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "third check",
              left: "1 == 1",
              op: "and",
              right: "3 == 2",
              result: "False",
            },
          ],
        },
        {
          title: "presses == 1 or n == 2? → True",
          body:
            "`1 == 1` is True and `3 == 2` is False; `or` is satisfied by the first - so this branch is taken. In the table that is exactly row `n >= 3`, column `presses = 1`, which holds 4.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "fourth check",
              left: "1 == 1",
              op: "or",
              right: "3 == 2",
              result: "True",
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "The function returns 4 - matching both the brute force and the reduced-state enumeration.\n\nEvery larger input hits one of the same few constants, which is why the reference solution is just this table.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "states by (n, presses)",
              rows: [
                [1, 2, 2, 2],
                [1, 3, 4, 4],
                [1, 4, 7, 8],
              ],
              states: { "2,1": "found" },
              caption: "the matched cell",
            },
            { kind: "answer", label: "return", value: "4", sub: "O(1) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
