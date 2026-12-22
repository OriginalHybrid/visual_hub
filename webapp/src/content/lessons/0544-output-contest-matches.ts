import type { Lesson } from "../../lib/types";

export const outputContestMatches: Lesson = {
  question: 544,
  statement:
    "During the playoffs, the `n` teams (n is a power of 2) are ranked 1 to n. Each round pairs the strongest remaining team with the weakest, the second strongest with the second weakest, and so on. Given `n`, return the final match as a string, where a match is written `(a,b)` with the stronger team first.",
  example: {
    input: "n = 4",
    output: "((1,4),(2,3))",
    explanation: "Round 1 pairs 1 with 4 and 2 with 3. Round 2 pairs the two matches: ((1,4),(2,3)).",
  },
  tags: ["String", "Simulation", "Recursion"],
  approaches: [
    {
      id: "queue-simulation",
      name: "Queue simulation",
      tagline: "Line the teams up and literally play the tournament: strongest vs weakest, matches into the next round.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "queue = [str(1), str(2), ..., str(n)]",
        "while len(queue) > 1:",
        "    next_round = []",
        "    for _ in range(len(queue) // 2):",
        "        strongest = queue.pop(0)     # O(n): everyone shifts",
        "        weakest = queue.pop()",
        '        next_round.append("({},{})".format(strongest, weakest))',
        "    queue = next_round",
        "return queue[0]",
      ],
      code: `def find_contest_match(n):
    queue = [str(i) for i in range(1, n + 1)]
    while len(queue) > 1:
        next_round = []
        for _ in range(len(queue) // 2):
            strongest = queue.pop(0)
            weakest = queue.pop()
            next_round.append("({},{})".format(strongest, weakest))
        queue = next_round
    return queue[0]`,
      steps: [
        {
          title: "Line up the teams",
          body:
            "The most literal way to simulate a tournament: keep a list of the teams still alive, strongest at the front. `str` is applied now because a match is eventually a piece of text.\n\nThe loop keeps running until a single match is left.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: ["1", "2", "3", "4"],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 3, tone: "mint" },
              ],
              caption: "front = strongest · back = weakest",
            },
            { kind: "vars", items: [{ name: "n", value: "4" }] },
          ],
        },
        {
          title: "Round 1: take 1 and 4",
          body:
            "`queue.pop(0)` removes the front - the strongest, 1. `queue.pop()` removes the back - the weakest, 4.\n\nPopping from the front is the expensive part: every other element shifts one slot left, O(n) per pop.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: ["1", "2", "3", "4"],
              states: { 0: "out", 3: "out" },
              pointers: [
                { name: "pop(0)", index: 0 },
                { name: "pop()", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "strongest", value: '"1"', state: "active" },
                { name: "weakest", value: '"4"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "Wrap them: (1,4)",
          body:
            "Format the pair as `(strongest,weakest)` and append it to the next round: `next_round = [\"(1,4)\"]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "next_round",
              values: ["(1,4)"],
              states: { 0: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "strongest", value: '"1"' },
                { name: "weakest", value: '"4"' },
              ],
            },
          ],
        },
        {
          title: "Second pair: 2 and 3",
          body:
            "The queue now holds just 2 and 3 - again the front and the back. Pop both: `strongest = \"2\"`, `weakest = \"3\"`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: ["2", "3"],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "strongest", value: '"2"', state: "active" },
                { name: "weakest", value: '"3"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "Round 1 done: two matches",
          body:
            "The second pair becomes `(2,3)`, so `next_round = [\"(1,4)\", \"(2,3)\"]` - the whole round rebuilt.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "next_round",
              values: ["(1,4)", "(2,3)"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Next round: queue = next_round",
          body:
            "`queue = next_round` swaps the teams for matches. The same pop-the-ends rule now pairs match against match: `(1,4)` is the strongest, `(2,3)` the weakest.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: ["(1,4)", "(2,3)"],
              pointers: [
                { name: "front", index: 0 },
                { name: "back", index: 1, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Final match: ((1,4),(2,3))",
          body:
            "The last two entries pop and wrap once more. Now `len(queue) == 1`, the while loop stops, and the single remaining string is returned.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "queue",
              values: ["((1,4),(2,3))"],
              states: { 0: "found" },
            },
            { kind: "answer", label: "return", value: '"((1,4),(2,3))"', sub: "the final match" },
          ],
        },
      ],
    },
    {
      id: "round-pairing",
      name: "Round-by-round pairing",
      tagline: "Never pop: each round reads matches[i] and matches[-1-i] and builds the next list at once.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "matches = [str(1), str(2), ..., str(n)]",
        "while len(matches) > 1:",
        "    half = len(matches) // 2",
        '    matches = [f"({matches[i]},{matches[-1-i]})" for i in range(half)]',
        "return matches[0]",
      ],
      code: `def find_contest_match(n):
    matches = [str(i) for i in range(1, n + 1)]
    while len(matches) > 1:
        half = len(matches) // 2
        matches = ["({},{})".format(matches[i], matches[-1 - i])
                   for i in range(half)]
    return matches[0]`,
      steps: [
        {
          title: "Read the ends by index",
          body:
            "Instead of popping (which shifts the list), read both ends by index: `matches[i]` and `matches[-1 - i]`. One comprehension builds the whole next round at once.\n\nRound 1 starts with four seed strings.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "matches",
              values: ["1", "2", "3", "4"],
              pointers: [
                { name: "i", index: 0 },
                { name: "-1-i", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "i = 0: pair 1 with 4",
          body:
            "The two pointed cells are 1 and 4, so the first entry of the new list is `(1,4)`.\n\nNothing is removed - the old list is read, a new one is written.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "matches",
              values: ["1", "2", "3", "4"],
              states: { 0: "active", 3: "compare" },
              connectors: [{ from: 0, to: 3, label: "(1,4)" }],
              pointers: [
                { name: "i", index: 0 },
                { name: "-1-i", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "matches[i]", value: '"1"' },
                { name: "matches[-1-i]", value: '"4"' },
              ],
            },
          ],
        },
        {
          title: "i = 1: pair 2 with 3",
          body:
            "Next index: `matches[1] = \"2\"` and `matches[-2] = \"3\"` → `(2,3)`.\n\n`half = 2`, so the comprehension stops here - the new list has two entries.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "matches",
              values: ["1", "2", "3", "4"],
              states: { 0: "muted", 1: "active", 2: "compare", 3: "muted" },
              connectors: [{ from: 1, to: 2, label: "(2,3)" }],
            },
            { kind: "array", label: "next round", values: ["(1,4)", "(2,3)"] },
          ],
        },
        {
          title: "Swap in the new round",
          body:
            "`matches = [\"(1,4)\", \"(2,3)\"]`. The while condition still sees 2 > 1, so another round runs with `half = 1`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "matches",
              values: ["(1,4)", "(2,3)"],
              pointers: [
                { name: "i", index: 0 },
                { name: "-1-i", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "half", value: "1" }] },
          ],
        },
        {
          title: "Pair the two matches",
          body:
            "With `i = 0`: `matches[0] = \"(1,4)\"` and `matches[-1] = \"(2,3)\"` are wrapped into `((1,4),(2,3))`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "matches",
              values: ["(1,4)", "(2,3)"],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "wrap", tone: "amber" }],
            },
            {
              kind: "vars",
              items: [
                { name: "matches[i]", value: '"(1,4)"' },
                { name: "matches[-1-i]", value: '"(2,3)"' },
              ],
            },
          ],
        },
        {
          title: "Return the last match",
          body:
            "`len(matches) == 1` ends the loop, and `matches[0]` is returned.\n\nEach round copies every character once and there are log n rounds, so the character work is O(n log n) - even though only n - 1 matches are ever formed.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "answer", label: "return", value: '"((1,4),(2,3))"', sub: "n/2 + n/4 + ... = n - 1 matches" },
          ],
        },
      ],
    },
    {
      id: "bracket-tree",
      name: "Bracket tree, render once",
      tagline: "Pair matches into tuples without formatting, then serialize the tree once into a token list.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "nodes = [1, 2, ..., n]                 # leaves are seed numbers",
        "while len(nodes) > 1:",
        "    nodes = [(nodes[i], nodes[-1-i]) for i in range(len(nodes) // 2)]",
        "out = []",
        "def render(node):",
        "    if node is a number:",
        "        out.append(str(node)); return",
        '    out.append("(")',
        "    render(node[0])",
        '    out.append(",")',
        "    render(node[1])",
        '    out.append(")")',
        "render(nodes[0])",
        'return "".join(out)',
      ],
      code: `def find_contest_match(n):
    nodes = list(range(1, n + 1))
    while len(nodes) > 1:
        nodes = [(nodes[i], nodes[-1 - i]) for i in range(len(nodes) // 2)]
    out = []

    def render(node):
        if isinstance(node, int):
            out.append(str(node))
            return
        out.append("(")
        render(node[0])
        out.append(",")
        render(node[1])
        out.append(")")

    render(nodes[0])
    return "".join(out)`,
      steps: [
        {
          title: "Pair into tuples, not text",
          body:
            "String building was the expensive part of the previous versions. Here each round only creates tuples - no characters are copied.\n\nThe leaves are the seed numbers 1 to n.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nodes (leaves)",
              values: [1, 2, 3, 4],
              pointers: [
                { name: "i", index: 0 },
                { name: "-1-i", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Round 1: (1,4) and (2,3)",
          body:
            "The same first-with-last pairing, but the result is a pair of numbers: `nodes = [(1,4), (2,3)]`.\n\nIn memory those are two small tuples, not two strings.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: [1, 2, 3, 4],
              states: { 0: "active", 1: "active", 2: "compare", 3: "compare" },
              connectors: [
                { from: 0, to: 3, label: "(1,4)" },
                { from: 1, to: 2, label: "(2,3)" },
              ],
            },
            { kind: "vars", items: [{ name: "nodes", value: "[(1,4), (2,3)]" }] },
          ],
        },
        {
          title: "Round 2: one root tuple",
          body:
            "`len(nodes) == 2`, so one more round: `[(1,4), (2,3)]` becomes `[((1,4),(2,3))]`.\n\nThe whole bracket is now a single nested tuple - still no string.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nodes",
              values: ["(1,4)", "(2,3)"],
              connectors: [{ from: 0, to: 1, label: "wrap", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "nodes[0]", value: "((1,4),(2,3))", state: "found" }] },
          ],
        },
        {
          title: "Render: open the root",
          body:
            "Now serialize once. `render` appends tiny pieces to `out` instead of building intermediate strings: first the root's `(`, then it recurses into the left child, which opens another `(`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "out",
              chars: true,
              values: ["(", "("],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "frames",
              label: "render stack",
              frames: [
                { name: "render((1,4))", state: "active" },
                { name: "render(root)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Left match emits 1, comma, 4, close",
          body:
            "Inside `render((1,4))`: the leaf 1 is a number, so `out.append(str(1))`; then a comma, then leaf 4, then the closing `)`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "out",
              chars: true,
              values: ["(", "(", "1", ",", "4", ")"],
              states: { 2: "found", 4: "found", 5: "active" },
            },
            {
              kind: "frames",
              label: "render stack",
              frames: [
                { name: "render(4)", state: "returning" },
                { name: "render((1,4))", state: "active" },
                { name: "render(root)", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Comma, then the right match",
          body:
            "Back in the root: append `,`, then recurse into `(2,3)`, which opens `(` and emits its first leaf, 2.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "out",
              chars: true,
              values: ["(", "(", "1", ",", "4", ")", ",", "(", "2"],
              states: { 6: "visited", 7: "visited", 8: "active" },
            },
          ],
        },
        {
          title: "Close everything",
          body:
            "After 3 the right match closes with `)`, and the root appends the final `)`.\n\nThe token list is exactly the final string, split into pieces.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "out",
              chars: true,
              values: ["(", "(", "1", ",", "4", ")", ",", "(", "2", ",", "3", ")", ")"],
              states: { 10: "found", 11: "visited", 12: "active" },
            },
          ],
        },
        {
          title: "Join once → final string",
          body:
            "`\"\".join(out)` creates a single string at the very end - every character is copied exactly once. Building the tuples is O(n) and rendering is O(n): total O(n).",
          pseudoLine: 14,
          codeLine: 18,
          visual: [
            { kind: "answer", label: "return", value: '"((1,4),(2,3))"', sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
