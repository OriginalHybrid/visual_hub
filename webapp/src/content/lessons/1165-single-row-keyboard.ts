import type { Lesson } from "../../lib/types";

// The canonical single-row keyboard: a..z in order, index 0..25.
const keys = "abcdefghijklmnopqrstuvwxyz".split("");

export const singleRowKeyboard: Lesson = {
  question: 1165,
  statement:
    "There is a special keyboard with all keys on a single row. Given `keyboard`, a string of 26 letters describing the layout from left to right, and `word`, return the total time needed to type `word` with one finger. Moving from key index i to key index j takes |i - j| seconds, and the finger starts at index 0.",
  example: {
    input: 'keyboard = "abcdefghijklmnopqrstuvwxyz", word = "cba"',
    output: "4",
    explanation:
      "c is at index 2 (2 steps from 0), then b at 1 (1 step) and a at 0 (1 step): 2 + 1 + 1 = 4.",
  },
  tags: ["String", "Hash Table"],
  approaches: [
    {
      id: "scan-keyboard",
      name: "Scan the keyboard",
      tagline: "For every letter, walk the keyboard from the left until it matches.",
      time: "O(n · k)",
      space: "O(1)",
      pseudocode: [
        "total = 0",
        "prev = 0                     # finger starts at key 0",
        "for ch in word:",
        "    pos = keyboard.index(ch) # scan from 0 every time",
        "    total += abs(pos - prev)",
        "    prev = pos",
        "return total",
      ],
      code: `def calculate_time(keyboard, word):
    total = 0
    prev = 0
    for ch in word:
        pos = keyboard.index(ch)
        total += abs(pos - prev)
        prev = pos
    return total`,
      steps: [
        {
          title: "Finger starts at key 0",
          body:
            "The clock starts at the leftmost key: `prev = 0` and `total = 0`.\n\nEach letter of `word` costs one move, and a move costs the distance between the two key indexes.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "keyboard",
              chars: true,
              values: keys,
              pointers: [{ name: "finger", index: 0 }],
            },
            { kind: "array", label: "word", chars: true, values: ["c", "b", "a"] },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "prev", value: "0" },
              ],
            },
          ],
        },
        {
          title: 'Letter "c": scan for it',
          body:
            "`keyboard.index('c')` compares characters from the left: `a` no, `b` no, `c` yes - found at index 2.\n\nThat took 3 comparisons, and the next letter will restart the scan at 0. That restart is the waste this approach accepts.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "keyboard",
              chars: true,
              values: keys,
              states: { 0: "visited", 1: "visited", 2: "found" },
              pointers: [{ name: "pos", index: 2, tone: "mint" }],
            },
            { kind: "array", label: "word", chars: true, values: ["c", "b", "a"], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "2", state: "found" },
                { name: "comparisons", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Move 0 → 2: two steps",
          body:
            "The finger travels from `prev = 0` to `pos = 2`, so the distance is |2 − 0| = 2.\n\n`total` grows by 2 and `prev` becomes 2 - the next move starts from the key we just reached.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "keyboard",
              chars: true,
              values: keys,
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "prev", index: 0 },
                { name: "pos", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "2 steps", tone: "amber" }],
            },
            { kind: "calc", label: "distance", left: "2", op: "−", right: "0", result: "2", verdictText: "|2 − 0| = 2" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "2", state: "found" },
                { name: "prev", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: 'Letter "b": scan again from 0',
          body:
            "The scan restarts at index 0 even though the finger already sits at 2: `a` no, `b` yes → found at index 1.\n\nOnly 2 comparisons this time, purely because `b` is near the front - a letter late in the keyboard would cost far more.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "keyboard",
              chars: true,
              values: keys,
              states: { 0: "visited", 1: "found" },
              pointers: [{ name: "pos", index: 1, tone: "mint" }],
            },
            { kind: "array", label: "word", chars: true, values: ["c", "b", "a"], states: { 0: "visited", 1: "active" } },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "1", state: "found" },
                { name: "comparisons", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Move 2 → 1: one step",
          body:
            "|2 − 1| = 1. The finger moves one key left, so `total = 2 + 1 = 3` and `prev = 1`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "keyboard",
              chars: true,
              values: keys,
              states: { 1: "compare", 2: "active" },
              pointers: [
                { name: "prev", index: 2 },
                { name: "pos", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 1, label: "1 step", tone: "amber" }],
            },
            { kind: "calc", label: "distance", left: "2", op: "−", right: "1", result: "1", verdictText: "|2 − 1| = 1" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "3", state: "found" },
                { name: "prev", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: 'Letter "a": scan again',
          body:
            "`a` is the very first key, so the scan stops immediately: 1 comparison, index 0.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "keyboard",
              chars: true,
              values: keys,
              states: { 0: "found" },
              pointers: [{ name: "pos", index: 0, tone: "mint" }],
            },
            { kind: "array", label: "word", chars: true, values: ["c", "b", "a"], states: { 0: "visited", 1: "visited", 2: "active" } },
            {
              kind: "vars",
              items: [
                { name: "pos", value: "0", state: "found" },
                { name: "comparisons", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Move 1 → 0: one step",
          body:
            "|1 − 0| = 1 step: `total = 3 + 1 = 4` and `prev = 0`. The word is fully typed.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "keyboard",
              chars: true,
              values: keys,
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "prev", index: 1 },
                { name: "pos", index: 0, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 0, label: "1 step", tone: "amber" }],
            },
            { kind: "calc", label: "distance", left: "1", op: "−", right: "0", result: "1", verdictText: "|1 − 0| = 1" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "4", state: "found" },
                { name: "prev", value: "0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "The word is fully typed: 2 + 1 + 1 = 4.\n\nCorrect, but each letter re-scanned the keyboard from the left - up to 26 comparisons per letter. Indexing the keys once removes that repeated scan.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["c", "b", "a"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "4", sub: "2 + 1 + 1" },
          ],
        },
      ],
    },
    {
      id: "position-map",
      name: "Position map",
      tagline: "Index every key once, then each letter is one lookup plus one subtraction.",
      time: "O(k + n)",
      space: "O(k)",
      pseudocode: [
        "lookup = {ch: i for i, ch in enumerate(keyboard)}",
        "total = 0",
        "prev = 0",
        "for ch in word:",
        "    pos = lookup[ch]         # O(1) lookup",
        "    total += abs(pos - prev)",
        "    prev = pos",
        "return total",
      ],
      code: `def calculate_time(keyboard, word):
    lookup = {ch: i for i, ch in enumerate(keyboard)}
    total = 0
    prev = 0
    for ch in word:
        pos = lookup[ch]
        total += abs(pos - prev)
        prev = pos
    return total`,
      steps: [
        {
          title: "Index every key once",
          body:
            "`enumerate(keyboard)` pairs every character with its index, and the dict comprehension turns that into letter → index: `a → 0`, `b → 1`, `c → 2`, ... up to `z → 25`. Only the entries this word uses are shown.\n\nOne pass over the keyboard now, O(1) lookups forever after.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "keyboard", chars: true, values: keys },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "a", value: "0" },
                { key: "b", value: "1" },
                { key: "c", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Total and finger position",
          body:
            "Same bookkeeping as before: `total = 0` and `prev = 0` - the finger starts on the first key.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "keyboard",
              chars: true,
              values: keys,
              pointers: [{ name: "finger", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "0" },
                { name: "prev", value: "0" },
              ],
            },
          ],
        },
        {
          title: 'Letter "c" → lookup["c"] = 2',
          body:
            "Instead of scanning, the dict answers directly: the entry `c → 2` is read in one step.\n\nThe position is now known - the move can be computed from it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "keyboard",
              chars: true,
              values: keys,
              states: { 2: "found" },
              pointers: [{ name: "pos", index: 2, tone: "mint" }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "a", value: "0", state: "muted" },
                { key: "b", value: "1", state: "muted" },
                { key: "c", value: "2", state: "found" },
              ],
            },
            { kind: "array", label: "word", chars: true, values: ["c", "b", "a"], states: { 0: "active" } },
          ],
        },
        {
          title: "Move 0 → 2: two steps",
          body:
            "|2 − 0| = 2 → `total = 2` and `prev = 2`.\n\nExactly the same arithmetic as the scan version - only the position lookup got cheaper.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "keyboard",
              chars: true,
              values: keys,
              states: { 0: "active", 2: "compare" },
              pointers: [
                { name: "prev", index: 0 },
                { name: "pos", index: 2, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 2, label: "2 steps", tone: "amber" }],
            },
            { kind: "calc", label: "distance", left: "2", op: "−", right: "0", result: "2", verdictText: "|2 − 0| = 2" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "2", state: "found" },
                { name: "prev", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: 'Letter "b" → lookup["b"] = 1',
          body: "One probe of the map instead of walking back to the front of the keyboard.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "keyboard",
              chars: true,
              values: keys,
              states: { 1: "found" },
              pointers: [{ name: "pos", index: 1, tone: "mint" }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "a", value: "0", state: "muted" },
                { key: "b", value: "1", state: "found" },
                { key: "c", value: "2", state: "muted" },
              ],
            },
            { kind: "array", label: "word", chars: true, values: ["c", "b", "a"], states: { 0: "visited", 1: "active" } },
          ],
        },
        {
          title: "Move 2 → 1: one step",
          body: "|2 − 1| = 1 → `total = 3`, `prev = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "keyboard",
              chars: true,
              values: keys,
              states: { 1: "compare", 2: "active" },
              pointers: [
                { name: "prev", index: 2 },
                { name: "pos", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 2, to: 1, label: "1 step", tone: "amber" }],
            },
            { kind: "calc", label: "distance", left: "2", op: "−", right: "1", result: "1", verdictText: "|2 − 1| = 1" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "3", state: "found" },
                { name: "prev", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: 'Letter "a" → lookup["a"] = 0',
          body: "The third and last lookup: `a` is stored at index 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "keyboard",
              chars: true,
              values: keys,
              states: { 0: "found" },
              pointers: [{ name: "pos", index: 0, tone: "mint" }],
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "a", value: "0", state: "found" },
                { key: "b", value: "1", state: "muted" },
                { key: "c", value: "2", state: "muted" },
              ],
            },
            { kind: "array", label: "word", chars: true, values: ["c", "b", "a"], states: { 0: "visited", 1: "visited", 2: "active" } },
          ],
        },
        {
          title: "Move 1 → 0: one step",
          body: "|1 − 0| = 1 → `total = 4`, `prev = 0`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "keyboard",
              chars: true,
              values: keys,
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "prev", index: 1 },
                { name: "pos", index: 0, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 0, label: "1 step", tone: "amber" }],
            },
            { kind: "calc", label: "distance", left: "1", op: "−", right: "0", result: "1", verdictText: "|1 − 0| = 1" },
            {
              kind: "vars",
              items: [
                { name: "total", value: "4", state: "found" },
                { name: "prev", value: "0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "2 + 1 + 1 = 4, with one O(1) lookup per letter instead of a scan.\n\nTotal time O(k + n) for k keyboard keys and n letters - with a fixed 26-key keyboard this is effectively O(n).",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "word", chars: true, values: ["c", "b", "a"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "4", sub: "O(k + n) time · O(k) space" },
          ],
        },
      ],
    },
  ],
};
