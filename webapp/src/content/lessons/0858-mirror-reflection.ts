import type { Lesson } from "../../lib/types";

export const mirrorReflection: Lesson = {
  question: 858,
  statement:
    "A laser sits in the south-west corner of a square mirrored room with walls of length `p`, firing north-east. It first reaches the east wall at height `q`. The other three corners hold receptors numbered `0` (south-east), `1` (north-east) and `2` (north-west). Return the number of the receptor the ray reaches first.",
  example: {
    input: "p = 2, q = 1",
    output: "2",
    explanation: "The ray hits the east wall halfway up, reflects, and reaches the north-west corner - receptor 2.",
  },
  tags: ["Math", "Geometry", "Number Theory"],
  approaches: [
    {
      id: "bounce-simulation",
      name: "Bounce simulation",
      tagline: "Follow the ray wall by wall, comparing the next hit times, until it lands in a corner.",
      time: "O(p + q)",
      space: "O(1)",
      pseudocode: [
        "v = h = 0                            # wall hits so far",
        "while True:",
        "    left, right = (v+1)*q, (h+1)*p    # scaled times of the next hits",
        "    if left < right: v += 1           # vertical wall first",
        "    elif left > right: h += 1         # horizontal wall first",
        "    else: v, h = v+1, h+1; break      # both at once: corner",
        "if v % 2 == 0: return 2               # west wall",
        "if h % 2 == 0: return 0               # south wall",
        "return 1                             # north-east corner",
      ],
      code: `def mirror_reflection(p, q):
    v = h = 0                     # wall hits so far
    while True:
        left, right = (v + 1) * q, (h + 1) * p
        if left < right:  v += 1   # next wall is vertical
        elif left > right: h += 1  # next wall is horizontal
        else:
            v, h = v + 1, h + 1    # both at once: a corner
            break
    if v % 2 == 0: return 2        # west wall
    if h % 2 == 0: return 0        # south wall
    return 1                      # north-east corner`,
      steps: [
        {
          title: "Unfold the room into a grid",
          body:
            "Instead of reflecting the ray, mirror the room: the bouncing path becomes one straight line `(x, y) = (p·t, q·t)` through an infinite grid of rooms.\n\nIt crosses vertical grid lines at `t = 1, 2, 3, ...` and horizontal ones at `t = p/q, 2p/q, ...`. A corner is the first moment both happen at once. To avoid fractions, compare the next hit times cross-multiplied: `(v+1)·q` against `(h+1)·p`, where `v` and `h` count the hits so far.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              label: "state at the start",
              items: [
                { name: "p", value: "2" },
                { name: "q", value: "1" },
                { name: "v", value: "0" },
                { name: "h", value: "0" },
              ],
            },
          ],
        },
        {
          title: "First comparison: 1 vs 2",
          body:
            "Compute the two next hit times: `left = (0+1)·1 = 1` and `right = (0+1)·2 = 2`.\n\nBoth are scaled by the same factor, so comparing the integers is exact - no fractions needed.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "next hit times",
              left: "1",
              op: "vs",
              right: "2",
              result: "1 < 2",
            },
          ],
        },
        {
          title: "Vertical wall first → v = 1",
          body:
            "`1 < 2`, so the vertical wall is reached first: the ray bounces off it and `v` becomes 1, while `h` stays 0.\n\nEach vertical bounce flips the x direction - that is exactly why the parity of `v` will decide the final corner.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "v", value: "1", state: "active" },
                { name: "h", value: "0" },
                { name: "left", value: "1" },
                { name: "right", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Second comparison: 2 vs 2",
          body:
            "Now `left = (1+1)·1 = 2` and `right = (0+1)·2 = 2`.\n\nThe two next hit times are equal - the ray is about to hit a corner.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "next hit times",
              left: "2",
              op: "vs",
              right: "2",
              result: "2 = 2",
              verdict: "match",
              verdictText: "tie - both walls at once",
            },
          ],
        },
        {
          title: "Tie → corner at (2, 1)",
          body:
            "Both walls are reached at the same moment, so the ray is exactly in a corner: `v = 2` vertical crossings give `x = 2·2 = 4`, and `h = 1` horizontal crossing gives `y = 1·2 = 2`.\n\nA corner holds a receptor, so the ray stops there and the loop breaks.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "x = v · p",
              left: "2",
              op: "×",
              right: "2",
              result: "4",
            },
            {
              kind: "calc",
              label: "y = h · p",
              left: "1",
              op: "×",
              right: "2",
              result: "2",
            },
            {
              kind: "vars",
              items: [
                { name: "v", value: "2", state: "found" },
                { name: "h", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Fold back: 2 % 2 = 0",
          body:
            "Folding the grid back into one room: `x = 4` is 2 room widths, and an even count means the ray is on the west wall. Compute the parity: `2 % 2 = 0` - even.\n\nFor the height, `y = 2` is 1 room height: odd, so the north wall. West + north = north-west.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              label: "v % 2",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → west wall",
            },
            {
              kind: "vars",
              items: [
                { name: "x / p", value: "2 rooms (even)" },
                { name: "y / p", value: "1 room (odd)", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Receptor 2",
          body:
            "The north-west corner holds receptor `2`, so return 2. The simulation needed only two comparisons here - but for `p = 999, q = 998` it would need nearly two thousand.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "room corners",
              values: ["SW", "SE", "NE", "NW"],
              indexLabels: ["start", "0", "1", "2"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found" },
              pointers: [{ name: "hit", index: 3, tone: "mint" }],
              caption: "receptor numbers under each corner",
            },
            { kind: "answer", label: "return", value: "2", sub: "north-west corner" },
          ],
        },
      ],
    },
    {
      id: "unfold-lcm",
      name: "Unfold + LCM",
      tagline: "Count how many room widths the straight unfolded ray crosses before it hits a corner.",
      time: "O(log min(p, q))",
      space: "O(1)",
      pseudocode: [
        "g = gcd(p, q)",
        "l = p * q // g               # first corner: climbed exactly lcm(p, q)",
        "v, h = l // q, l // p        # vertical / horizontal crossings",
        "if v is even: return 2       # west wall",
        "if h is even: return 0       # south wall",
        "return 1                     # north-east corner",
      ],
      code: `from math import gcd
def mirror_reflection(p, q):
    g = gcd(p, q)
    l = p * q // g            # first corner: climbed exactly lcm(p, q)
    v, h = l // q, l // p     # vertical / horizontal crossings
    if v % 2 == 0: return 2   # west wall
    if h % 2 == 0: return 0   # south wall
    return 1                 # north-east corner`,
      steps: [
        {
          title: "g = gcd(2, 1) = 1",
          body:
            "Both the wall length `p` and the slope numerator `q` are multiples of `g = gcd(p, q)`, so the corner pattern is a scaled copy of the pattern for `(p/g, q/g)`. Compute the greatest common divisor first.\n\nHere `g = 1` - nothing shrinks - but the same formula handles `p = 6, q = 4`, where `g = 2`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "p", value: "2" },
                { name: "q", value: "1" },
                { name: "g", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "First corner after lcm(p, q) climbed",
          body:
            "The ray hits a corner when `y = q·t` is a multiple of `p` while `x = p·t` is too - and `x` is a multiple of `p` whenever `t` is a whole number. The first such `t` is `p/g`, and then `y = q·p/g = lcm(p, q)`.\n\nSo the vertical distance at the first corner is `l = p·q // g`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "l = p · q // g",
              left: "2 · 1",
              op: "//",
              right: "1",
              result: "2",
            },
          ],
        },
        {
          title: "Vertical crossings: v = 2",
          body:
            "Each `p` units of horizontal travel crosses one vertical grid line, and the horizontal distance at the corner is `p·(p/g)`. So `v = l // q = 2 // 1 = 2`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "v = l // q",
              left: "2",
              op: "//",
              right: "1",
              result: "2",
            },
          ],
        },
        {
          title: "Horizontal crossings: h = 1",
          body:
            "Similarly every `p` units climbed crosses one horizontal line: `h = l // p = 2 // 2 = 1`.\n\nCheck the position: `x = v·p = 4`, `y = h·p = 2` - exactly the corner the simulation found.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "h = l // p",
              left: "2",
              op: "//",
              right: "2",
              result: "1",
            },
            {
              kind: "vars",
              items: [
                { name: "x = v·p", value: "4" },
                { name: "y = h·p", value: "2" },
              ],
            },
          ],
        },
        {
          title: "v = 2 is even → west wall",
          body:
            "Fold `x = 4` back: `4 / 2 = 2` room widths. An even room index means the wall on its left - the west wall. Compute `v % 2`: `2 % 2 = 0`.\n\nSo the code can already return 2.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "v % 2",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → west wall",
            },
          ],
        },
        {
          title: "h = 1 is odd → north, so NW",
          body:
            "For the height: `1 % 2 = 1` - odd - so `y = 2` lies on the north wall. West + north is the north-west corner, receptor 2.\n\nBecause `v` and `h` are coprime, they are never both even, so the corner is never ambiguous.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "room corners",
              values: ["SW", "SE", "NE", "NW"],
              indexLabels: ["start", "0", "1", "2"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found" },
              pointers: [{ name: "hit", index: 3, tone: "mint" }],
              caption: "receptor numbers under each corner",
            },
            { kind: "answer", label: "return", value: "2", sub: "O(log min(p, q)) time · O(1) space" },
          ],
        },
      ],
    },
    {
      id: "gcd-shrink",
      name: "GCD shrink",
      tagline: "Divide p and q by their gcd, then read the answer off two parities.",
      time: "O(log min(p, q))",
      space: "O(1)",
      pseudocode: [
        "g = gcd(p, q)",
        "p, q = p // g, q // g        # coprime now",
        "if p is even: return 2       # west wall",
        "if q is even: return 0       # south wall",
        "return 1                     # both odd: north-east",
      ],
      code: `from math import gcd
def mirror_reflection(p, q):
    g = gcd(p, q)
    p, q = p // g, q // g      # coprime now
    if p % 2 == 0:            # even crossings -> west wall
        return 2
    if q % 2 == 0:            # even crossings -> south wall
        return 0
    return 1                  # both odd -> north-east`,
      steps: [
        {
          title: "g = gcd(2, 1) = 1",
          body:
            "Both `p` and `q` are multiples of `g = gcd(p, q)`, so scaling the room by `g` scales the entire ray picture: the answer only depends on `p/g` and `q/g`.\n\nCompute `gcd(2, 1) = 1`: here the room is already the smallest block.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "p", value: "2" },
                { name: "q", value: "1" },
                { name: "g", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Shrink: (2, 1) stays (2, 1)",
          body:
            "Divide both by `g`: `p = 2 // 1 = 2` and `q = 1 // 1 = 1`. Now they share no factor, so the first corner happens after exactly `p` vertical and `q` horizontal crossings - the counts are just the shrunk numbers.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              label: "p // g",
              left: "2",
              op: "//",
              right: "1",
              result: "2",
            },
            {
              kind: "calc",
              label: "q // g",
              left: "1",
              op: "//",
              right: "1",
              result: "1",
            },
          ],
        },
        {
          title: "Check p: 2 % 2 = 0",
          body:
            "`p = 2` is even, so the ray crossed an even number of vertical walls - it is back on the west side of the room.\n\nCompute the parity before deciding: `2 % 2 = 0`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "calc",
              label: "p % 2",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "even → take the first branch",
            },
          ],
        },
        {
          title: "Even → return 2",
          body:
            "The first check succeeds, so the code returns 2 immediately. And `q = 1` must be odd (the two are coprime), which puts the ray on the north wall - the north-west corner.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "p", value: "2 (even)", state: "found" },
                { name: "q", value: "1 (odd)" },
              ],
            },
            {
              kind: "array",
              label: "room corners",
              values: ["SW", "SE", "NE", "NW"],
              indexLabels: ["start", "0", "1", "2"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "found" },
              pointers: [{ name: "hit", index: 3, tone: "mint" }],
              caption: "receptor numbers under each corner",
            },
          ],
        },
        {
          title: "Answer: 2",
          body:
            "One gcd and one parity - the whole geometry collapses into a number-theory check.\n\nFor `p = 6, q = 4`: `g = 2` shrinks it to `(3, 2)`, `p` is odd, `q` is even, so the same code returns 0 (south-east).",
          pseudoLine: 3,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "This is the lowbit trick",
            text: "Comparing `p & -p` with `q & -q` (the lowest set bit) is this same test done with bit operations: p has the larger power of two exactly when p is even after shrinking by gcd.",
          },
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "O(log min(p, q)) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
