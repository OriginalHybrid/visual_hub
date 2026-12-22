import type { Lesson } from "../../lib/types";

export const numberOfBurgers: Lesson = {
  question: 1276,
  statement:
    "A Big Mac uses 4 tomato slices and 1 cheese slice; a Small Mac uses 2 tomato slices and 1 cheese slice. Given `tomatoSlices` and `cheeseSlices`, return `[big, small]` using every slice exactly - or `[]` if impossible.",
  example: {
    input: "tomatoSlices = 16, cheeseSlices = 7",
    output: "[1, 6]",
    explanation: "1 Big Mac + 6 Small Macs use 4+12 = 16 tomato slices and 7 cheese slices.",
  },
  tags: ["Math"],
  approaches: [
    {
      id: "algebra",
      name: "Solve the equations",
      tagline: "Every burger takes one cheese, so cheese = total burgers - solve directly.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "if tomatoSlices is odd: return []",
        "big = tomatoSlices//2 - cheeseSlices",
        "small = cheeseSlices - big",
        "if big >= 0 and small >= 0: return [big, small]",
        "return []",
      ],
      code: `def num_burgers(tomato_slices, cheese_slices):
    if tomato_slices % 2:
        return []
    big = tomato_slices // 2 - cheese_slices
    small = cheese_slices - big
    if big < 0 or small < 0:
        return []
    return [big, small]`,
      steps: [
        {
          title: "Two equations",
          body:
            "Let `b` = Big Macs and `s` = Small Macs. Every burger uses exactly one cheese: `b + s = cheeseSlices`. Tomatoes give `4b + 2s = tomatoSlices`.\n\nSubtracting twice the first from the second: `2b = tomato − 2·cheese`, so `b = tomato/2 − cheese`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "equations", entries: [{ key: "b + s", value: "cheese" }, { key: "4b + 2s", value: "tomato" }] },
          ],
        },
        {
          title: "Tomato slices must be even",
          body: "Both burger types use an even number of tomato slices, so an odd `tomatoSlices` is impossible: return `[]` immediately.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [{ kind: "calc", left: "16 % 2", op: "=", right: "", result: "0", verdict: "match", verdictText: "even - continue" }],
        },
        {
          title: "big = 16/2 − 7 = 1",
          body: "Plug in: `big = 8 − 7 = 1`. One Big Mac.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "8", op: "−", right: "7", result: "1", verdictText: "big" },
          ],
        },
        {
          title: "small = 7 − 1 = 6",
          body:
            "The rest are Small Macs: `small = cheeseSlices − big = 6`. Both are non-negative, so `[1, 6]` is the answer.\n\nCheck: 4·1 + 2·6 = 16 tomato, 1 + 6 = 7 cheese. ✓",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "7", op: "−", right: "1", result: "6", verdictText: "small" },
            { kind: "calc", left: "4·1 + 2·6", op: "=", right: "", result: "16", verdict: "match", verdictText: "tomato check" },
            { kind: "answer", label: "return", value: "[1, 6]" },
          ],
        },
      ],
    },
    {
      id: "scan-big",
      name: "Try every Big Mac count",
      tagline: "The literal search: for each possible big, see if the rest fits.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for big in 0 .. tomatoSlices//4:",
        "    remaining_tomato = tomatoSlices - 4*big",
        "    remaining_cheese = cheeseSlices - big",
        "    if remaining_tomato == 2*remaining_cheese:",
        "        return [big, remaining_cheese]",
        "return []",
      ],
      code: `def num_burgers(tomato_slices, cheese_slices):
    for big in range(tomato_slices // 4 + 1):
        remaining_tomato = tomato_slices - 4 * big
        remaining_cheese = cheese_slices - big
        if remaining_tomato == 2 * remaining_cheese and remaining_cheese >= 0:
            return [big, remaining_cheese]
    return []`,
      steps: [
        {
          title: "big = 0",
          body:
            "If every burger is a Small Mac, we need `tomato == 2·cheese`: 16 vs 14 → no. Move on.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "16", op: "==", right: "2·7 = 14", result: "False", verdict: "too-small", verdictText: "not all small" },
          ],
        },
        {
          title: "big = 1: 12 tomato, 6 cheese",
          body: "Remove one Big Mac: `remaining_tomato = 12`, `remaining_cheese = 6`. `12 == 2·6` → true, return `[1, 6]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "12", op: "==", right: "12", result: "True", verdict: "match", verdictText: "match" },
            { kind: "vars", items: [{ name: "big", value: "1" }, { name: "small", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Same answer, O(n) vs O(1)",
          body:
            "The scan is easy to reason about but the algebra version solves the same check in one step.\n\nFor 16/7 both give `[1, 6]`.",
          pseudoLine: 5,
          codeLine: 6,
          note: { kind: "tip", title: "Both correct", text: "Looping over big is just the equations evaluated for each candidate." },
          visual: [{ kind: "answer", label: "return", value: "[1, 6]" }],
        },
      ],
    },
  ],
};
