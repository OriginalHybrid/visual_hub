import type { Lesson } from "../../lib/types";

export const pushDominoes: Lesson = {
  question: 838,
  statement:
    "A row of dominoes is given as a string: `'L'` is a domino leaning left, `'R'` leaning right and `'.'` standing upright. Every second, a leaning domino pushes its upright neighbour in its own direction. If an upright domino is pushed from both sides at once, it stays upright. Return the final state of the row.",
  example: {
    input: 'dominoes = ".L.R...LR..L.."',
    output: '"LL.RR.LLRRLL.."',
    explanation:
      "The first `L` flips index 0, the `R` at 3 chains right, the `L` at 7 flips index 6, and the three dots between `R` and `L` split into `R`, a balanced `.` and `L`. After the last `L` nothing pushes, so 12-13 stay dots.",
  },
  tags: ["String", "Two Pointers", "Simulation"],
  approaches: [
    {
      id: "simulate-seconds",
      name: "Second-by-second simulation",
      tagline: "Copy the row each second, let every pushed domino fall at once, stop when nothing moves.",
      time: "O(n²) worst case",
      space: "O(n)",
      pseudocode: [
        "state = list(dominoes)",
        "while True:",
        "    nxt = state[:]              # read old, write new",
        "    changed = False",
        "    for i, ch in enumerate(state):",
        "        if ch != '.': continue",
        "        left  = state[i-1] if i > 0 else ''",
        "        right = state[i+1] if i+1 < n else ''",
        "        if left == 'R' and right != 'L':",
        "            nxt[i] = 'R'; changed = True",
        "        elif right == 'L' and left != 'R':",
        "            nxt[i] = 'L'; changed = True",
        "    state = nxt",
        "    if not changed:",
        "        return ''.join(state)",
      ],
      code: `def push_dominoes(dominoes):
    state = list(dominoes)
    while True:
        nxt = state[:]              # everyone falls at the same time
        changed = False
        for i, ch in enumerate(state):
            if ch != '.':
                continue
            left = state[i - 1] if i > 0 else ''
            right = state[i + 1] if i + 1 < len(state) else ''
            if left == 'R' and right != 'L':
                nxt[i] = 'R'
                changed = True
            elif right == 'L' and left != 'R':
                nxt[i] = 'L'
                changed = True
        state = nxt
        if not changed:
            return ''.join(state)`,
      steps: [
        {
          title: "Everyone falls at once",
          body:
            "Each second, every upright dot looks at its neighbours in the **old** row. So we copy the row first and write into the copy: `state` is what we read, `nxt` is what we write.\n\nEditing in place would let a domino that just fell push its neighbour in the same second - chains would move too fast.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "state (t = 0)",
              chars: true,
              values: [".", "L", ".", "R", ".", ".", ".", "L", "R", ".", ".", "L", ".", "."],
              caption: "14 dominoes: 5 leaners, 9 upright",
            },
            { kind: "vars", items: [{ name: "second", value: "0" }] },
          ],
        },
        {
          title: "i = 0: pushed from the right",
          body:
            "Read both neighbours before deciding. At `i = 0` the left side is the edge - nothing pushes from there - while `state[1] = 'L'` leans left, straight into index 0.\n\nSo the first dot falls `L`.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "state",
              chars: true,
              values: [".", "L", ".", "R", ".", ".", ".", "L", "R", ".", ".", "L", ".", "."],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "edge" },
                { name: "right", value: "L", state: "found" },
                { name: "falls", value: "L" },
              ],
            },
          ],
        },
        {
          title: "i = 2: two neighbours, no push",
          body:
            "`state[1] = 'L'` leans **away** from index 2 and `state[3] = 'R'` also leans away. Neither neighbour pushes into the middle cell, so neither branch fires and the dot stays `'.'`.\n\nThat is why both sides are checked: a non-dot neighbour is not automatically a push.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "state",
              chars: true,
              values: [".", "L", ".", "R", ".", ".", ".", "L", "R", ".", ".", "L", ".", "."],
              states: { 1: "active", 2: "compare", 3: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "L → pushes left" },
                { name: "right", value: "R → pushes right" },
                { name: "into i = 2", value: "nothing" },
              ],
            },
          ],
        },
        {
          title: "i = 4: R on the left",
          body:
            "`state[3] = 'R'` pushes right, directly into index 4. The left condition `left == 'R' and right != 'L'` holds (the right neighbour is `'.'`), so `nxt[4] = 'R'`.\n\nIn the same second `i = 9` gets `R` from index 8 and `i = 10` gets `L` from index 11.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "state",
              chars: true,
              values: [".", "L", ".", "R", ".", ".", ".", "L", "R", ".", ".", "L", ".", "."],
              states: { 3: "active", 4: "compare" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "R", state: "found" },
                { name: "right", value: "'.'" },
                { name: "falls", value: "R" },
              ],
            },
          ],
        },
        {
          title: "i = 5 and 6: one stays, one falls",
          body:
            "`i = 5` sees `'.'` on both sides at second 0 - nothing reaches it yet, so it stays. `i = 6` is different: `state[7] = 'L'` leans left straight into it, so `nxt[6] = 'L'`.\n\nNext second 5 will be squeezed between the new `R` and `L` - we come back to that.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "state",
              chars: true,
              values: [".", "L", ".", "R", ".", ".", ".", "L", "R", ".", ".", "L", ".", "."],
              states: { 5: "compare", 6: "compare", 7: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "i = 5", value: "'.' on both sides → stays" },
                { name: "i = 6", value: "L on the right → L" },
              ],
            },
          ],
        },
        {
          title: "Write the snapshot: second 1",
          body:
            "Only after the whole scan does `state = nxt`. Five dots fell: 0 → L, 4 → R, 6 → L, 9 → R, 10 → L. Because the scan was simultaneous, no cell could be pushed twice.\n\nThe row already looks stable - but the loop does not know that yet.",
          pseudoLine: 13,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "state (t = 1)",
              chars: true,
              values: ["L", "L", ".", "R", "R", ".", "L", "L", "R", "R", "L", "L", ".", "."],
              states: { 0: "found", 4: "found", 6: "found", 9: "found", 10: "found" },
              caption: "changed cells are highlighted",
            },
            { kind: "vars", items: [{ name: "second", value: "1" }] },
          ],
        },
        {
          title: "Second 2: the squeezed middle",
          body:
            "Scan again. `i = 5` now has `R` on the left and `L` on the right - both push into it with equal strength, so neither wins and it stays upright. `i = 2` still has `L` and `R` leaning away, and 12-13 have nothing pushing from the right.\n\nNo dot changes, so `changed` stays `False` and the loop returns the row.",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "state (t = 1)",
              chars: true,
              values: ["L", "L", ".", "R", "R", ".", "L", "L", "R", "R", "L", "L", ".", "."],
              states: { 4: "active", 5: "compare", 6: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "i = 5 left", value: "R" },
                { name: "i = 5 right", value: "L" },
                { name: "result", value: "tie → stays '.'" },
              ],
            },
            { kind: "answer", label: "return", value: "LL.RR.LLRRLL..", sub: "stable after 2 seconds" },
          ],
        },
      ],
    },
    {
      id: "force-sweep",
      name: "Force sweep",
      tagline: "Sweep right adding pushes, sweep left subtracting them, then read the sign of each total.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "force = [0] * n",
        "f = 0",
        "for i in 0..n-1:                    # left → right",
        "    if dominoes[i] == 'R': f = n    # full push right",
        "    elif dominoes[i] == 'L': f = 0  # a left push cancels it",
        "    else: f = max(f - 1, 0)        # force fades by 1 per cell",
        "    force[i] += f",
        "f = 0",
        "for i in n-1..0:                    # right → left",
        "    if dominoes[i] == 'L': f = n",
        "    elif dominoes[i] == 'R': f = 0",
        "    else: f = max(f - 1, 0)",
        "    force[i] -= f",
        "sign(force[i]): > 0 → 'R', < 0 → 'L', 0 → '.'",
      ],
      code: `def push_dominoes(dominoes):
    n = len(dominoes)
    force = [0] * n
    f = 0
    for i in range(n):                    # rightward sweep
        if dominoes[i] == 'R': f = n
        elif dominoes[i] == 'L': f = 0
        else: f = max(f - 1, 0)
        force[i] += f
    f = 0
    for i in reversed(range(n)):           # leftward sweep
        if dominoes[i] == 'L': f = n
        elif dominoes[i] == 'R': f = 0
        else: f = max(f - 1, 0)
        force[i] -= f
    return ''.join('.' if x == 0 else 'R' if x > 0 else 'L' for x in force)`,
      steps: [
        {
          title: "A force array",
          body:
            "The final state depends only on the **net force** at each cell. A rightward sweep adds how hard something pushes right; a leftward sweep subtracts how hard something pushes left. The sign of the total decides the domino.\n\nStart with `force` all zeros and `f = 0` - no push seen yet.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "dominoes",
              chars: true,
              values: [".", "L", ".", "R", ".", ".", ".", "L", "R", ".", ".", "L", ".", "."],
            },
            {
              kind: "array",
              label: "force",
              values: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
              caption: "one number per domino",
            },
            { kind: "vars", items: [{ name: "n", value: "14" }, { name: "f", value: "0" }] },
          ],
        },
        {
          title: "R charges f to 14",
          body:
            "Sweeping left → right, a leaning-right domino is a source: `f = n = 14`. From here that push can reach every cell to its right, since the row is only 14 long.\n\nThen `force[3] += 14`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "dominoes",
              chars: true,
              values: [".", "L", ".", "R", ".", ".", ".", "L", "R", ".", ".", "L", ".", "."],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "force",
              values: [0, 0, 0, 14, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
              states: { 3: "found" },
            },
            { kind: "vars", items: [{ name: "f", value: "14" }] },
          ],
        },
        {
          title: "Every dot loses one unit",
          body:
            "For a `'.'` the push fades by one per cell: `f = max(f - 1, 0)`. At `i = 4` that is `14 - 1 = 13`, then 12 at 5 and 11 at 6.\n\nThe `max(..., 0)` keeps the force from going negative - a push cannot pull.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dominoes",
              chars: true,
              values: [".", "L", ".", "R", ".", ".", ".", "L", "R", ".", ".", "L", ".", "."],
              states: { 4: "active", 5: "active", 6: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "force",
              values: [0, 0, 0, 14, 13, 12, 11, 0, 0, 0, 0, 0, 0, 0],
              states: { 4: "found", 5: "found", 6: "found" },
            },
            { kind: "calc", label: "at i = 4", left: "14", op: "−", right: "1", result: "13" },
          ],
        },
        {
          title: "L kills the charge",
          body:
            "At `i = 7` the domino leans left, so `f = 0` - the rightward push has met its match. Everything after this starts from zero until the next `R`.\n\n`force[7] += 0` changes nothing.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dominoes",
              chars: true,
              values: [".", "L", ".", "R", ".", ".", ".", "L", "R", ".", ".", "L", ".", "."],
              states: { 7: "active" },
              pointers: [{ name: "i", index: 7 }],
            },
            {
              kind: "array",
              label: "force",
              values: [0, 0, 0, 14, 13, 12, 11, 0, 0, 0, 0, 0, 0, 0],
            },
            { kind: "vars", items: [{ name: "f", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Forward pass complete",
          body:
            "After the sweep, each cell holds its distance to the nearest `R` on the left (or 0 if an `L` blocks it): `[0, 0, 0, 14, 13, 12, 11, 0, 14, 13, 12, 0, 0, 0]`.\n\nThe second `R` at 8 restarted the charge and the `L` at 11 stopped it again.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "dominoes",
              chars: true,
              values: [".", "L", ".", "R", ".", ".", ".", "L", "R", ".", ".", "L", ".", "."],
            },
            {
              kind: "array",
              label: "force (rightward only)",
              values: [0, 0, 0, 14, 13, 12, 11, 0, 14, 13, 12, 0, 0, 0],
              states: { 3: "found", 4: "found", 5: "found", 6: "found", 8: "found", 9: "found", 10: "found" },
            },
          ],
        },
        {
          title: "Right → left: L charges f to 14",
          body:
            "Now sweep backwards with a fresh `f = 0`. A leaning-left domino is the source here: at `i = 11`, `f = n = 14`, so `force[11] -= 14` gives `-14`.\n\nLeftward push is stored as a negative number - that is what lets the two sweeps meet in one array.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "dominoes",
              chars: true,
              values: [".", "L", ".", "R", ".", ".", ".", "L", "R", ".", ".", "L", ".", "."],
              states: { 11: "active" },
              pointers: [{ name: "i", index: 11 }],
            },
            {
              kind: "array",
              label: "force",
              values: [0, 0, 0, 14, 13, 12, 11, 0, 14, 13, 12, -14, 0, 0],
              states: { 11: "found" },
            },
            { kind: "vars", items: [{ name: "f", value: "14" }] },
          ],
        },
        {
          title: "i = 10: 12 − 13 = −1 → L",
          body:
            "One cell left of the source the leftward force is `13`. The cell already carries `+12` from the forward sweep, so the net is `12 - 13 = -1`.\n\nNegative means left wins: the domino falls `L`.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "dominoes",
              chars: true,
              values: [".", "L", ".", "R", ".", ".", ".", "L", "R", ".", ".", "L", ".", "."],
              states: { 10: "compare", 11: "active" },
              pointers: [{ name: "i", index: 10 }],
            },
            {
              kind: "array",
              label: "force",
              values: [0, 0, 0, 14, 13, 12, 11, 0, 14, 13, -1, -14, 0, 0],
              states: { 10: "found", 11: "found" },
            },
            { kind: "calc", left: "12", op: "−", right: "13", result: "−1", verdict: "too-small", verdictText: "negative → L" },
          ],
        },
        {
          title: "i = 9: 13 − 12 = 1 → R",
          body:
            "Here the rightward force (`13`) is one unit stronger than the leftward one (`12`).\n\n`13 - 12 = 1` - positive, so this domino falls `R`.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "dominoes",
              chars: true,
              values: [".", "L", ".", "R", ".", ".", ".", "L", "R", ".", ".", "L", ".", "."],
              states: { 9: "compare" },
              pointers: [{ name: "i", index: 9 }],
            },
            {
              kind: "array",
              label: "force",
              values: [0, 0, 0, 14, 13, 12, 11, 0, 14, 1, -1, -14, 0, 0],
              states: { 9: "found" },
            },
            { kind: "calc", left: "13", op: "−", right: "12", result: "1", verdict: "too-big", verdictText: "positive → R" },
          ],
        },
        {
          title: "i = 6: 11 − 13 = −2 → L",
          body:
            "Skipping ahead to the middle: the `L` at 7 recharged `f` to 14, so at `i = 6` the leftward force is 13. The forward sweep had left `+11` there.\n\n`11 - 13 = -2`: left wins by two, falls `L`.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "dominoes",
              chars: true,
              values: [".", "L", ".", "R", ".", ".", ".", "L", "R", ".", ".", "L", ".", "."],
              states: { 6: "compare", 7: "active" },
              pointers: [{ name: "i", index: 6 }],
            },
            {
              kind: "array",
              label: "force",
              values: [0, 0, 0, 14, 13, 12, -2, -14, 14, 1, -1, -14, 0, 0],
              states: { 6: "found", 7: "found" },
            },
            { kind: "calc", left: "11", op: "−", right: "13", result: "−2", verdict: "too-small", verdictText: "negative → L" },
          ],
        },
        {
          title: "i = 5: 12 − 12 = 0 → stays",
          body:
            "The exact middle of the three-dot gap. Both sweeps arrive with the same strength: `12 - 12 = 0`.\n\nZero means the pushes cancel - the domino stays upright. This is the only cell where the two forces tie.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "dominoes",
              chars: true,
              values: [".", "L", ".", "R", ".", ".", ".", "L", "R", ".", ".", "L", ".", "."],
              states: { 4: "active", 5: "compare", 6: "active" },
              pointers: [{ name: "i", index: 5 }],
            },
            {
              kind: "array",
              label: "force",
              values: [0, 0, 0, 14, 13, 0, -2, -14, 14, 1, -1, -14, 0, 0],
              states: { 5: "found" },
            },
            { kind: "calc", left: "12", op: "−", right: "12", result: "0", verdict: "match", verdictText: "tie → stays upright" },
          ],
        },
        {
          title: "Read the signs",
          body:
            "Each cell: positive → `R`, negative → `L`, zero → `'.'`. The final array `[-13, -14, 0, 14, 2, 0, -2, -14, 14, 1, -1, -14, 0, 0]` becomes `LL.RR.LLRRLL..`.\n\nTwo linear sweeps, O(n) time - this is the reference solution.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "force (final)",
              values: [-13, -14, 0, 14, 2, 0, -2, -14, 14, 1, -1, -14, 0, 0],
              states: {
                0: "found",
                1: "found",
                3: "found",
                4: "found",
                6: "found",
                7: "found",
                8: "found",
                9: "found",
                10: "found",
                11: "found",
              },
              caption: "positive → R, negative → L, zero → '.'",
            },
            { kind: "answer", label: "return", value: "LL.RR.LLRRLL..", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "segment-scan",
      name: "Segment scan",
      tagline: "Pad with sentinels, then settle each run of dots between two pushers in one shot.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "row = 'L' + dominoes + 'R'          # sentinels",
        "i = 0",
        "while i < len(row):",
        "    if row[i] != '.': i += 1; continue",
        "    j = i",
        "    while row[j] == '.': j += 1     # first pusher on the right",
        "    gap = j - i",
        "    if row[i-1] == 'R' and row[j] == 'L':",
        "        fill gap // 2 from each side",
        "    elif row[i-1] == 'R': fill all 'R'",
        "    elif row[j] == 'L': fill all 'L'",
        "    i = j                          # otherwise the dots stay",
        "return ''.join(row[1:-1])",
      ],
      code: `def push_dominoes(dominoes):
    row = ['L'] + list(dominoes) + ['R']
    i = 0
    while i < len(row):
        if row[i] == '.':
            j = i
            while row[j] == '.':
                j += 1
            gap = j - i
            if row[i - 1] == 'R' and row[j] == 'L':     # R ... L
                for k in range(gap // 2):
                    row[i + k] = 'R'
                    row[j - 1 - k] = 'L'
            elif row[i - 1] == 'R':                    # R ... R
                row[i:j] = ['R'] * gap
            elif row[j] == 'L':                        # L ... L
                row[i:j] = ['L'] * gap
            i = j
        else:
            i += 1
    return ''.join(row[1:-1])`,
      steps: [
        {
          title: "Sentinel L on the left, R on the right",
          body:
            "A gap at the very start only has a pusher on its right; a gap at the very end only on its left. Padding with `L` ... `R` gives every gap two neighbours, so the scan needs no boundary checks.\n\nPadded index `p` is original index `p - 1` - the small labels under the cells.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "row",
              chars: true,
              values: ["L", ".", "L", ".", "R", ".", ".", ".", "L", "R", ".", ".", "L", ".", ".", "R"],
              indexLabels: ["", 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, ""],
              states: { 0: "muted", 15: "muted" },
              caption: "grey cells are sentinels",
            },
          ],
        },
        {
          title: "Gap at 1: L ... L fills L",
          body:
            "`i = 1` starts a dot run; `j` advances to 2, so `gap = 1`. Left neighbour `row[0] = 'L'`, right neighbour `row[2] = 'L'`.\n\nThe left `L` leans away, but the right one leans into the gap, so every dot becomes `L`: original index 0 flips.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "row",
              chars: true,
              values: ["L", "L", "L", ".", "R", ".", ".", ".", "L", "R", ".", ".", "L", ".", ".", "R"],
              indexLabels: ["", 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, ""],
              states: { 0: "active", 1: "found", 2: "active" },
              pointers: [
                { name: "i", index: 1 },
                { name: "j", index: 2, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "gap", value: "1" },
                { name: "left", value: "L" },
                { name: "right", value: "L → fills L" },
              ],
            },
          ],
        },
        {
          title: "Gap at 3: L ... R - leave it",
          body:
            "Next run: `i = 3`, `j = 4` (the `R`). Left leans left, right leans right - both away from the gap. No branch matches, so the dot stays `'.'`.\n\nThe scan simply jumps `i = j` and moves on.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "row",
              chars: true,
              values: ["L", "L", "L", ".", "R", ".", ".", ".", "L", "R", ".", ".", "L", ".", ".", "R"],
              indexLabels: ["", 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, ""],
              states: { 2: "active", 3: "compare", 4: "active" },
              pointers: [
                { name: "i", index: 3 },
                { name: "j", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "gap", value: "1" },
                { name: "left", value: "L" },
                { name: "right", value: "R" },
                { name: "result", value: "unchanged" },
              ],
            },
          ],
        },
        {
          title: "Gap 5-7: R ... L splits",
          body:
            "Here `gap = 3`, with `R` on the left and `L` on the right - they push toward each other. Each side wins `3 // 2 = 1` cell: 5 becomes `R`, 7 becomes `L`, and the middle dot 6 is hit equally from both sides and stays upright.\n\nOdd gap: one cell is always left in the middle.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "row",
              chars: true,
              values: ["L", "L", "L", ".", "R", "R", ".", "L", "L", "R", ".", ".", "L", ".", ".", "R"],
              indexLabels: ["", 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, ""],
              states: { 4: "active", 5: "found", 6: "compare", 7: "found", 8: "active" },
              pointers: [
                { name: "i", index: 5 },
                { name: "j", index: 8, tone: "mint" },
              ],
            },
            {
              kind: "calc",
              label: "cells per side",
              left: "3",
              op: "//",
              right: "2",
              result: "1",
            },
            { kind: "vars", items: [{ name: "middle (6)", value: "stays '.'" }] },
          ],
        },
        {
          title: "Gap 10-11: R .. L splits too",
          body:
            "`gap = 2`, so one cell each: 10 becomes `R` and 11 becomes `L`. When the gap length is even there is no middle cell - nothing stays upright.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "row",
              chars: true,
              values: ["L", "L", "L", ".", "R", "R", ".", "L", "L", "R", "R", "L", "L", ".", ".", "R"],
              indexLabels: ["", 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, ""],
              states: { 9: "active", 10: "found", 11: "found", 12: "active" },
              pointers: [
                { name: "i", index: 10 },
                { name: "j", index: 12, tone: "mint" },
              ],
            },
            { kind: "calc", label: "cells per side", left: "2", op: "//", right: "2", result: "1" },
          ],
        },
        {
          title: "Gap 13-14: L ... R - leave it",
          body:
            "The last run sits between `L` and the right sentinel `R` - same as the start of the row: both lean away, so 12 and 13 stay dots.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "row",
              chars: true,
              values: ["L", "L", "L", ".", "R", "R", ".", "L", "L", "R", "R", "L", "L", ".", ".", "R"],
              indexLabels: ["", 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, ""],
              states: { 12: "active", 13: "compare", 14: "compare", 15: "active" },
              pointers: [
                { name: "i", index: 13 },
                { name: "j", index: 15, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "L" },
                { name: "right", value: "R" },
                { name: "result", value: "unchanged" },
              ],
            },
          ],
        },
        {
          title: "Strip the sentinels",
          body:
            "Only the padding is removed: `row[1:-1]` is exactly the original 14 positions, now settled. Every dot is visited once and `j` only moves forward, so the whole scan is O(n) with O(1) extra space.",
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "row[1:-1]",
              chars: true,
              values: ["L", "L", ".", "R", "R", ".", "L", "L", "R", "R", "L", "L", ".", "."],
              states: { 2: "muted", 5: "muted", 12: "muted", 13: "muted" },
              caption: "muted cells are the dots that nothing ever pushed",
            },
            { kind: "answer", label: "return", value: "LL.RR.LLRRLL..", sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
