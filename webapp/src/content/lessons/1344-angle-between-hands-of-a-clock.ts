import type { Lesson } from "../../lib/types";

export const angleBetweenHandsOfAClock: Lesson = {
  question: 1344,
  statement:
    "Given two integers `hour` and `minutes`, return the smaller angle (in degrees) formed between the hour hand and the minute hand of a clock at that time.",
  example: {
    input: "hour = 12, minutes = 30",
    output: "165",
    explanation:
      "At 12:30 the minute hand points at 6 (180°) and the hour hand sits halfway between 12 and 1 (15°). The smaller gap is 180 − 15 = 165°; the other arc is 195°.",
  },
  tags: ["Math"],
  approaches: [
    {
      id: "minute-marks",
      name: "Minute marks",
      tagline: "Measure both hands in minute marks on the dial, then convert marks to degrees.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "hour_pos = (hour % 12) * 5 + minutes / 12",
        "minute_pos = minutes",
        "diff = abs(hour_pos - minute_pos)",
        "smaller = min(diff, 60 - diff)",
        "return smaller * 6",
      ],
      code: `def angle_clock(hour, minutes):
    hour_pos = (hour % 12) * 5 + minutes / 12.0
    minute_pos = minutes
    diff = abs(hour_pos - minute_pos)
    smaller = min(diff, 60 - diff)
    return smaller * 6`,
      steps: [
        {
          title: "The dial is a 60-mark ruler",
          body:
            "Think of the clock face as 60 minute marks. The minute hand jumps 1 mark per minute, and the hour hand covers 5 marks per hour.\n\nBecause the hour hand keeps drifting, it also gains `5 / 60 = 1/12` of a mark per minute.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "marks per hour", left: "60", op: "÷", right: "12", result: "5" },
            {
              kind: "vars",
              items: [
                { name: "hour", value: "12" },
                { name: "minutes", value: "30" },
              ],
            },
          ],
        },
        {
          title: "Hour hand: 0 + 2.5 marks",
          body:
            "`hour % 12` folds 12 back to 0, then `× 5` gives the whole-hour position. The drift is `minutes / 12`.\n\nAt 12:30: `0 × 5 + 30 / 12 = 0 + 2.5 = 2.5` marks.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "calc",
              label: "hour_pos",
              left: "(12 % 12) × 5",
              op: "+",
              right: "30 ÷ 12",
              result: "2.5",
            },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "2.5",
              result: "2.5",
            },
            { kind: "vars", items: [{ name: "hour_pos", value: "2.5", state: "new" }] },
          ],
        },
        {
          title: "Minute hand: mark 30",
          body:
            "The minute hand needs no arithmetic - 30 minutes means mark 30.\n\nSo the two hands sit at marks 2.5 and 30 on the same dial.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "hour_pos", value: "2.5" },
                { name: "minute_pos", value: "30", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Gap: 30 − 2.5 = 27.5",
          body:
            "Subtract and take the absolute value: `|2.5 - 30| = 27.5` marks.\n\nThat is one arc between the hands.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "diff", left: "30", op: "−", right: "2.5", result: "27.5" },
            { kind: "vars", items: [{ name: "diff", value: "27.5", state: "new" }] },
          ],
        },
        {
          title: "The other arc: 60 − 27.5 = 32.5",
          body:
            "The two hands always split the dial into two arcs that add up to 60 marks.\n\nSo the second arc is `60 - 27.5 = 32.5` marks - the problem asks for the smaller one.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "60", op: "−", right: "27.5", result: "32.5" },
            {
              kind: "vars",
              items: [
                { name: "diff", value: "27.5" },
                { name: "60 − diff", value: "32.5" },
                { name: "smaller", value: "27.5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Convert: 27.5 × 6 = 165°",
          body:
            "One mark is `360 / 60 = 6°`, so multiply the smaller arc: `27.5 × 6 = 165°`.\n\nThat is the answer for 12:30.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "360", op: "÷", right: "60", result: "6" },
            { kind: "calc", left: "27.5", op: "×", right: "6", result: "165", verdict: "match" },
            { kind: "answer", label: "return", value: "165", sub: "degrees on the smaller arc" },
          ],
        },
      ],
    },
    {
      id: "hand-angles",
      name: "Hand angles in degrees",
      tagline: "Compute each hand's angle from 12 o'clock directly, then keep the smaller of the two arcs.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "hour_angle = (hour % 12) * 30 + minutes * 0.5",
        "minute_angle = minutes * 6",
        "diff = abs(hour_angle - minute_angle)",
        "return min(diff, 360 - diff)",
      ],
      code: `def angle_clock(hour, minutes):
    hour_angle = (hour % 12) * 30 + minutes * 0.5
    minute_angle = minutes * 6
    diff = abs(hour_angle - minute_angle)
    return min(diff, 360 - diff)`,
      steps: [
        {
          title: "Minute hand: 30 × 6 = 180",
          body:
            "The minute hand sweeps 360° in 60 minutes, so it moves `6°` per minute.\n\nAt 30 minutes it points at `30 × 6 = 180°` - straight down at 6.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "minute_angle", left: "30", op: "×", right: "6", result: "180" },
            { kind: "vars", items: [{ name: "minute_angle", value: "180", state: "new" }] },
          ],
        },
        {
          title: "Hour hand: 0 × 30 = 0",
          body:
            "Each hour is `360 / 12 = 30°`. First the whole hours: `hour % 12 = 0`, so `0 × 30 = 0°`.\n\nBut the hour hand does not sit still between hours - it drifts as the minutes pass.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "360", op: "÷", right: "12", result: "30" },
            { kind: "calc", left: "0", op: "×", right: "30", result: "0" },
            { kind: "vars", items: [{ name: "hour % 12", value: "0" }] },
          ],
        },
        {
          title: "Add the drift: 30 × 0.5 = 15",
          body:
            "In 60 minutes the hour hand covers the same 30° as one hour, so it drifts `0.5°` per minute. At 30 minutes: `30 × 0.5 = 15°`.\n\n`hour_angle = 0 + 15 = 15°` - a quarter of the way from 12 to 1.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "30", op: "×", right: "0.5", result: "15" },
            { kind: "calc", left: "0", op: "+", right: "15", result: "15" },
            { kind: "vars", items: [{ name: "hour_angle", value: "15", state: "new" }] },
          ],
        },
        {
          title: "Gap: 180 − 15 = 165",
          body:
            "Subtract and take the absolute value: `|15 - 180| = 165°`.\n\nThat is the arc going one way around the dial.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "diff", left: "180", op: "−", right: "15", result: "165" },
            {
              kind: "vars",
              items: [
                { name: "hour_angle", value: "15" },
                { name: "minute_angle", value: "180" },
                { name: "diff", value: "165", state: "new" },
              ],
            },
          ],
        },
        {
          title: "The other way: 360 − 165 = 195",
          body:
            "Going the other way around the dial covers the rest of the circle: `360 - 165 = 195°`.\n\nThe angle between two hands is always `min(diff, 360 - diff)`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "360", op: "−", right: "165", result: "195" },
            {
              kind: "vars",
              items: [
                { name: "diff", value: "165" },
                { name: "360 − diff", value: "195" },
              ],
            },
          ],
        },
        {
          title: "min(165, 195) = 165",
          body:
            "The smaller arc wins: `165°`.\n\nEvery hand angle is one multiplication, so the whole solution is constant time.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "vars", items: [{ name: "min(diff, 360 − diff)", value: "165", state: "found" }] },
            { kind: "answer", label: "return", value: "165", sub: "O(1) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "fractions",
      name: "Fractions of the dial",
      tagline: "Treat each hand as a fraction of one full turn, take the smaller gap, then scale by 360.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "hour_frac = (hour % 12 * 60 + minutes) / 720",
        "minute_frac = minutes / 60",
        "diff = abs(hour_frac - minute_frac)",
        "return min(diff, 1 - diff) * 360",
      ],
      code: `def angle_clock(hour, minutes):
    hour_frac = (hour % 12 * 60 + minutes) / 720
    minute_frac = minutes / 60
    diff = abs(hour_frac - minute_frac)
    return min(diff, 1 - diff) * 360`,
      steps: [
        {
          title: "One dial = one full turn",
          body:
            "Measure both hands as a fraction in `[0, 1)` of the dial. The hour hand finishes a turn every 12 hours = `720` minutes.\n\nAt 12:30, `720` minutes per turn is the scale for the hour hand.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", label: "minutes per hour-hand turn", left: "12", op: "×", right: "60", result: "720" },
            {
              kind: "vars",
              items: [
                { name: "hour", value: "12" },
                { name: "minutes", value: "30" },
              ],
            },
          ],
        },
        {
          title: "Hour: 30 ÷ 720 ≈ 0.0417",
          body:
            "Minutes elapsed on the dial: `12 % 12 × 60 + 30 = 0 + 30 = 30`.\n\nDivide by the 720-minute turn: `30 / 720 ≈ 0.0417` of the circle.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "calc", left: "0 × 60", op: "+", right: "30", result: "30" },
            { kind: "calc", left: "30", op: "÷", right: "720", result: "≈ 0.0417" },
            { kind: "vars", items: [{ name: "hour_frac", value: "≈ 0.0417", state: "new" }] },
          ],
        },
        {
          title: "Minute: 30 ÷ 60 = 0.5",
          body:
            "The minute hand turns once per hour: `minutes / 60`.\n\n`30 / 60 = 0.5` - exactly halfway around.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", left: "30", op: "÷", right: "60", result: "0.5" },
            {
              kind: "vars",
              items: [
                { name: "hour_frac", value: "≈ 0.0417" },
                { name: "minute_frac", value: "0.5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Gap: 0.5 − 0.0417 ≈ 0.4583",
          body:
            "Absolute difference: `|0.0417 - 0.5| ≈ 0.4583` of a turn.\n\nThat is one arc, as a fraction.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "diff", left: "0.5", op: "−", right: "0.0417", result: "≈ 0.4583" },
            { kind: "vars", items: [{ name: "diff", value: "≈ 0.4583", state: "new" }] },
          ],
        },
        {
          title: "Other arc: 1 − 0.4583 ≈ 0.5417",
          body:
            "The two arcs complete one full turn, so the second is `1 - diff`.\n\n`1 - 0.4583 ≈ 0.5417` - bigger than 0.4583, so it loses.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "1", op: "−", right: "0.4583", result: "≈ 0.5417" },
            {
              kind: "vars",
              items: [
                { name: "diff", value: "≈ 0.4583" },
                { name: "1 − diff", value: "≈ 0.5417" },
              ],
            },
          ],
        },
        {
          title: "≈ 0.4583 × 360 = 165",
          body:
            "Take the smaller fraction and scale it back to degrees: `0.4583 × 360 ≈ 165°`.\n\nThe exact value is `11/24 × 360 = 165°` - the same answer as the other approaches.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "0.4583", op: "×", right: "360", result: "≈ 165", verdict: "match" },
            { kind: "answer", label: "return", value: "165", sub: "O(1) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
