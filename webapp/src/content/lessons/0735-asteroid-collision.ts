import type { Lesson } from "../../lib/types";

export const asteroidCollision: Lesson = {
  question: 735,
  statement:
    "We are given an array `asteroids`: each integer's absolute value is an asteroid's size and its sign is its direction (positive moves right, negative moves left, all at the same speed). When two asteroids meet, the smaller one explodes - or both, if they are equal - while same-direction asteroids never meet. Return the state of the asteroids after all collisions.",
  example: {
    input: "asteroids = [5,10,-5]",
    output: "[5,10]",
    explanation: "10 moves right into -5: 10 is bigger, so -5 explodes. 5 never meets anything.",
  },
  tags: ["Array", "Stack", "Simulation"],
  approaches: [
    {
      id: "repeated-scan",
      name: "Repeated adjacent scan",
      tagline: "Find one colliding neighbour pair, resolve it, restart. Literal, but quadratic.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "a = asteroids[:]",
        "changed = True",
        "while changed:",
        "    changed = False",
        "    for i in range(len(a) - 1):",
        "        if a[i] > 0 and a[i + 1] < 0:",
        "            changed = True",
        "            s = a[i] + a[i + 1]",
        "            if s > 0:     del a[i + 1]",
        "            elif s < 0:   del a[i]",
        "            else:         del a[i:i + 2]",
        "            break",
        "return a",
      ],
      code: `def asteroid_collision(asteroids):
    a = asteroids[:]
    changed = True
    while changed:
        changed = False
        for i in range(len(a) - 1):
            if a[i] > 0 and a[i + 1] < 0:
                changed = True
                if a[i] + a[i + 1] > 0:
                    del a[i + 1]
                elif a[i] + a[i + 1] < 0:
                    del a[i]
                else:
                    del a[i:i + 2]
                break
    return a`,
      steps: [
        {
          title: "Copy the array, arm the loop",
          body:
            "The most literal simulation: scan for any adjacent pair where the left asteroid moves right (`a[i] > 0`) and the right one moves left (`a[i + 1] < 0`). Those two are guaranteed to collide - resolve exactly one pair, then scan again from the start, because deleting an asteroid can bring two new ones together.\n\n`changed` records whether the last pass found a collision; when a full pass finds none, the while loop stops.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "a (copy of asteroids)", values: [5, 10, -5] },
            { kind: "vars", items: [{ name: "changed", value: "True" }] },
          ],
        },
        {
          title: "i = 0: 5 and 10 - no collision",
          body:
            "Look at the neighbours at `i = 0`. `5 > 0` is true - it moves right. But `10 < 0` is false: 10 also moves right. Two asteroids going the same way never meet, so nothing happens and the scan moves on.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "a",
              values: [5, 10, -5],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              label: "right neighbour moves left?",
              left: "10",
              op: "<",
              right: "0",
              result: "False",
              verdictText: "no collision at this pair",
            },
          ],
        },
        {
          title: "i = 1: 10 and -5 will collide",
          body:
            "Now the neighbours are `10` and `-5`: `10 > 0` and `-5 < 0`, so they move toward each other. Before deciding who survives, compute what is left of them: `10 + (-5) = 5`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "a",
              values: [5, 10, -5],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "s = a[i] + a[i+1]", left: "10", op: "+", right: "-5", result: "5" },
          ],
        },
        {
          title: "Sum 5 > 0 → the right one explodes",
          body:
            "The combined size is positive, so the left-moving `-5` is the smaller one: delete it at index 2. The array becomes `[5, 10]`, and `changed = True` sends the scan back to the start.\n\nHad the sum been negative the left asteroid would be deleted instead, and a sum of 0 would remove both - `[8, -8]` cancels completely.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "a after del a[2]", values: [5, 10], caption: "-5 exploded" },
            { kind: "vars", items: [{ name: "changed", value: "True", state: "active" }] },
          ],
        },
        {
          title: "Rescan: nothing collides",
          body:
            "A fresh pass starts at `i = 0`. The pair `5, 10` both move right, so it is skipped - and there is no other pair. The pass ends without ever setting `changed`, so the while loop exits.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "a",
              values: [5, 10],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "changed", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Return [5, 10]",
          body:
            "No adjacent pair moves toward each other anymore, so `a` is the final state. Correct - but every deletion restarts the scan, which makes this O(n²) on inputs like `[1, -1, 1, -1, ...]`.",
          pseudoLine: 13,
          codeLine: 16,
          visual: [
            { kind: "array", label: "a", values: [5, 10], states: { 0: "found", 1: "found" } },
            { kind: "answer", label: "return", value: "[5, 10]" },
          ],
        },
      ],
    },
    {
      id: "stack",
      name: "Stack simulation",
      tagline: "Keep the survivors on a stack; a left-mover fights the top until one of them dies.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []",
        "for x in asteroids:",
        "    alive = True",
        "    while alive and stack and x < 0 < stack[-1]:",
        "        if stack[-1] < -x:",
        "            stack.pop()          # top explodes, x keeps going",
        "        elif stack[-1] == -x:",
        "            stack.pop()          # both explode",
        "            alive = False",
        "        else:",
        "            alive = False        # x explodes",
        "    if alive:",
        "        stack.append(x)",
        "return stack",
      ],
      code: `def asteroid_collision(asteroids):
    stack = []
    for x in asteroids:
        alive = True
        while alive and stack and x < 0 < stack[-1]:
            if stack[-1] < -x:
                stack.pop()
            elif stack[-1] == -x:
                stack.pop()
                alive = False
            else:
                alive = False
        if alive:
            stack.append(x)
    return stack`,
      steps: [
        {
          title: "Empty stack, next asteroid 10",
          body:
            "Read the asteroids left to right. The stack holds the asteroids still standing: a positive asteroid piles up, and a negative newcomer fights the top while the top is positive.\n\nNothing is on the stack yet, so the first asteroid has nothing to collide with.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "asteroids",
              values: [10, 2, -5],
              states: { 0: "active" },
              pointers: [{ name: "next", index: 0 }],
            },
            { kind: "stack", label: "stack", items: [] },
          ],
        },
        {
          title: "10 moves right → push",
          body:
            "`10` is positive. A right-mover can never collide with something already behind it, so the while condition `x < 0 < stack[-1]` is false right away - no fight - and it is appended.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "asteroids",
              values: [10, 2, -5],
              states: { 0: "active" },
              pointers: [{ name: "next", index: 0 }],
            },
            {
              kind: "calc",
              left: "10",
              op: "<",
              right: "0",
              result: "False",
              verdictText: "not moving left → no collision",
            },
            { kind: "stack", label: "stack", items: [{ value: "10", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "2 moves right → push",
          body: "Same for `2`: it joins the stack. Now `[10, 2]` waits for what comes next, and the top is `2`.",
          pseudoLine: 13,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "asteroids",
              values: [10, 2, -5],
              states: { 1: "active" },
              pointers: [{ name: "next", index: 1 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "10" }, { value: "2", state: "active" }], topLabel: "top = 2" },
          ],
        },
        {
          title: "-5 arrives → collision with the top",
          body:
            "`-5` moves left. The top is `2`, moving right: `-5 < 0 < 2` is true, so they are on a collision course. Before any popping, compare the sizes - the newcomer's size is `|-5| = 5`, the top's is `2`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "asteroids",
              values: [10, 2, -5],
              states: { 2: "active" },
              pointers: [{ name: "next", index: 2 }],
            },
            { kind: "stack", label: "stack", items: [{ value: "10" }, { value: "2", state: "compare" }], topLabel: "top = 2" },
            {
              kind: "vars",
              items: [
                { name: "x", value: "-5", state: "active" },
                { name: "|x|", value: "5" },
              ],
            },
          ],
        },
        {
          title: "Compare 2 with 5",
          body:
            "The top is smaller: `2 < 5`. So the top asteroid explodes - `-5` survives this round and keeps moving left.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "10" }, { value: "2", state: "compare" }], topLabel: "top = 2" },
            { kind: "calc", left: "2", op: "<", right: "5", result: "True", verdictText: "top is smaller → top explodes" },
          ],
        },
        {
          title: "Pop 2 → stack [10]",
          body:
            "`stack.pop()` removes the 2. `-5` is still alive, so the while loop runs again - now the top is 10.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "10", state: "active" }], topLabel: "top = 10" },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "2", state: "muted" },
                { name: "x", value: "-5", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Compare 10 with 5",
          body:
            "The while condition still holds: the top `10` is positive. First branch - is `10 < 5`? No, so the top does not explode this time.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "10", state: "compare" }], topLabel: "top = 10" },
            { kind: "calc", left: "10", op: "<", right: "5", result: "False" },
          ],
        },
        {
          title: "Equal sizes? 10 == 5 → no",
          body:
            "Second branch: `10 == 5`? Also no. Neither case where the top dies applies, so the only outcome left is that the newcomer dies.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "10", state: "compare" }], topLabel: "top = 10" },
            { kind: "calc", left: "10", op: "==", right: "5", result: "False" },
          ],
        },
        {
          title: "-5 explodes → nothing pushed",
          body:
            "The else branch sets `alive = False`. Since `if alive` is false, `-5` is never appended - the stack stays `[10]`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "10" }], topLabel: "top" },
            {
              kind: "vars",
              items: [
                { name: "alive", value: "False", state: "muted" },
                { name: "x", value: "-5", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return [10]",
          body:
            "No asteroids left, so the stack is the answer. Every asteroid is pushed at most once and popped at most once → O(n).\n\nThe other examples: `[5, 10, -5]` → `[5, 10]` (-5 loses to 10) and `[8, -8]` → `[]` (equal sizes pop each other).",
          pseudoLine: 14,
          codeLine: 15,
          visual: [
            { kind: "stack", label: "stack (final)", items: [{ value: "10", state: "found" }], topLabel: "top" },
            { kind: "answer", label: "return", value: "[10]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
