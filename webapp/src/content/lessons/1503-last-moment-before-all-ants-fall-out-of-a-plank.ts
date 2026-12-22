import type { Lesson } from "../../lib/types";

export const lastMomentBeforeAllAntsFallOutOfAPlank: Lesson = {
  question: 1503,
  statement:
    "Ants walk on a plank of length `n`, one unit per second: ants at positions `left` walk left, ants at positions `right` walk right. When two ants meet they reverse direction, and an ant that reaches an end falls off. Return the last moment at which any ant falls off the plank.",
  example: {
    input: "n = 4, left = [4, 3], right = [0, 1]",
    output: "4",
    explanation:
      "The ant at 4 walks left and falls after 4 s; the ant at 0 walks right and crosses the whole plank in 4 s.",
  },
  tags: ["Array", "Brainteaser", "Simulation"],
  approaches: [
    {
      id: "half-step-simulation",
      name: "Half-step simulation",
      tagline: "Simulate the ants honestly: move them, bounce them, drop them - in half-units so meetings land on whole numbers.",
      time: "O(t · a log a)",
      space: "O(a)",
      pseudocode: [
        "ants = [(2*p, dir) for every ant]",
        "half = 0",
        "while ants:",
        "    half += 1",
        "    move every ant one half-unit",
        "    if two ants share a position: swap their directions",
        "    drop ants that walked off an end",
        "return half // 2",
      ],
      code: `def get_last_moment(n, left, right):
    ants = [[2 * p, -1] for p in left]
    ants += [[2 * p, 1] for p in right]
    half = 0
    while ants:
        half += 1
        for ant in ants:
            ant[0] += ant[1]
        ants.sort()
        for i in range(len(ants) - 1):
            if ants[i][0] == ants[i + 1][0]:
                ants[i][1], ants[i + 1][1] = ants[i + 1][1], ants[i][1]
        ants = [a for a in ants
                if (a[1] == -1 and a[0] > 0)
                or (a[1] == 1 and a[0] < 2 * n)]
    return half // 2`,
      steps: [
        {
          title: "Double every position",
          body:
            "Ants meet halfway between cells - at points like 2.5 - so a whole-unit simulation would never see the collision. Double every distance: a meeting point becomes a whole number, one second is two half-steps, and the plank is 8 half-units long.\n\nAnts at 4 and 3 walk left, ants at 0 and 1 walk right: doubled they sit at 8, 6, 0 and 2.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "plank in half-units",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["0", "½", "1", "1½", "2", "2½", "3", "3½", "4"],
              states: { 0: "active", 2: "active", 6: "active", 8: "active" },
              pointers: [
                { name: "→", index: 0 },
                { name: "→", index: 2 },
                { name: "←", index: 6 },
                { name: "←", index: 8 },
              ],
              caption: "cell k is the real point k/2",
            },
            {
              kind: "vars",
              items: [
                { name: "half", value: "0" },
                { name: "ants", value: "4" },
              ],
            },
          ],
        },
        {
          title: "half = 1: all ants move",
          body:
            "Each half-step every ant moves one half-unit: `ant[0] += ant[1]`. The four ants land on cells 1, 3, 5 and 7 - no shared cells yet.\n\nIn real units that is half a second: positions 0.5, 1.5, 2.5 and 3.5.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "plank in half-units",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["0", "½", "1", "1½", "2", "2½", "3", "3½", "4"],
              states: { 1: "active", 3: "active", 5: "active", 7: "active" },
              pointers: [
                { name: "→", index: 1 },
                { name: "→", index: 3 },
                { name: "←", index: 5 },
                { name: "←", index: 7 },
              ],
            },
            { kind: "vars", items: [{ name: "half", value: "1" }, { name: "t", value: "0.5" }] },
          ],
        },
        {
          title: "half = 2: both land on 4",
          body:
            "The ant at 3 walking right moves to 4; the ant at 5 walking left also moves to 4. Compute both moves before drawing any conclusion.\n\nCell 4 is real position 2 - the two ants meet there after one second.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "plank in half-units",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["0", "½", "1", "1½", "2", "2½", "3", "3½", "4"],
              states: { 2: "visited", 4: "compare", 6: "visited" },
              pointers: [{ name: "meet", index: 4 }],
            },
            { kind: "calc", left: "3", op: "+", right: "1", result: "4" },
            { kind: "calc", left: "5", op: "−", right: "1", result: "4" },
          ],
        },
        {
          title: "Two ants here → swap directions",
          body:
            "When two ants share a cell they have collided: exchange their directions. The left-mover becomes a right-mover and vice versa - that is exactly a bounce.\n\nAfter the swap they walk apart, so the cell holds two ants only for this instant.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "plank in half-units",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["0", "½", "1", "1½", "2", "2½", "3", "3½", "4"],
              states: { 4: "compare" },
              pointers: [{ name: "2 ants", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "before", value: "← →" },
                { name: "after", value: "→ ←", state: "active" },
              ],
            },
          ],
        },
        {
          title: "half = 6: two ants fall",
          body:
            "The move / meet / swap loop repeats. By half-step 6 an ant reaches cell 0 walking left and another reaches cell 8 walking right - they are removed from the list.\n\nThat is `t = 6 / 2 = 3` seconds, with the two remaining ants at 2 and 6.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "plank in half-units",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["0", "½", "1", "1½", "2", "2½", "3", "3½", "4"],
              states: { 0: "out", 2: "active", 6: "active", 8: "out" },
              pointers: [
                { name: "←", index: 2 },
                { name: "→", index: 6 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "half", value: "6" },
                { name: "t", value: "3" },
                { name: "fallen", value: "2" },
              ],
            },
          ],
        },
        {
          title: "half = 8: the last two fall → 4",
          body:
            "Two half-steps later the remaining ants reach the ends too, the list is empty and the loop stops with `half = 8`.\n\nReal time is `half // 2 = 4` - matching the physical answer: the ant at 4 walking left and the ant at 0 walking right each need 4 seconds.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "plank in half-units",
              values: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              indexLabels: ["0", "½", "1", "1½", "2", "2½", "3", "3½", "4"],
              states: { 0: "out", 8: "out" },
              caption: "the last two ants leave at the two ends",
            },
            { kind: "answer", label: "return", value: "4", sub: "8 half-steps · the simulation is faithful but slow" },
          ],
        },
      ],
    },
    {
      id: "ghost-ants",
      name: "Ghost ants",
      tagline: "Bouncing identical ants looks exactly like passing through - so each ant becomes a ghost with a fixed exit time.",
      time: "O(L + R)",
      space: "O(1)",
      pseudocode: [
        "ants = left ants + right ants",
        "last = 0",
        "for p, d in ants:",
        "    exit_time = p if d == -1 else n - p",
        "    last = max(last, exit_time)",
        "return last",
      ],
      code: `def get_last_moment(n, left, right):
    ants = [(p, -1) for p in left] + [(p, 1) for p in right]
    last = 0
    for p, d in ants:
        exit_time = p if d == -1 else n - p
        last = max(last, exit_time)
    return last`,
      steps: [
        {
          title: "A bounce is just a swap",
          body:
            "When two ants meet they reverse - but ants are identical, so the picture after the bounce is exactly the same as if they had walked straight through each other. Only the labels moved.\n\nThat means we can ignore collisions completely and treat every ant as a ghost.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "plank",
              values: [0, 1, 2, 3, 4],
              states: { 1: "active", 2: "compare" },
              pointers: [
                { name: "→", index: 1 },
                { name: "←", index: 2 },
              ],
              connectors: [{ from: 1, to: 2, label: "meet at 1.5", tone: "amber" }],
            },
          ],
        },
        {
          title: "Each ghost has a fixed exit time",
          body:
            "A ghost starting at `p` walking left needs `p` seconds to reach 0; walking right it needs `n - p` to reach `n`. Nothing can stop it.\n\nCollect all four exit times: 4← : 4, 3← : 3, 0→ : 4, 1→ : 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "plank",
              values: [0, 1, 2, 3, 4],
              states: { 0: "active", 1: "active", 3: "active", 4: "active" },
              pointers: [
                { name: "→", index: 0 },
                { name: "→", index: 1 },
                { name: "←", index: 3 },
                { name: "←", index: 4 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "exit(0→)", value: "4" },
                { name: "exit(1→)", value: "3" },
                { name: "exit(3←)", value: "3" },
                { name: "exit(4←)", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Left ghosts: max is 4",
          body:
            "Left-moving ants exit after exactly their position - they only travel from `p` to 0. The ant at 3 exits at 3 s, the ant at 4 exits at 4 s.\n\nThe largest so far is 4.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "plank",
              values: [0, 1, 2, 3, 4],
              states: { 3: "visited", 4: "found" },
              pointers: [
                { name: "←", index: 3 },
                { name: "←", index: 4 },
              ],
            },
            { kind: "vars", items: [{ name: "last", value: "4", state: "active" }] },
          ],
        },
        {
          title: "Right ghosts: 4 − 0 = 4",
          body:
            "Right-moving ants travel from `p` to `n`: `n - p`. The ant at 1 needs `4 - 1 = 3`, the ant at 0 needs `4 - 0 = 4` - it must cross the entire plank.\n\n`last = max(3, 4, 4, 3) = 4`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "plank",
              values: [0, 1, 2, 3, 4],
              states: { 0: "found", 1: "visited" },
              pointers: [
                { name: "→", index: 0 },
                { name: "→", index: 1 },
              ],
            },
            { kind: "calc", label: "n − p", left: "4", op: "−", right: "0", result: "4" },
          ],
        },
        {
          title: "Return the maximum: 4",
          body:
            "Every collision only exchanged identities, never exit times, so the last ghost exit is the last real ant exit: 4 seconds.\n\nWe still walked every ant - the next approach skips that loop entirely.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "answer", label: "return", value: "4", sub: "max(4, 3, 4, 3)" },
          ],
        },
      ],
    },
    {
      id: "two-extremes",
      name: "Two extremes",
      tagline: "The last left-mover is the rightmost one; the last right-mover is the leftmost one. Two numbers decide everything.",
      time: "O(L + R)",
      space: "O(1)",
      pseudocode: ["return max(max(left or [0]), n - min(right or [n]))"],
      code: `def get_last_moment(n, left, right):
    return max(max(left or [0]), n - min(right or [n]))`,
      steps: [
        {
          title: "Only the extremes matter",
          body:
            "The latest left-moving ant is the one furthest right - the maximum of `left`. The latest right-moving ant is the one furthest left - `min(right)` - because it must cross the whole plank.\n\nEvery ant in between exits earlier, so two numbers decide the answer.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "plank",
              values: [0, 1, 2, 3, 4],
              states: { 0: "active", 1: "muted", 3: "muted", 4: "found" },
              pointers: [
                { name: "min right", index: 0 },
                { name: "max left", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "[4, 3]" },
                { name: "right", value: "[0, 1]" },
              ],
            },
          ],
        },
        {
          title: "Left side: max(left) = 4",
          body:
            "Among the ants walking left (4 and 3), the one at 4 is furthest from the left end: it needs 4 seconds.\n\nThis term is just the largest position in `left`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "left",
              values: [4, 3],
              states: { 0: "found", 1: "muted" },
              pointers: [{ name: "max", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "max(left)", value: "4", state: "active" }] },
          ],
        },
        {
          title: "Right side: 4 − 0 = 4",
          body:
            "`min(right) = 0`, so even the quickest right-mover needs `4 - 0 = 4` seconds - it crosses the entire plank.\n\nIf `right` were empty, `right or [n]` makes this term `n - n = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "right",
              values: [0, 1],
              states: { 0: "found", 1: "muted" },
              pointers: [{ name: "min", index: 0 }],
            },
            { kind: "calc", label: "n − min(right)", left: "4", op: "−", right: "0", result: "4" },
          ],
        },
        {
          title: "max(4, 4) = 4 → return",
          body:
            "Take the larger of the two candidates: `max(4, 4) = 4`.\n\nOne line, no simulation, O(a) time and O(1) space.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "answer", label: "return", value: "4", sub: "max(max(left), n − min(right))" },
          ],
        },
      ],
    },
  ],
};
