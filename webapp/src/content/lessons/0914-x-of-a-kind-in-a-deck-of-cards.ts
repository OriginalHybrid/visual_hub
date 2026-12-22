import type { Lesson } from "../../lib/types";

export const xOfAKindInADeckOfCards: Lesson = {
  question: 914,
  statement:
    "You have a deck of cards, each card showing an integer. Return `true` if you can choose an integer X >= 2 and split the whole deck into one or more groups of exactly X cards, where every card in a group shows the same integer.",
  example: {
    input: "deck = [1,2,3,4,4,3,2,1]",
    output: "true",
    explanation: "Split as [1,1], [2,2], [3,3], [4,4] - every group has X = 2 equal cards.",
  },
  tags: ["Array", "Hash Table", "Math", "Counting", "Number Theory"],
  approaches: [
    {
      id: "try-every-x",
      name: "Try every group size",
      tagline: "Count each value, then test X = 2, 3, ... until one divides every count.",
      time: "O(n + k·m)",
      space: "O(k)",
      pseudocode: [
        "counts = {}",
        "for card in deck:",
        "    counts[card] += 1",
        "for x in 2 .. min(counts):",
        "    if every count is divisible by x:",
        "        return True",
        "return False",
      ],
      code: `def has_groups_size_x(deck):
    counts = {}
    for card in deck:
        counts[card] = counts.get(card, 0) + 1
    for x in range(2, min(counts.values()) + 1):
        if all(c % x == 0 for c in counts.values()):
            return True
    return False`,
      steps: [
        {
          title: "Count the cards",
          body:
            "A group only ever holds equal cards, so the order of the deck is irrelevant - only how often each value appears matters. Walk the deck and tally every card in `counts`.\n\nThe highlighted cell is the card being counted right now.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "deck",
              values: [1, 2, 3, 4, 4, 3, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "card", index: 0 }],
            },
            { kind: "hash", label: "counts", entries: [], emptyHint: "no cards tallied yet" },
          ],
        },
        {
          title: "Every value appears twice",
          body:
            "The scan finishes: values 1, 2, 3 and 4 each appear exactly 2 times, so `min(counts) = 2`.\n\nNo group can be larger than the rarest value, so X can never exceed 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "deck",
              values: [1, 2, 3, 4, 4, 3, 2, 1],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
                7: "visited",
              },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "2" },
                { key: "3", value: "2" },
                { key: "4", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "min(counts)", value: "2" }] },
          ],
        },
        {
          title: "Only x = 2 can be tried",
          body:
            "The loop runs `x` from 2 to `min(counts)` inclusive, so with min = 2 there is exactly one candidate: X = 2.\n\nIf a value appeared only once, the range would be empty and the function would return False without trying anything.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "2" },
                { key: "3", value: "2" },
                { key: "4", value: "2" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "candidates", value: "[2]" },
                { name: "x", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Check x = 2: 2 % 2 = 0",
          body:
            "Take the first count - two cards showing 1 - and compute the remainder: `2 % 2 = 0`.\n\nA zero remainder means those cards split cleanly into groups of 2 with nothing left over.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2", state: "active" },
                { key: "2", value: "2" },
                { key: "3", value: "2" },
                { key: "4", value: "2" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "no remainder",
            },
          ],
        },
        {
          title: "All four counts leave remainder 0",
          body:
            "The same division works for every entry: 2 % 2 = 0 four times in a row, so `all(...)` is True for x = 2.\n\nEvery value's cards can be dealt into groups of two - a valid split exists.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2", state: "found" },
                { key: "2", value: "2", state: "found" },
                { key: "3", value: "2", state: "found" },
                { key: "4", value: "2", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "all four counts pass",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "x = 2 satisfied the check, so the function returns True.\n\nOn the deck [1,1,1,2,2,2,3,3] the counts are 3, 3, 2: only x = 2 is tried, 3 % 2 = 1 fails, and the loop would end in False.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2", state: "found" },
                { key: "2", value: "2", state: "found" },
                { key: "3", value: "2", state: "found" },
                { key: "4", value: "2", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "X = 2 · four groups of two" },
          ],
        },
      ],
    },
    {
      id: "divisor-candidates",
      name: "Only divisors of the smallest count",
      tagline: "X must divide the smallest count, so non-divisors are skipped for free.",
      time: "O(n + m + k·d(m))",
      space: "O(k)",
      pseudocode: [
        "counts = {}",
        "for card in deck:",
        "    counts[card] += 1",
        "small = min(counts)",
        "for x in 2 .. small:",
        "    if small % x != 0: continue",
        "    if every count is divisible by x:",
        "        return True",
        "return False",
      ],
      code: `def has_groups_size_x(deck):
    counts = {}
    for card in deck:
        counts[card] = counts.get(card, 0) + 1
    small = min(counts.values())
    for x in range(2, small + 1):
        if small % x != 0:
            continue
        if all(c % x == 0 for c in counts.values()):
            return True
    return False`,
      steps: [
        {
          title: "Count the cards",
          body:
            "Same first move: tally how often each value appears. Nothing can be decided before the counts exist.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "deck",
              values: [1, 2, 3, 4, 4, 3, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "card", index: 0 }],
            },
            { kind: "hash", label: "counts", entries: [], emptyHint: "no cards tallied yet" },
          ],
        },
        {
          title: "Counts: 2, 2, 2, 2",
          body:
            "The tally is complete - four values, each appearing twice. Only these counts matter from now on.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "deck",
              values: [1, 2, 3, 4, 4, 3, 2, 1],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
                7: "visited",
              },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2", state: "new" },
                { key: "2", value: "2", state: "new" },
                { key: "3", value: "2", state: "new" },
                { key: "4", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "small = min(counts) = 2",
          body:
            "Only an X that divides the smallest count can possibly divide every count. Here `small = 2`, with divisors 1 and 2 - so X = 2 is the only candidate of the d(2) = 2 divisors that is >= 2.\n\nThe other values of x in 2..small are rejected by a single modulo, never by a full scan.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "2" },
                { key: "3", value: "2" },
                { key: "4", value: "2" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "small", value: "2", state: "active" },
                { name: "divisors", value: "1, 2" },
              ],
            },
          ],
        },
        {
          title: "x = 2 divides 2: 2 % 2 = 0",
          body:
            "The skip test is `small % x != 0`. Compute it: `2 % 2 = 0`, so the condition is False and x = 2 is not skipped.\n\nIf the remainder were non-zero, this x would be dropped without touching the other entries.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "2" },
                { key: "3", value: "2" },
                { key: "4", value: "2" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "2 divides 2 → not skipped",
            },
          ],
        },
        {
          title: "Check every count: 2 % 2 = 0",
          body:
            "Now the full divisibility check runs. Every count is 2, and `2 % 2 = 0` for all of them.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2", state: "found" },
                { key: "2", value: "2", state: "found" },
                { key: "3", value: "2", state: "found" },
                { key: "4", value: "2", state: "found" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "every count divisible by 2",
            },
          ],
        },
        {
          title: "Return True",
          body:
            "A candidate survived both tests, so return True.\n\nOn counts 3, 3, 2 the smallest count is 2, so x = 2 is the only candidate: 3 % 2 = 1 fails and the function returns False. The divisor filter saves work, but it cannot rescue that deck.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2", state: "found" },
                { key: "2", value: "2", state: "found" },
                { key: "3", value: "2", state: "found" },
                { key: "4", value: "2", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "X = 2 works" },
          ],
        },
      ],
    },
    {
      id: "gcd-of-counts",
      name: "GCD of all counts",
      tagline: "The largest usable X is exactly the greatest common divisor of the counts.",
      time: "O(n + k·log m)",
      space: "O(k)",
      pseudocode: [
        "counts = {}",
        "for card in deck:",
        "    counts[card] += 1",
        "g = 0",
        "for c in counts:",
        "    g = gcd(g, c)",
        "return g >= 2",
      ],
      code: `from math import gcd
from functools import reduce

def has_groups_size_x(deck):
    counts = {}
    for card in deck:
        counts[card] = counts.get(card, 0) + 1
    g = reduce(gcd, counts.values())
    return g >= 2`,
      steps: [
        {
          title: "Count the deck",
          body:
            "Tally the cards exactly like before. The new idea is what we do with the four counts once they exist.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "deck",
              values: [1, 2, 3, 4, 4, 3, 2, 1],
              states: { 0: "active" },
              pointers: [{ name: "card", index: 0 }],
            },
            { kind: "hash", label: "counts", entries: [], emptyHint: "no cards tallied yet" },
          ],
        },
        {
          title: "Counts: 2, 2, 2, 2",
          body:
            "Four values, each appearing twice. A group size X has to divide every one of these counts - that is the only requirement left.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "deck",
              values: [1, 2, 3, 4, 4, 3, 2, 1],
              states: {
                0: "visited",
                1: "visited",
                2: "visited",
                3: "visited",
                4: "visited",
                5: "visited",
                6: "visited",
                7: "visited",
              },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2", state: "new" },
                { key: "2", value: "2", state: "new" },
                { key: "3", value: "2", state: "new" },
                { key: "4", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "g starts at 0",
          body:
            "Fold all counts together with the gcd. The identity `gcd(0, c) = c` means the first count simply becomes g.\n\nThe gcd is the largest number dividing every count - exactly the largest X we could hope for.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "2" },
                { key: "3", value: "2" },
                { key: "4", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "g", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Fold in 2: gcd(0, 2)",
          body:
            "Euclid's rule: `gcd(a, b) = gcd(b, a % b)`, and `a % b = 0` means b divides a. Compute `0 % 2 = 0`, so 2 divides 0 and `g = 2`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2", state: "active" },
                { key: "2", value: "2" },
                { key: "3", value: "2" },
                { key: "4", value: "2" },
              ],
            },
            {
              kind: "calc",
              left: "0",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → g = 2",
            },
            { kind: "vars", items: [{ name: "g", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Next: gcd(2, 2)",
          body:
            "`2 % 2 = 0` again, so 2 divides 2 and g stays 2.\n\nNotice g can only shrink - the gcd of more numbers never grows.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2", state: "found" },
                { key: "2", value: "2", state: "active" },
                { key: "3", value: "2" },
                { key: "4", value: "2" },
              ],
            },
            {
              kind: "calc",
              left: "2",
              op: "%",
              right: "2",
              result: "0",
              verdict: "match",
              verdictText: "g stays 2",
            },
            { kind: "vars", items: [{ name: "g", value: "2" }] },
          ],
        },
        {
          title: "The remaining counts keep g = 2",
          body:
            "Folding the last two counts gives `2 % 2 = 0` twice more, so g = 2 at the end.\n\nWhy is that the answer? Any valid X divides every count, hence divides g. And g itself divides every count, so if g >= 2 it is a valid X. The answer is exactly `g >= 2`.",
          pseudoLine: 6,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why gcd and not just min",
            text: "With counts 4 and 6, min = 4 would suggest X = 4, but 6 % 4 = 2. The gcd is 2: 4 % 6 = 4, then 6 % 4 = 2, then 4 % 2 = 0.",
          },
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2", state: "found" },
                { key: "2", value: "2", state: "found" },
                { key: "3", value: "2", state: "found" },
                { key: "4", value: "2", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "g", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Side check: counts 3, 3, 2",
          body:
            "For the deck [1,1,1,2,2,2,3,3]: gcd(3, 3) = 3, then `3 % 2 = 1`, so g = gcd(3, 2) = 1.\n\nNo X >= 2 divides all counts - indeed 2 fails on the 3s and 3 fails on the 2.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "deck (another)",
              values: [1, 1, 1, 2, 2, 2, 3, 3],
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "3" },
                { key: "2", value: "3" },
                { key: "3", value: "2", state: "active" },
              ],
            },
            { kind: "calc", left: "3", op: "%", right: "2", result: "1", verdictText: "gcd(3, 2) = 1" },
          ],
        },
        {
          title: "g = 2 >= 2 → return True",
          body:
            "The gcd is 2, which is >= 2, so X = 2 works and the function returns True. One pass over the deck plus a handful of gcd calls - the optimal approach.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "1", value: "2", state: "found" },
                { key: "2", value: "2", state: "found" },
                { key: "3", value: "2", state: "found" },
                { key: "4", value: "2", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "gcd = 2 → X = 2" },
          ],
        },
      ],
    },
  ],
};
