import type { Lesson } from "../../lib/types";

const gain = [-5, 1, 5, 0, -7];

export const findTheHighestAltitude: Lesson = {
  question: 1732,
  statement:
    "A biker rides over `n + 1` points on a road. The biker starts at point 0 with altitude 0, and `gain[i]` is the net altitude change between points `i` and `i + 1`. Return the highest altitude the biker reaches.",
  example: {
    input: "gain = [-5, 1, 5, 0, -7]",
    output: "1",
    explanation: "Altitudes are 0, -5, -4, 1, 1, -6 - the highest is 1.",
  },
  tags: ["Array", "Prefix Sum"],
  approaches: [
    {
      id: "build-altitudes",
      name: "Build all altitudes",
      tagline: "Materialise every altitude in a list, then take its maximum.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: ["altitudes = [0]", "for g in gain:", "    altitudes.append(altitudes[-1] + g)", "return max(altitudes)"],
      code: `def largest_altitude(gain):
    altitudes = [0]
    for g in gain:
        altitudes.append(altitudes[-1] + g)
    return max(altitudes)`,
      steps: [
        {
          title: "Start at altitude 0",
          body:
            "Point 0 is at altitude 0, so the list begins with `[0]`. Each gain will be added to the last value in the list to produce the next altitude.\n\nAfter the loop the list holds `n + 1` altitudes - then a single `max` finishes the job.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "gain", values: gain, pointers: [{ name: "g", index: 0 }], states: { 0: "active" } },
            { kind: "array", label: "altitudes", values: [0] },
          ],
        },
        {
          title: "g = −5: 0 + (−5) = −5",
          body:
            "The first gain is negative: the road drops 5. Add it to the last altitude, 0, and append the result.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "gain", values: gain, pointers: [{ name: "g", index: 0 }], states: { 0: "active" } },
            { kind: "calc", left: "0", op: "+", right: "(−5)", result: "−5" },
            { kind: "array", label: "altitudes", values: [0, -5], states: { 1: "active" } },
          ],
        },
        {
          title: "g = 1: −5 + 1 = −4",
          body: "A climb of 1 lifts the biker from −5 to −4.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "gain", values: gain, pointers: [{ name: "g", index: 1 }], states: { 0: "visited", 1: "active" } },
            { kind: "calc", left: "−5", op: "+", right: "1", result: "−4" },
            { kind: "array", label: "altitudes", values: [0, -5, -4], states: { 2: "active" } },
          ],
        },
        {
          title: "g = 5: −4 + 5 = 1",
          body:
            "The biggest climb so far: from −4 up to 1. The biker is now above the starting altitude for the first time.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "gain", values: gain, pointers: [{ name: "g", index: 2 }], states: { 0: "visited", 1: "visited", 2: "active" } },
            { kind: "calc", left: "−4", op: "+", right: "5", result: "1" },
            { kind: "array", label: "altitudes", values: [0, -5, -4, 1], states: { 3: "active" } },
          ],
        },
        {
          title: "g = 0: 1 + 0 = 1",
          body: "Flat road - the altitude does not change, but a new entry is still appended.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "gain", values: gain, pointers: [{ name: "g", index: 3 }], states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" } },
            { kind: "calc", left: "1", op: "+", right: "0", result: "1" },
            { kind: "array", label: "altitudes", values: [0, -5, -4, 1, 1], states: { 3: "found", 4: "active" } },
          ],
        },
        {
          title: "g = −7: 1 + (−7) = −6",
          body: "The final descent drops the biker to −6, the lowest point of the ride.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "gain", values: gain, pointers: [{ name: "g", index: 4 }], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" } },
            { kind: "calc", left: "1", op: "+", right: "(−7)", result: "−6" },
            { kind: "array", label: "altitudes", values: [0, -5, -4, 1, 1, -6], states: { 3: "found", 4: "found", 5: "active" } },
          ],
        },
        {
          title: "max = 1",
          body:
            "Scan the finished list: `max([0, -5, -4, 1, 1, -6]) = 1`. Both 1s are peaks (the second is the flat point after the climb).\n\nThe answer is correct, but we stored six numbers to find one. The next approach keeps only two.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "altitudes", values: [0, -5, -4, 1, 1, -6], states: { 3: "found", 4: "found" } },
            { kind: "answer", label: "return", value: "1", sub: "max altitude reached" },
          ],
        },
      ],
    },
    {
      id: "running-max",
      name: "Running sum + max",
      tagline: "One pass: update the current altitude, then keep the best seen so far.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "altitude = highest = 0",
        "for g in gain:",
        "    altitude += g",
        "    highest = max(highest, altitude)",
        "return highest",
      ],
      code: `def largest_altitude(gain):
    altitude = highest = 0
    for g in gain:
        altitude += g
        highest = max(highest, altitude)
    return highest`,
      steps: [
        {
          title: "Two variables, both 0",
          body:
            "`altitude` is where the biker is right now; `highest` is the best altitude seen so far. Both start at 0 - point 0 is the first altitude, so it is also the first candidate maximum.\n\nNo list is needed: the old altitudes are never used again.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "gain", values: gain, pointers: [{ name: "g", index: 0 }], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "altitude", value: "0" },
                { name: "highest", value: "0" },
              ],
            },
          ],
        },
        {
          title: "g = −5: 0 + (−5) = −5",
          body: "Add the first gain to the current altitude. Nothing is compared yet - just the sum.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "gain", values: gain, pointers: [{ name: "g", index: 0 }], states: { 0: "active" } },
            { kind: "calc", label: "altitude += g", left: "0", op: "+", right: "(−5)", result: "−5" },
            {
              kind: "vars",
              items: [
                { name: "altitude", value: "−5", state: "new" },
                { name: "highest", value: "0" },
              ],
            },
          ],
        },
        {
          title: "max(0, −5) = 0 - no change",
          body:
            "Compare the new altitude with the best: `max(0, -5) = 0`. The descent did not produce a new record, so `highest` stays 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "gain", values: gain, pointers: [{ name: "g", index: 0 }], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "altitude", value: "−5" },
                { name: "max(0, −5)", value: "0" },
                { name: "highest", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "g = 1: −5 + 1 = −4; max stays 0",
          body:
            "Next gain: `-5 + 1 = -4`. Then `max(0, -4) = 0` - still below the starting altitude, so `highest` is untouched.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "gain", values: gain, pointers: [{ name: "g", index: 1 }], states: { 0: "visited", 1: "active" } },
            { kind: "calc", label: "altitude += g", left: "−5", op: "+", right: "1", result: "−4" },
            {
              kind: "vars",
              items: [
                { name: "altitude", value: "−4", state: "new" },
                { name: "highest", value: "max(0, −4) = 0" },
              ],
            },
          ],
        },
        {
          title: "g = 5: −4 + 5 = 1",
          body: "The big climb: `-4 + 5 = 1`. The biker is now 1 above the start - a possible new record.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "gain", values: gain, pointers: [{ name: "g", index: 2 }], states: { 0: "visited", 1: "visited", 2: "active" } },
            { kind: "calc", label: "altitude += g", left: "−4", op: "+", right: "5", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "altitude", value: "1", state: "new" },
                { name: "highest", value: "0" },
              ],
            },
          ],
        },
        {
          title: "New highest: max(0, 1) = 1",
          body:
            "1 beats 0, so `highest` becomes 1. This is the only update in the whole ride - the check `max(highest, altitude)` decides it in one line.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "gain", values: gain, pointers: [{ name: "g", index: 2 }], states: { 0: "visited", 1: "visited", 2: "visited" } },
            {
              kind: "vars",
              items: [
                { name: "altitude", value: "1" },
                { name: "max(0, 1)", value: "1" },
                { name: "highest", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "g = 0: 1 + 0 = 1; max(1, 1) = 1",
          body: "Flat road. The altitude is still 1, and `max(1, 1)` keeps 1.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "gain", values: gain, pointers: [{ name: "g", index: 3 }], states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" } },
            { kind: "calc", label: "altitude += g", left: "1", op: "+", right: "0", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "altitude", value: "1" },
                { name: "highest", value: "max(1, 1) = 1" },
              ],
            },
          ],
        },
        {
          title: "g = −7: 1 + (−7) = −6; max stays 1",
          body:
            "The last descent: `1 + (-7) = -6`. Compare: `max(1, -6) = 1`. The peak from earlier is still the winner.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "gain", values: gain, pointers: [{ name: "g", index: 4 }], states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" } },
            { kind: "calc", label: "altitude += g", left: "1", op: "+", right: "(−7)", result: "−6" },
            {
              kind: "vars",
              items: [
                { name: "altitude", value: "−6", state: "new" },
                { name: "highest", value: "max(1, −6) = 1" },
              ],
            },
          ],
        },
        {
          title: "Return highest = 1",
          body:
            "The loop ends and `highest` holds 1. One pass, two integers - the optimal O(n) time and O(1) space.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "gain", values: gain, states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" } },
            {
              kind: "vars",
              items: [
                { name: "altitude", value: "−6" },
                { name: "highest", value: "1", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "1", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
