import type { Lesson } from "../../lib/types";

export const countOfMatchesInTournament: Lesson = {
  question: 1688,
  statement:
    "You are given `n`, the number of teams in a knockout tournament. If the current number of teams is even, `n / 2` matches are played and `n / 2` teams advance. If it is odd, one team gets a bye, `(n - 1) / 2` matches are played, and `(n - 1) / 2 + 1` teams advance. Return the total number of matches played until a champion is decided.",
  example: {
    input: "n = 7",
    output: "6",
    explanation:
      "Round 1: 3 matches leave 4 teams. Round 2: 2 matches leave 2 teams. Round 3: 1 match leaves the champion. Total: 3 + 2 + 1 = 6.",
  },
  tags: ["Math", "Simulation"],
  approaches: [
    {
      id: "simulate-rounds",
      name: "Simulate the rounds",
      tagline: "Play the tournament literally: pair teams, count the matches, carry the survivors forward.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "matches = 0",
        "while n > 1:",
        "    matches += n // 2",
        "    n = (n + 1) // 2    # winners + bye",
        "return matches",
      ],
      code: `def number_of_matches(n):
    matches = 0
    while n > 1:
        matches += n // 2
        n = (n + 1) // 2
    return matches`,
      steps: [
        {
          title: "Seven teams line up",
          body:
            "Track two numbers: `n`, the teams still playing, and `matches`, the matches played so far.\n\nHere `n = 7` and `matches = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "teams",
              values: [1, 2, 3, 4, 5, 6, 7],
              caption: "seven teams enter the tournament",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "7" },
                { name: "matches", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Round 1: pair 7 teams",
          body:
            "7 is odd, so 3 pairs form and one team gets a bye (the mint pointer). The arcs show the pairs.\n\nThis round plays `7 // 2 = 3` matches.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "teams",
              values: [1, 2, 3, 4, 5, 6, 7],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare", 4: "compare", 5: "compare", 6: "active" },
              pointers: [{ name: "bye", index: 6, tone: "mint" }],
              connectors: [
                { from: 0, to: 1, label: "match", tone: "accent" },
                { from: 2, to: 3, label: "match", tone: "accent" },
                { from: 4, to: 5, label: "match", tone: "accent" },
              ],
            },
            { kind: "calc", label: "matches this round", left: "7", op: "//", right: "2", result: "3" },
          ],
        },
        {
          title: "Four teams advance",
          body:
            "The survivors are the 3 winners plus the team with the bye: `3 + 1 = 4`, which is exactly `(7 + 1) // 2`.\n\nAdd the round's matches to the total: `matches = 0 + 3 = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "winners + bye", left: "3", op: "+", right: "1", result: "4" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4", state: "active" },
                { name: "matches", value: "3", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Round 2: pair 4 teams",
          body:
            "4 is even, so every team finds a partner and nobody gets a bye.\n\nThis round plays `4 // 2 = 2` matches.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "teams",
              values: [1, 2, 3, 4],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare" },
              connectors: [
                { from: 0, to: 1, label: "match", tone: "accent" },
                { from: 2, to: 3, label: "match", tone: "accent" },
              ],
            },
            { kind: "calc", label: "matches this round", left: "4", op: "//", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "4" },
                { name: "matches", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Two teams advance",
          body:
            "Both winners move on, so `n = 2`, and the total becomes `matches = 3 + 2 = 5`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "winners advance", left: "4", op: "//", right: "2", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2", state: "active" },
                { name: "matches", value: "5", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Round 3: the final",
          body:
            "With 2 teams left there is exactly one match: `2 // 2 = 1`.\n\nAfter it, `n = 1` and the champion is decided.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "teams",
              values: [1, 2],
              states: { 0: "compare", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "final", tone: "amber" }],
            },
            { kind: "calc", label: "matches this round", left: "2", op: "//", right: "2", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "2" },
                { name: "matches", value: "5" },
              ],
            },
          ],
        },
        {
          title: "One champion left",
          body:
            "The last match leaves a single team, so `while n > 1` is now false and the loop stops.\n\nThe running total is `matches = 5 + 1 = 6`.",
          pseudoLine: 2,
          codeLine: 3,
          note: {
            kind: "tip",
            title: "Why the loop is short",
            text: "Every round roughly halves n, so n = 7 needs only 3 rounds and even a billion teams would need about 30.",
          },
          visual: [
            {
              kind: "array",
              label: "teams",
              values: [1],
              states: { 0: "found" },
              caption: "the champion",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "1", state: "found" },
                { name: "matches", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 6",
          body:
            "The loop is done, so the function returns the accumulated match count: 6.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "3 + 2 + 1 matches" }],
        },
      ],
    },
    {
      id: "elimination-count",
      name: "Every match eliminates one team",
      tagline: "A knockout match always removes exactly one team, so count the eliminations instead of the rounds.",
      time: "O(1)",
      space: "O(1)",
      pseudocode: [
        "# each match eliminates exactly one team",
        "# n teams -> 1 champion needs n - 1 eliminations",
        "return n - 1",
      ],
      code: `def number_of_matches(n):
    # each match eliminates exactly one team
    # n teams -> 1 champion needs n - 1 eliminations
    return n - 1`,
      steps: [
        {
          title: "Seven teams, one champion",
          body:
            "Whatever the pairing, a match is played by two teams and produces one winner - so **every match removes exactly one team** from the tournament.\n\nWe start with 7 teams and must end with 1 champion.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "teams", values: [1, 2, 3, 4, 5, 6, 7] },
            {
              kind: "vars",
              items: [
                { name: "teams", value: "7" },
                { name: "champions", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Count the eliminations: 7 − 1",
          body:
            "6 teams have to disappear before only the champion remains. Compute that first: `7 - 1 = 6`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "calc", label: "eliminations", left: "7", op: "−", right: "1", result: "6" },
            {
              kind: "array",
              label: "teams",
              values: [1, 2, 3, 4, 5, 6, 7],
              states: { 0: "out", 1: "out", 2: "out", 3: "out", 4: "out", 5: "out", 6: "found" },
              caption: "6 teams leave, 1 stays",
            },
          ],
        },
        {
          title: "Six eliminations = six matches",
          body:
            "One elimination per match means the match count equals the elimination count: **6 matches**.\n\nNo round-by-round simulation needed.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "eliminations", value: "6" },
                { name: "matches", value: "6", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Cross-check with the rounds",
          body:
            "The simulation said the same thing: round 1 plays 3 matches, round 2 plays 2, round 3 plays 1.\n\n`3 + 2 + 1 = 6`. Two different routes, one answer.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "round 1", value: "3" },
                { name: "round 2", value: "2" },
                { name: "round 3", value: "1" },
                { name: "total", value: "6", state: "found" },
              ],
            },
            { kind: "calc", left: "3 + 2", op: "+", right: "1", result: "6" },
          ],
        },
        {
          title: "Works for any n: 8 teams",
          body:
            "With 8 teams the rounds would be 4 + 2 + 1 = 7 matches - and `8 - 1 = 7` agrees instantly.\n\nThe formula never looks at the round structure at all.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "calc", left: "8", op: "−", right: "1", result: "7" },
            {
              kind: "vars",
              items: [
                { name: "8 teams", value: "4 + 2 + 1 = 7" },
                { name: "n − 1", value: "7", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 6",
          body:
            "For the given input `n = 7` the function returns `n - 1 = 6` in constant time.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "O(1) time · O(1) space" }],
        },
      ],
    },
  ],
};
