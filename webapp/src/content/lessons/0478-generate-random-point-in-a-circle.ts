import type { Lesson } from "../../lib/types";

export const generateRandomPointInACircle: Lesson = {
  question: 478,
  statement:
    "Given the `radius` and center (`x_center`, `y_center`) of a circle, return a uniformly random point inside it. Implement `randPoint()`: every point inside the circle must be equally likely per unit area, and no point outside may ever be returned.",
  example: {
    input: "radius = 1, x_center = 0, y_center = 0",
    output: "[0.5, -0.6]  (one possible point)",
    explanation:
      "Any point with (x − x_center)² + (y − y_center)² ≤ radius² is valid - and equal areas must receive equal probability, not merely equal ranges of x and y.",
  },
  tags: ["Math", "Geometry", "Randomized", "Rejection Sampling"],
  approaches: [
    {
      id: "rejection-sampling",
      name: "Rejection sampling",
      tagline: "Draw uniformly in the square, throw away everything outside the circle.",
      time: "O(1) expected",
      space: "O(1)",
      pseudocode: [
        "repeat forever:",
        "    x = uniform(-radius, radius)",
        "    y = uniform(-radius, radius)",
        "    if x*x + y*y <= radius*radius:",
        "        return (x + x_center, y + y_center)",
      ],
      code: `import random

def rand_point(radius, x_center, y_center):
    while True:
        x = random.uniform(-radius, radius)
        y = random.uniform(-radius, radius)
        if x * x + y * y <= radius * radius:
            return [x + x_center, y + y_center]`,
      steps: [
        {
          title: "Sample a square, keep the circle",
          body:
            "Drawing x and y independently in [−r, r] gives a point uniform over the square of side 2r - and that square contains the whole circle.\n\nCircle area is πr² ≈ 3.14 and square area is (2r)² = 4, so a draw is accepted with probability 3.14 / 4 ≈ 0.785. Simple and unbiased - but the number of draws is random.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "the square around the circle",
              rows: [
                ["·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·"],
                ["·", "·", "·", "·", "·"],
              ],
              states: {
                "0,0": "muted", "0,1": "muted", "0,2": "found", "0,3": "muted", "0,4": "muted",
                "1,0": "muted", "1,1": "found", "1,2": "found", "1,3": "found", "1,4": "muted",
                "2,0": "found", "2,1": "found", "2,2": "found", "2,3": "found", "2,4": "found",
                "3,0": "muted", "3,1": "found", "3,2": "found", "3,3": "found", "3,4": "muted",
                "4,0": "muted", "4,1": "muted", "4,2": "found", "4,3": "muted", "4,4": "muted",
              },
              caption: "sketch: circle (green) inside the square · the circle covers π/4 ≈ 78.5% of it",
            },
            {
              kind: "vars",
              items: [
                { name: "radius", value: "1" },
                { name: "square area", value: "2 × 2 = 4" },
                { name: "circle area", value: "π ≈ 3.14" },
              ],
            },
            { kind: "calc", label: "acceptance ratio", left: "3.14", op: "/", right: "4", result: "0.785" },
          ],
        },
        {
          title: "Draw 1: x = 0.9, y = 0.8",
          body:
            "Each coordinate is uniform in [−1, 1]. First draw: `x = 0.9`, `y = 0.8` - a point in the upper-right corner of the square.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "draw", value: "#1" },
                { name: "x", value: "0.9" },
                { name: "y", value: "0.8" },
              ],
            },
          ],
        },
        {
          title: "Check: 0.81 + 0.64 = 1.45",
          body:
            "The circle test is `x² + y² ≤ r²`. Square each coordinate first: 0.9² = 0.81 and 0.8² = 0.64, so the sum is 1.45.\n\nOnly now do we compare it with r² = 1.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "x²", value: "0.81" },
                { name: "y²", value: "0.64" },
                { name: "r²", value: "1" },
              ],
            },
            { kind: "calc", left: "0.81", op: "+", right: "0.64", result: "1.45" },
          ],
        },
        {
          title: "1.45 > 1 → reject, draw again",
          body:
            "The point is outside the circle, so the `while` loop throws it away and repeats. Discarding is what keeps the result unbiased - nothing is squashed or moved inside.\n\nWith acceptance probability 0.785, the expected number of draws per accepted point is 1 / 0.785 ≈ 1.27.",
          pseudoLine: 1,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why rejection stays uniform",
            text: "Every point of the square is equally likely; keeping only the points inside the circle leaves exactly the uniform distribution over the circle. The only cost is the extra draws.",
          },
          visual: [
            {
              kind: "calc",
              left: "0.81",
              op: "+",
              right: "0.64",
              result: "1.45",
              verdict: "too-big",
              verdictText: "1.45 > r² = 1 → outside",
            },
            { kind: "vars", items: [{ name: "decision", value: "reject", state: "muted" }, { name: "draw", value: "#1" }] },
          ],
        },
        {
          title: "Draw 2: x = 0.5, y = -0.6",
          body: "Try again: `x = 0.5`, `y = -0.6` - lower right this time.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "draw", value: "#2" },
                { name: "x", value: "0.5" },
                { name: "y", value: "-0.6" },
              ],
            },
          ],
        },
        {
          title: "Check: 0.25 + 0.36 = 0.61",
          body: "0.5² = 0.25 and (−0.6)² = 0.36, so `x² + y² = 0.61`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "0.25", op: "+", right: "0.36", result: "0.61" },
          ],
        },
        {
          title: "0.61 ≤ 1 → accept",
          body: "0.61 is below r² = 1, so this point is kept - the `return` line is reached.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "calc",
              left: "0.25",
              op: "+",
              right: "0.36",
              result: "0.61",
              verdict: "match",
              verdictText: "0.61 ≤ r² = 1 → inside",
            },
            { kind: "vars", items: [{ name: "decision", value: "accept", state: "found" }] },
          ],
        },
        {
          title: "Shift by the center → [0.5, -0.6]",
          body:
            "The draws live in a circle at the origin, so add the real center: `x + x_center = 0.5 + 0 = 0.5` and `y + y_center = −0.6 + 0 = −0.6`.\n\nBecause the square draws were uniform, every point of the circle was equally likely to survive.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "x + x_center", left: "0.5", op: "+", right: "0", result: "0.5" },
            { kind: "calc", label: "y + y_center", left: "-0.6", op: "+", right: "0", result: "-0.6" },
            { kind: "answer", label: "return", value: "[0.5, -0.6]", sub: "one possible output" },
          ],
        },
      ],
    },
    {
      id: "polar-sqrt",
      name: "Polar with √u",
      tagline: "Pick the angle uniformly, but pick r² uniformly - then r = radius·√u is uniform over area.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "u = random()                  # in [0, 1)",
        "r = radius * sqrt(u)          # uniform over the AREA",
        "theta = 2 * pi * random()",
        "x = r * cos(theta) + x_center",
        "y = r * sin(theta) + y_center",
        "return (x, y)",
      ],
      code: `import math, random

def rand_point(radius, x_center, y_center):
    r = radius * math.sqrt(random.random())
    theta = 2 * math.pi * random.random()
    return [r * math.cos(theta) + x_center,
            r * math.sin(theta) + y_center]`,
      steps: [
        {
          title: "Two uniforms: u = 0.25, v = 0.25",
          body:
            "One random number decides how far from the center, one decides the direction. The point must be uniform over **area**, so `u` has to be read as a fraction of area - not of radius.\n\nTrace: `u = 0.25`, `v = 0.25`, radius 1.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "radius", value: "1" },
                { name: "u", value: "0.25" },
                { name: "v", value: "0.25" },
              ],
            },
          ],
        },
        {
          title: "Why r = radius × u is wrong",
          body:
            "Half the radius covers π·0.5² = 0.25π of the area - only 25%: `0.25π / π = 0.25`. But `u` is uniform, so `r = radius × u` would put **50%** of all points inside r = 0.5.\n\nHalf the points crowded into a quarter of the area: the center would be twice as dense as it should be.",
          pseudoLine: 2,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Density check",
            text: "Uniform r gives density 1/(2πr) at distance r - it blows up near the center. Area-uniform gives the flat 1/(πR²) everywhere.",
          },
          visual: [
            {
              kind: "calc",
              label: "area share inside r = 0.5",
              left: "π · 0.25",
              op: "/",
              right: "π · 1",
              result: "0.25",
            },
            {
              kind: "bars",
              label: "area of each ring",
              values: [1, 3, 5, 7],
              caption: "rings between r = 0, 0.25, 0.5, 0.75, 1 - their areas grow 1 : 3 : 5 : 7",
            },
          ],
        },
        {
          title: "Fix: r² = u → r = radius·√u",
          body:
            "Area grows with r², so making `u` the fraction of **area** means `r² = u · radius²`, i.e. `r = radius · √u`. With u = 0.25: r² = 0.25 → r = √0.25 × 1 = 0.5.\n\nNow 25% of points land inside r = 0.5, matching the 25% of area.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "u", value: "0.25" },
                { name: "r² fraction", value: "0.25" },
                { name: "√u", value: "0.5" },
                { name: "radius", value: "1" },
              ],
            },
            { kind: "calc", label: "r = √u × radius", left: "0.5", op: "×", right: "1", result: "0.5" },
          ],
        },
        {
          title: "Angle: θ = 2π·v = 90°",
          body:
            "The angle needs no correction - every direction is equally likely: `θ = 2π × 0.25 = π/2` - a quarter turn, pointing straight up.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", left: "2π", op: "×", right: "0.25", result: "π/2 = 90°" },
          ],
        },
        {
          title: "Polar → Cartesian: (0, 1)",
          body:
            "A point at distance r and angle θ is `x = r·cos θ`, `y = r·sin θ`. At 90°: cos 90° = 0 and sin 90° = 1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "x", left: "0.5", op: "×", right: "cos 90° = 0", result: "0" },
            { kind: "calc", label: "y", left: "0.5", op: "×", right: "sin 90° = 1", result: "0.5" },
          ],
        },
        {
          title: "Add the center → return [0, 0.5]",
          body:
            "Shift by (x_center, y_center) = (0, 0): the point stays `[0, 0.5]`.\n\nEvery point of the circle is equally likely per unit area - exactly one draw, no rejection, always O(1).",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "answer", label: "return", value: "[0, 0.5]", sub: "one possible output · O(1) always" },
          ],
        },
      ],
    },
  ],
};
