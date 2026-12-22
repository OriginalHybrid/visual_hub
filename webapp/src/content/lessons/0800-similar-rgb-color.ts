import type { Lesson } from "../../lib/types";

export const similarRGBColor: Lesson = {
  question: 800,
  statement:
    "Given a color string `color` in the form `#RRGGBB`, return the similar color in shorthand form: every channel must be a repeated hex digit (`00`, `11`, ... `ff`), and among all such colors it must minimize the sum of squared differences to the input channels. Return it in lowercase as `#rrggbb`.",
  example: {
    input: 'color = "#09f166"',
    output: '"#11ee66"',
    explanation:
      "Red 0x09 = 9 is closest to 0x11 = 17, green 0xf1 = 241 is closest to 0xee = 238, and blue 0x66 = 102 is already exact.",
  },
  tags: ["Math", "String", "Enumeration"],
  approaches: [
    {
      id: "try-all",
      name: "Try all 16 shorthands",
      tagline: "For each channel, test every repeated digit and keep the one with the smallest squared error.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "channels = [int(color[i:i+2], 16) for i in (1, 3, 5)]",
        'out = "#"',
        "for v in channels:",
        "    best, best_err = 0, v * v",
        "    for k in range(16):",
        "        err = (v - 17 * k) ** 2",
        "        if err < best_err:",
        "            best, best_err = k, err",
        '    out += format(17 * best, "02x")',
        "return out",
      ],
      code: `def similar_rgb(color):
    channels = [int(color[i:i + 2], 16) for i in (1, 3, 5)]
    out = "#"
    for v in channels:
        best, best_err = 0, v * v
        for k in range(16):
            err = (v - 17 * k) ** 2
            if err < best_err:
                best, best_err = k, err
        out += format(17 * best, "02x")
    return out`,
      steps: [
        {
          title: "Split into three channels",
          body:
            "Slice the string into pairs and read each one as hex: `0x09 = 9`, `0xf1 = 15·16 + 1 = 241`, `0x66 = 6·16 + 6 = 102`.\n\nThe channels are independent - each is a separate 0..255 → 0..255 problem.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "color",
              chars: true,
              values: ["#", "0", "9", "f", "1", "6", "6"],
              indexLabels: ["", "R", "R", "G", "G", "B", "B"],
              states: { 1: "active", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "R", value: "9", state: "active" },
                { name: "G", value: "241" },
                { name: "B", value: "102" },
              ],
            },
          ],
        },
        {
          title: "R = 9: test 00 = 0",
          body:
            "The shorthand values are the 16 repeated digits `17 * k`: 0x00 = 0, 0x11 = 17, ... 0xff = 255.\n\nStart with k = 0. The difference is `9 − 0 = 9`, the squared error `9 × 9 = 81`. Best so far: 00 with error 81.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "17k",
              values: [0, 17, 34, 51, 68, 85, 102, 119, 136, 153, 170, 187, 204, 221, 238, 255],
              indexLabels: ["00", "11", "22", "33", "44", "55", "66", "77", "88", "99", "aa", "bb", "cc", "dd", "ee", "ff"],
              states: { 0: "active" },
            },
            { kind: "calc", left: "9", op: "−", right: "0", result: "9" },
            { kind: "calc", left: "9", op: "×", right: "9", result: "81" },
            {
              kind: "vars",
              items: [
                { name: "best", value: "00 = 0" },
                { name: "best error", value: "81" },
              ],
            },
          ],
        },
        {
          title: "R = 9: 11 = 17 is closer",
          body:
            "Next candidate: `17 * 1 = 17`. Difference `9 − 17 = −8`, squared `−8 × −8 = 64`.\n\n64 < 81, so 11 becomes the new best.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "17k",
              values: [0, 17, 34, 51, 68, 85, 102, 119, 136, 153, 170, 187, 204, 221, 238, 255],
              indexLabels: ["00", "11", "22", "33", "44", "55", "66", "77", "88", "99", "aa", "bb", "cc", "dd", "ee", "ff"],
              states: { 0: "visited", 1: "active" },
            },
            { kind: "calc", left: "9", op: "−", right: "17", result: "−8" },
            {
              kind: "calc",
              left: "−8",
              op: "×",
              right: "−8",
              result: "64",
              verdict: "match",
              verdictText: "64 < 81 → new best",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "11 = 17", state: "found" },
                { name: "best error", value: "64" },
              ],
            },
          ],
        },
        {
          title: "R = 9: 22 = 34 is too far",
          body:
            "`9 − 34 = −25`, squared 625 - far worse than 64. For k ≥ 1 the distance |9 − 17k| only grows, so the remaining 13 candidates cannot beat 11.\n\nRed is settled: 0x11 = 17.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "17k",
              values: [0, 17, 34, 51, 68, 85, 102, 119, 136, 153, 170, 187, 204, 221, 238, 255],
              indexLabels: ["00", "11", "22", "33", "44", "55", "66", "77", "88", "99", "aa", "bb", "cc", "dd", "ee", "ff"],
              states: { 1: "found", 2: "active" },
            },
            { kind: "calc", left: "9", op: "−", right: "34", result: "−25" },
            {
              kind: "calc",
              left: "−25",
              op: "×",
              right: "−25",
              result: "625",
              verdict: "too-big",
              verdictText: "625 > 64 → keep 11",
            },
            { kind: "hash", label: "red winner", entries: [{ key: "11", value: "17", state: "found" }] },
          ],
        },
        {
          title: "G = 241: ee = 238 is closest so far",
          body:
            "Green 241 sits between 0xee = 238 and 0xff = 255. For k = 14: `241 − 238 = 3`, error `3 × 3 = 9`.\n\nThat beats every candidate seen so far, but the neighbour still has to be checked.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "17k",
              values: [0, 17, 34, 51, 68, 85, 102, 119, 136, 153, 170, 187, 204, 221, 238, 255],
              indexLabels: ["00", "11", "22", "33", "44", "55", "66", "77", "88", "99", "aa", "bb", "cc", "dd", "ee", "ff"],
              states: { 14: "active" },
            },
            { kind: "calc", left: "241", op: "−", right: "238", result: "3" },
            { kind: "calc", left: "3", op: "×", right: "3", result: "9" },
            {
              kind: "vars",
              items: [
                { name: "best", value: "ee = 238", state: "found" },
                { name: "best error", value: "9" },
              ],
            },
          ],
        },
        {
          title: "G = 241: ff = 255 is farther",
          body:
            "`241 − 255 = −14`, squared 196. Since 196 > 9, keep ee.\n\nEvery k below 14 has a distance larger than 3, so green is settled: 0xee = 238.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "17k",
              values: [0, 17, 34, 51, 68, 85, 102, 119, 136, 153, 170, 187, 204, 221, 238, 255],
              indexLabels: ["00", "11", "22", "33", "44", "55", "66", "77", "88", "99", "aa", "bb", "cc", "dd", "ee", "ff"],
              states: { 14: "found", 15: "active" },
            },
            { kind: "calc", left: "241", op: "−", right: "255", result: "−14" },
            {
              kind: "calc",
              left: "−14",
              op: "×",
              right: "−14",
              result: "196",
              verdict: "too-big",
              verdictText: "196 > 9 → keep ee",
            },
            { kind: "hash", label: "green winner", entries: [{ key: "ee", value: "238", state: "found" }] },
          ],
        },
        {
          title: "B = 102: 66 is exact",
          body:
            "`0x66 = 102` is already a repeated digit: `102 − 102 = 0`, error 0.\n\nNothing can beat a perfect match, so blue is settled immediately: 0x66 = 102.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "17k",
              values: [0, 17, 34, 51, 68, 85, 102, 119, 136, 153, 170, 187, 204, 221, 238, 255],
              indexLabels: ["00", "11", "22", "33", "44", "55", "66", "77", "88", "99", "aa", "bb", "cc", "dd", "ee", "ff"],
              states: { 6: "found" },
            },
            { kind: "calc", left: "102", op: "−", right: "102", result: "0" },
            {
              kind: "calc",
              left: "0",
              op: "×",
              right: "0",
              result: "0",
              verdict: "match",
              verdictText: "error 0 - cannot be beaten",
            },
            { kind: "hash", label: "blue winner", entries: [{ key: "66", value: "102", state: "found" }] },
          ],
        },
        {
          title: "Format each winner as two hex digits",
          body:
            "`format(17 * best, 02x)` prints each chosen value as its repeated-digit pair: 17 → 11, 238 → ee, 102 → 66.\n\nJoin them behind the #: `#11ee66`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "R", value: "17 → 11" },
                { name: "G", value: "238 → ee" },
                { name: "B", value: "102 → 66" },
              ],
            },
            {
              kind: "array",
              label: "similar",
              chars: true,
              values: ["#", "1", "1", "e", "e", "6", "6"],
              indexLabels: ["", "R", "R", "G", "G", "B", "B"],
              states: { 0: "muted", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found" },
            },
            { kind: "answer", label: "return", value: "#11ee66", sub: "16 · 3 = 48 candidates checked" },
          ],
        },
      ],
    },
    {
      id: "two-neighbours",
      name: "Compare the two neighbours",
      tagline: "A channel can only round down or up to the nearest multiple of 17 - compare those two and pick the closer.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        'out = "#"',
        "for pair in (color[1:3], color[3:5], color[5:7]):",
        "    v = int(pair, 16)",
        "    q, r = divmod(v, 17)          # v = 17q + r",
        "    if r <= 17 - r:              # closer to 17q",
        '        out += format(17 * q, "02x")',
        "    else:",
        '        out += format(17 * (q + 1), "02x")',
        "return out",
      ],
      code: `def similar_rgb(color):
    out = "#"
    for pair in (color[1:3], color[3:5], color[5:7]):
        v = int(pair, 16)
        q, r = divmod(v, 17)
        if r <= 17 - r:
            out += format(17 * q, "02x")
        else:
            out += format(17 * (q + 1), "02x")
    return out`,
      steps: [
        {
          title: "R = 9: divide by 17",
          body:
            "Every shorthand channel is `17 * k`, so the real question is which multiple of 17 is closest. `divmod(9, 17) = (0, 9)` means `9 = 17 * 0 + 9`.\n\nThe two neighbours of 9 are 0 (00) and 17 (11) - any other candidate is farther than one of them.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "17k",
              values: [0, 17, 34, 51, 68, 85, 102, 119, 136, 153, 170, 187, 204, 221, 238, 255],
              indexLabels: ["00", "11", "22", "33", "44", "55", "66", "77", "88", "99", "aa", "bb", "cc", "dd", "ee", "ff"],
              states: { 0: "active", 1: "active" },
            },
            { kind: "calc", left: "9", op: "//", right: "17", result: "0" },
            {
              kind: "hash",
              label: "neighbours",
              entries: [
                { key: "00", value: "0", state: "active" },
                { key: "11", value: "17", state: "active" },
              ],
            },
          ],
        },
        {
          title: "R: compare 9 with 17 − 9 = 8",
          body:
            "The lower neighbour is `r = 9` away, the upper one is `17 − 9 = 8` away.\n\n`9 <= 8` is false, so take the upper neighbour: `17 * (0 + 1) = 17`, which is 0x11.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "17", op: "−", right: "9", result: "8" },
            {
              kind: "vars",
              items: [
                { name: "distance to 00", value: "9" },
                { name: "distance to 11", value: "8", state: "found" },
                { name: "out", value: "#11", state: "new" },
              ],
            },
          ],
        },
        {
          title: "G = 241: q = 14, r = 3",
          body:
            "`241 // 17 = 14`, and `17 * 14 = 238`, so `r = 241 − 238 = 3`.\n\nThe neighbours are 238 (ee) and 255 (ff).",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "17k",
              values: [0, 17, 34, 51, 68, 85, 102, 119, 136, 153, 170, 187, 204, 221, 238, 255],
              indexLabels: ["00", "11", "22", "33", "44", "55", "66", "77", "88", "99", "aa", "bb", "cc", "dd", "ee", "ff"],
              states: { 14: "active", 15: "active" },
            },
            { kind: "calc", left: "241", op: "//", right: "17", result: "14" },
            { kind: "calc", left: "17", op: "×", right: "14", result: "238" },
            { kind: "calc", left: "241", op: "−", right: "238", result: "3" },
          ],
        },
        {
          title: "G: compare 3 with 17 − 3 = 14",
          body:
            "Lower distance 3, upper distance `17 − 3 = 14`.\n\n`3 <= 14` is true, so the lower neighbour wins: `17 * 14 = 238`, which is 0xee.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "17", op: "−", right: "3", result: "14" },
            {
              kind: "hash",
              label: "neighbours",
              entries: [
                { key: "ee", value: "238", state: "found" },
                { key: "ff", value: "255", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "out", value: "#11ee", state: "new" }] },
          ],
        },
        {
          title: "B = 102: q = 6, r = 0",
          body:
            "`102 // 17 = 6` exactly: `17 * 6 = 102` and `r = 102 − 102 = 0`.\n\nThe value already sits on a multiple of 17, so there is no decision to make.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "17k",
              values: [0, 17, 34, 51, 68, 85, 102, 119, 136, 153, 170, 187, 204, 221, 238, 255],
              indexLabels: ["00", "11", "22", "33", "44", "55", "66", "77", "88", "99", "aa", "bb", "cc", "dd", "ee", "ff"],
              states: { 6: "active" },
            },
            { kind: "calc", left: "102", op: "//", right: "17", result: "6" },
            { kind: "calc", left: "17", op: "×", right: "6", result: "102" },
            { kind: "calc", left: "102", op: "−", right: "102", result: "0" },
          ],
        },
        {
          title: "B: compare 0 with 17 − 0 = 17",
          body:
            "`0 <= 17` is clearly true, so blue uses `17 * 6 = 102` = 0x66.\n\nAll three pairs are chosen - `out` is now `#11ee66`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "17", op: "−", right: "0", result: "17" },
            {
              kind: "hash",
              label: "neighbours",
              entries: [
                { key: "66", value: "102", state: "found" },
                { key: "77", value: "119", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "out", value: "#11ee66", state: "new" }] },
          ],
        },
        {
          title: "Return #11ee66",
          body:
            "Three channels, each decided by one comparison - no loop over 16 candidates. This is O(1) time and O(1) space.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [{ kind: "answer", label: "return", value: "#11ee66", sub: "11 + ee + 66" }],
        },
      ],
    },
    {
      id: "round",
      name: "Round each channel",
      tagline: "The nearest multiple of 17 is just v / 17 rounded - one integer expression per channel.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        'out = "#"',
        "for pair in (color[1:3], color[3:5], color[5:7]):",
        "    v = int(pair, 16)",
        "    k = (v + 8) // 17        # round v / 17 to the nearest integer",
        '    out += format(17 * k, "02x")',
        "return out",
      ],
      code: `def similar_rgb(color):
    out = "#"
    for pair in (color[1:3], color[3:5], color[5:7]):
        v = int(pair, 16)
        k = (v + 8) // 17
        out += format(17 * k, "02x")
    return out`,
      steps: [
        {
          title: "Why (v + 8) // 17?",
          body:
            "The shorthand values are `17k`, so we need `k = round(v / 17)`. In integer math, adding half the divisor and flooring does exactly that: `(v + 8) // 17`.\n\nA tie between two multiples would need remainder 8.5, impossible for an integer v - so 8 is safe. For v = 9: `9 + 8 = 17`, `17 // 17 = 1`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "9", op: "+", right: "8", result: "17" },
            { kind: "calc", left: "17", op: "//", right: "17", result: "1" },
            {
              kind: "array",
              label: "17k",
              values: [0, 17, 34, 51, 68, 85, 102, 119, 136, 153, 170, 187, 204, 221, 238, 255],
              indexLabels: ["00", "11", "22", "33", "44", "55", "66", "77", "88", "99", "aa", "bb", "cc", "dd", "ee", "ff"],
              states: { 1: "active" },
            },
            { kind: "vars", items: [{ name: "k", value: "1", state: "found" }] },
          ],
        },
        {
          title: "R: 17 · 1 = 17 → 11",
          body:
            "Multiply back: `17 * 1 = 17`, printed as `11`. Red is done in two lines.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "17", op: "×", right: "1", result: "17" },
            { kind: "hash", label: "red", entries: [{ key: "11", value: "17", state: "found" }] },
          ],
        },
        {
          title: "G: (241 + 8) // 17 = 14",
          body:
            "`241 + 8 = 249`, and `249 // 17 = 14` because `17 * 14 = 238` and `17 * 15 = 255`.\n\nRemember that 241 is 3 above 238 but 14 below 255 - that is why it rounds down.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "241", op: "+", right: "8", result: "249" },
            { kind: "calc", left: "249", op: "//", right: "17", result: "14" },
            {
              kind: "array",
              label: "17k",
              values: [0, 17, 34, 51, 68, 85, 102, 119, 136, 153, 170, 187, 204, 221, 238, 255],
              indexLabels: ["00", "11", "22", "33", "44", "55", "66", "77", "88", "99", "aa", "bb", "cc", "dd", "ee", "ff"],
              states: { 14: "active" },
            },
            { kind: "vars", items: [{ name: "k", value: "14", state: "found" }] },
          ],
        },
        {
          title: "G: 17 · 14 = 238 → ee",
          body: "`17 * 14 = 238`, printed as `ee`. Green is done.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "17", op: "×", right: "14", result: "238" },
            { kind: "hash", label: "green", entries: [{ key: "ee", value: "238", state: "found" }] },
          ],
        },
        {
          title: "B: (102 + 8) // 17 = 6",
          body:
            "`102 + 8 = 110`, and `110 // 17 = 6` because `17 * 6 = 102 ≤ 110 < 119`.\n\nThe +8 can never overshoot: for any integer v, `(v + 8) // 17` equals `round(v / 17)` exactly.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "102", op: "+", right: "8", result: "110" },
            { kind: "calc", left: "110", op: "//", right: "17", result: "6" },
            {
              kind: "array",
              label: "17k",
              values: [0, 17, 34, 51, 68, 85, 102, 119, 136, 153, 170, 187, 204, 221, 238, 255],
              indexLabels: ["00", "11", "22", "33", "44", "55", "66", "77", "88", "99", "aa", "bb", "cc", "dd", "ee", "ff"],
              states: { 6: "active" },
            },
            { kind: "vars", items: [{ name: "k", value: "6", state: "found" }] },
          ],
        },
        {
          title: "B: 17 · 6 = 102 → 66",
          body: "`17 * 6 = 102`, printed as `66`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "17", op: "×", right: "6", result: "102" },
            { kind: "hash", label: "blue", entries: [{ key: "66", value: "102", state: "found" }] },
          ],
        },
        {
          title: "Return #11ee66",
          body:
            "Concatenate the three pairs behind the #: `#11ee66`.\n\nOne division, one multiplication and one format per channel - the whole solution is O(1) time and O(1) space.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [{ kind: "answer", label: "return", value: "#11ee66", sub: "11 + ee + 66" }],
        },
      ],
    },
  ],
};
