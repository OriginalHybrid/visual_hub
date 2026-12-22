import type { Lesson } from "../../lib/types";

export const minTimeToTypeWord: Lesson = {
  question: 1974,
  statement:
    "A special typewriter has the lowercase letters `a` to `z` arranged in a circle, and the pointer starts on `a`. Each second you may rotate the pointer one letter clockwise or counterclockwise, or type the letter it points at. Return the minimum number of seconds needed to type `word`.",
  example: {
    input: 'word = "abc"',
    output: "5",
    explanation: "Type a (1s), rotate a→b and type (2s), rotate b→c and type (2s): 1 + 2 + 2 = 5.",
  },
  tags: ["String", "Greedy"],
  approaches: [
    {
      id: "clockwise-only",
      name: "Clockwise only",
      tagline: "Always rotate forward around the dial - simple, but it can waste up to 25 turns per letter.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "pos, total = 'a', 0",
        "for ch in word:",
        "    target = index of ch",
        "    moves = (target - pos) mod 26    # forward only",
        "    total += moves + 1              # rotate, then type",
        "    pos = target",
        "return total",
      ],
      code: `def min_time_to_type(word):
    pos, total = 0, 0
    for ch in word:
        target = ord(ch) - ord('a')
        moves = (target - pos) % 26   # always clockwise
        total += moves + 1           # rotate, then type
        pos = target
    return total`,
      steps: [
        {
          title: "Start on a with total = 0",
          body:
            "The pointer begins on `a` (index 0) and nothing has been typed yet. Each letter will cost some rotations plus one second to type it.\n\nThis approach only ever rotates **clockwise** - forward around the dial - which is simple but not always the shortest way.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
              caption: "letters are typed left to right",
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "'a'" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "a needs no rotation",
          body:
            "`target = 0` and `pos = 0`, so the forward distance is `(0 - 0) mod 26 = 0`. The pointer already sits on the letter.\n\nAlways compute the distance first - the next step decides what to do with it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "0 ('a')" },
                { name: "target", value: "0 ('a')" },
              ],
            },
            { kind: "calc", label: "clockwise distance", left: "0", op: "−", right: "0", result: "0" },
          ],
        },
        {
          title: "Type a: total = 0 + 1",
          body:
            "Zero rotations plus one second to type: `total += 0 + 1`, so `total = 1`.\n\nThe letter is done, and the pointer stays on `a`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "found" },
              pointers: [{ name: "ch", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "0 rotations + 1 type",
            },
          ],
        },
        {
          title: "b is one step forward",
          body:
            "Next letter `b` has index 1. Forward distance: `(1 - 0) mod 26 = 1` - a single clockwise rotation.\n\nThe other way around would be 25 steps, but this walk never looks backward.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "0 ('a')" },
                { name: "target", value: "1 ('b')" },
              ],
            },
            { kind: "calc", label: "clockwise distance", left: "1", op: "−", right: "0", result: "1" },
          ],
        },
        {
          title: "Type b: total = 1 + 1 + 1",
          body:
            "One rotation plus one typing second adds 2: `total = 1 + 2 = 3`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "ch", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "1 rotation + 1 type; total 1 + 2 = 3",
            },
          ],
        },
        {
          title: "c is one step forward",
          body:
            "From `b` (index 1) to `c` (index 2): `(2 - 1) mod 26 = 1` rotation, again straight ahead.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "1 ('b')" },
                { name: "target", value: "2 ('c')" },
              ],
            },
            { kind: "calc", label: "clockwise distance", left: "2", op: "−", right: "1", result: "1" },
          ],
        },
        {
          title: "Type c: total = 3 + 1 + 1",
          body:
            "`total = 3 + 2 = 5`. All three letters are typed.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "total", value: "5" }] },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "3 + 2 = 5",
            },
          ],
        },
        {
          title: "Return 5",
          body:
            "Every letter is typed, so return `total = 5`.\n\nFor `\"abc\"` every move happens to go forward, so this walk is optimal here. But from `z` to `a` it would rotate 25 times when one backward turn would do - the next approach fixes that.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "Forward is not always short",
            text: "The clockwise arc can be 25 steps while the other arc is only 1.",
          },
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "1 + 2 + 2 seconds" },
          ],
        },
      ],
    },
    {
      id: "shortest-arc",
      name: "Shorter of the two arcs",
      tagline: "On a circle there are only two ways to a letter - measure both and take the smaller.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "pos, total = 'a', 0",
        "for ch in word:",
        "    target = index of ch",
        "    cw = (target - pos) mod 26      # clockwise arc",
        "    ccw = (pos - target) mod 26     # counterclockwise arc",
        "    moves = min(cw, ccw)",
        "    total += moves + 1             # rotate, then type",
        "    pos = target",
        "return total",
      ],
      code: `def min_time_to_type(word):
    pos, total = 0, 0
    for ch in word:
        target = ord(ch) - ord('a')
        cw = (target - pos) % 26    # clockwise arc
        ccw = (pos - target) % 26   # counterclockwise arc
        moves = min(cw, ccw)
        total += moves + 1         # rotate, then type
        pos = target
    return total`,
      steps: [
        {
          title: "Two ways around the circle",
          body:
            "The letters form a ring of 26 positions, so between the pointer and the target there are exactly **two arcs** - and they add up to 26. Rotating along either one reaches the letter; the shorter one is the only sensible choice.\n\nStart as before: pointer on `a`, `total = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "'a'" },
                { name: "total", value: "0" },
              ],
            },
          ],
        },
        {
          title: "a: both arcs are 0",
          body:
            "`target = 0`, `pos = 0`: clockwise `(0 - 0) mod 26 = 0` and counterclockwise `(0 - 0) mod 26 = 0`. The two arcs coincide because we are already there.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "ch", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "cw", value: "0" },
                { name: "ccw", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Type a: total = 0 + 1",
          body:
            "`min(0, 0) = 0` rotations, plus one second to type: `total = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "found" },
              pointers: [{ name: "ch", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "total", value: "1" }] },
            {
              kind: "calc",
              left: "0",
              op: "+",
              right: "1",
              result: "1",
              verdict: "match",
              verdictText: "0 rotations + 1 type",
            },
          ],
        },
        {
          title: "b: the clockwise arc is 1",
          body:
            "From `a` (0) to `b` (1): clockwise `(1 - 0) mod 26 = 1`. That is the arc the previous approach always took.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "0 ('a')" },
                { name: "target", value: "1 ('b')" },
              ],
            },
            { kind: "calc", label: "clockwise arc", left: "1", op: "−", right: "0", result: "1" },
          ],
        },
        {
          title: "b: the other arc is 26 - 1 = 25",
          body:
            "Counterclockwise `(0 - 1) mod 26 = 25`. The two arcs must add up to the whole circle: `1 + 25 = 26`.\n\nNow the comparison is possible: `min(1, 25) = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "ch", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "cw", value: "1" },
                { name: "ccw", value: "25", state: "muted" },
              ],
            },
            { kind: "calc", label: "counterclockwise arc", left: "26", op: "−", right: "1", result: "25" },
          ],
        },
        {
          title: "Type b: total = 1 + 1 + 1",
          body:
            "Take the shorter arc (1 rotation) and type: `total = 1 + 2 = 3`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "ch", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "total", value: "3" }] },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "total 1 + 2 = 3",
            },
          ],
        },
        {
          title: "c: arcs 1 and 25 again",
          body:
            "From `b` (1) to `c` (2): clockwise `1`, counterclockwise `25`. Same shape as before - the short way is one step forward.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "ch", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "cw", value: "1" },
                { name: "ccw", value: "25" },
              ],
            },
            { kind: "calc", label: "counterclockwise arc", left: "26", op: "−", right: "1", result: "25" },
          ],
        },
        {
          title: "Type c: total = 3 + 1 + 1",
          body:
            "`min(1, 25) = 1` rotation, then type: `total = 3 + 2 = 5`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "total", value: "5" }] },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "total 3 + 2 = 5",
            },
          ],
        },
        {
          title: "Return 5",
          body:
            "All letters are typed, so return `total = 5`.\n\nBecause the two arcs always add to 26, the shorter one is never more than 13 - each letter costs at most 13 rotations plus 1 type, no matter what `word` is.",
          pseudoLine: 9,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why the shorter arc is always best",
            text: "Rotations are the only cost, and both arcs reach the same letter - there is no reason to ever walk the longer one.",
          },
          visual: [
            {
              kind: "array",
              label: "word",
              values: ["a", "b", "c"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
