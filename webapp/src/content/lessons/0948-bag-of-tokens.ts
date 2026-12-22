import type { Lesson } from "../../lib/types";

export const bagOfTokens: Lesson = {
  question: 948,
  statement:
    "You start with `power` energy, a score of `0` and a bag of tokens. Playing a token **face up** costs its value in power and gives `+1` score; playing it **face down** gives its value in power and costs `1` score. Each token is played at most once, the score may never drop below zero, and you may stop at any time. Return the maximum score you can ever reach.",
  example: {
    input: "tokens = [100, 200, 300, 400], power = 200",
    output: "2",
    explanation:
      "Buy 100 (power 100, score 1), sell 400 (power 500, score 0), then buy 200 and 300 (score 2).",
  },
  tags: ["Array", "Two Pointers", "Greedy", "Sorting"],
  approaches: [
    {
      id: "exhaustive-search",
      name: "Exhaustive search",
      tagline: "Try every play order and every direction, and remember the best score seen anywhere in the tree.",
      time: "Exponential - every play order",
      space: "O(n) recursion depth",
      pseudocode: [
        "best = 0",
        "def search(remaining, power, score):",
        "    best = max(best, score)",
        "    for i, t in enumerate(remaining):",
        "        rest = remaining without t",
        "        if power >= t:          # play face up",
        "            search(rest, power - t, score + 1)",
        "        if score > 0:           # play face down",
        "            search(rest, power + t, score - 1)",
        "search(tokens, power, 0)",
        "return best",
      ],
      code: `def bag_of_tokens_score(tokens, power):
    best = 0
    def search(remaining, power, score):
        nonlocal best
        best = max(best, score)
        for i, t in enumerate(remaining):
            rest = remaining[:i] + remaining[i + 1:]
            if power >= t:              # face up: pay t, gain 1 point
                search(rest, power - t, score + 1)
            if score > 0:               # face down: gain t, lose 1 point
                search(rest, power + t, score - 1)
    search(tokens, power, 0)
    return best`,
      steps: [
        {
          title: "A tree of every possible play",
          body:
            "A search state is `(remaining tokens, power, score)`. From a state we may play any remaining token: face up if we can pay it, face down if we have a point to spend. Every such play is one child in the tree, and `best` remembers the highest score seen anywhere.\n\nThe whole search starts from `search([100,200,300,400], 200, 0)`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "array", label: "tokens", values: [100, 200, 300, 400] },
            {
              kind: "vars",
              items: [
                { name: "power", value: "200" },
                { name: "score", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Try 100 face up: 200 ≥ 100",
          body:
            "In the root frame the first token is 100. Before playing it, check the price - the comparison comes first: `200 >= 100` is True, so buying this token is legal.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: [100, 200, 300, 400],
              states: { 0: "active" },
              pointers: [{ name: "t", index: 0 }],
            },
            {
              kind: "calc",
              left: "200",
              op: ">=",
              right: "100",
              result: "True",
              verdict: "match",
              verdictText: "can afford 100 → buy",
            },
          ],
        },
        {
          title: "Pay 100 → power 100, score 1",
          body:
            "The recursive call subtracts the price: `200 - 100 = 100` power left, and the score grows to 1. The `best = max(best, score)` line immediately snapshots that as `best = 1`.\n\nThe call stack is two frames deep now.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: [100, 200, 300, 400],
              states: { 0: "visited" },
            },
            { kind: "calc", left: "200", op: "−", right: "100", result: "100" },
            {
              kind: "vars",
              items: [
                { name: "power", value: "100", state: "new" },
                { name: "score", value: "1", state: "new" },
                { name: "best", value: "1", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "search([200,300,400], 100, 1)", args: "power = 100, score = 1", state: "active" },
                { name: "search([100,200,300,400], 200, 0)", args: "power = 200, score = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Can't buy 200: 100 < 200",
          body:
            "In the new frame the cheapest remaining token costs 200, but we hold only 100. `100 >= 200` is False, so the face-up branch is skipped here.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: [100, 200, 300, 400],
              states: { 0: "out", 1: "active" },
            },
            {
              kind: "calc",
              left: "100",
              op: ">=",
              right: "200",
              result: "False",
              verdict: "too-small",
              verdictText: "100 < 200 → cannot buy",
            },
          ],
        },
        {
          title: "But score 1 > 0 → sell",
          body:
            "The second `if` is checked independently of the first: with `score = 1` we are allowed to play a token face down. That trades the point for power.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: [100, 200, 300, 400],
              states: { 0: "out", 1: "compare" },
            },
            { kind: "calc", left: "1", op: ">", right: "0", result: "True" },
            { kind: "vars", items: [{ name: "score", value: "1" }] },
          ],
        },
        {
          title: "Sell 200 → power 300, score 0",
          body:
            "`100 + 200 = 300` power, score back to 0. This branch is a dead end for a higher score: the two tokens left cost 300 and 400, so at most one more can be bought before another sale - the score never gets past 1 from here.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: [100, 200, 300, 400],
              states: { 0: "visited", 1: "visited", 2: "muted", 3: "muted" },
            },
            { kind: "calc", left: "100", op: "+", right: "200", result: "300" },
            {
              kind: "vars",
              items: [
                { name: "power", value: "300", state: "new" },
                { name: "score", value: "0", state: "new" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Backtrack: sell 400 instead",
          body:
            "The loop also tries the other tokens as sale candidates. Selling 300 tops out at 1 as well; then it tries 400: `100 + 400 = 500` - finally enough power to buy twice in a row.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: [100, 200, 300, 400],
              states: { 0: "visited", 1: "muted", 2: "muted", 3: "visited" },
            },
            { kind: "calc", left: "100", op: "+", right: "400", result: "500" },
            {
              kind: "vars",
              items: [
                { name: "power", value: "500", state: "new" },
                { name: "score", value: "0" },
              ],
            },
          ],
        },
        {
          title: "From 500: buy 200 → 300",
          body:
            "`500 >= 200`, so buy the cheapest: `500 - 200 = 300` power left, score 1.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: [100, 200, 300, 400],
              states: { 0: "visited", 1: "visited", 2: "active", 3: "visited" },
            },
            { kind: "calc", left: "500", op: ">=", right: "200", result: "True", verdict: "match", verdictText: "affordable" },
            { kind: "calc", left: "500", op: "−", right: "200", result: "300" },
            {
              kind: "vars",
              items: [
                { name: "power", value: "300", state: "new" },
                { name: "score", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Buy 300 → score 2, best 2",
          body:
            "`300 >= 300`, pay it: `300 - 300 = 0`, score 2 - and `best` rises to 2. Every remaining branch was already explored and none reached higher.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "tokens",
              values: [100, 200, 300, 400],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "calc", left: "300", op: ">=", right: "300", result: "True", verdict: "match", verdictText: "affordable" },
            { kind: "calc", left: "300", op: "−", right: "300", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "power", value: "0", state: "new" },
                { name: "score", value: "2", state: "found" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return best = 2",
          body:
            "The recursion unwinds and returns the maximum score ever recorded: 2. It is correct, but the tree has one node per play order - exponential work for four tokens, hopeless for a thousand.",
          pseudoLine: 11,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: "2", sub: "best score found by exhaustive search" },
          ],
        },
      ],
    },
    {
      id: "sort-two-pointers",
      name: "Sort + two pointers",
      tagline: "Spend the cheapest token for a point, sell the priciest one when short on power, and snapshot the best score.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "sort tokens ascending",
        "best = points = 0",
        "left, right = 0, n - 1",
        "while left <= right:",
        "    if power >= tokens[left]:",
        "        power -= tokens[left]; left += 1; points += 1",
        "        best = max(best, points)",
        "    elif points > 0:",
        "        points -= 1; power += tokens[right]; right -= 1",
        "    else:",
        "        break",
        "return best",
      ],
      code: `def bag_of_tokens_score(tokens, power):
    tokens.sort()
    best = points = 0
    left, right = 0, len(tokens) - 1
    while left <= right:
        if power >= tokens[left]:
            power -= tokens[left]
            left += 1
            points += 1
            best = max(best, points)
        elif points > 0:
            points -= 1
            power += tokens[right]
            right -= 1
        else:
            break
    return best`,
      steps: [
        {
          title: "Sort: cheap left, rich right",
          body:
            "Buying always costs exactly one token and gives exactly one point, so the cheapest token is the best one to buy. Selling gives power for a point, so the most expensive token is the best one to sell.\n\nSort ascending and keep two pointers: `left` at the cheapest, `right` at the priciest.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "tokens (sorted)",
              values: [100, 200, 300, 400],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "power", value: "200" },
                { name: "points", value: "0" },
                { name: "best", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Compare power with the cheapest: 200 ≥ 100",
          body:
            "Before spending anything, check whether the cheapest token is affordable: `200 >= 100` is True.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tokens (sorted)",
              values: [100, 200, 300, 400],
              states: { 0: "active" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "200", op: ">=", right: "100", result: "True", verdict: "match", verdictText: "affordable → buy" },
          ],
        },
        {
          title: "Buy 100 → power 100, points 1",
          body:
            "Pay the cheapest token: `200 - 100 = 100` power left and `points` goes up by one. `left` moves on to the next token, and the block finishes by snapshotting `best = max(0, 1) = 1`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tokens (sorted)",
              values: [100, 200, 300, 400],
              states: { 0: "visited", 1: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "200", op: "−", right: "100", result: "100" },
            {
              kind: "vars",
              items: [
                { name: "power", value: "100", state: "new" },
                { name: "points", value: "1", state: "new" },
                { name: "best", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Check again: 100 vs 200",
          body:
            "The next cheapest costs 200 and we hold 100: `100 >= 200` is False. Buying is off the table for now.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tokens (sorted)",
              values: [100, 200, 300, 400],
              states: { 0: "out", 1: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "100", op: ">=", right: "200", result: "False", verdict: "too-small", verdictText: "100 < 200 → cannot buy" },
          ],
        },
        {
          title: "points 1 > 0 → selling allowed",
          body:
            "The `elif` asks whether we own a point to spend: `1 > 0` is True. Selling a token is the only way to get more power.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "tokens (sorted)",
              values: [100, 200, 300, 400],
              states: { 0: "out", 1: "compare" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "1", op: ">", right: "0", result: "True" },
          ],
        },
        {
          title: "Sell 400 → power 500, points 0",
          body:
            "Play the priciest token face down: `100 + 400 = 500` power, one point gone, and `right` retreats to 300. `best` keeps the 1 we already earned even though the current score dropped to 0.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "tokens (sorted)",
              values: [100, 200, 300, 400],
              states: { 0: "out", 1: "active", 3: "visited" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "100", op: "+", right: "400", result: "500" },
            {
              kind: "vars",
              items: [
                { name: "power", value: "500", state: "new" },
                { name: "points", value: "0", state: "new" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Check 500 vs 200 → buy",
          body: "With 500 power the cheapest remaining token (200) is affordable: `500 >= 200` is True.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tokens (sorted)",
              values: [100, 200, 300, 400],
              states: { 1: "active" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "500", op: ">=", right: "200", result: "True", verdict: "match", verdictText: "affordable → buy" },
          ],
        },
        {
          title: "Buy 200 → power 300, points 1",
          body: "`500 - 200 = 300` power left; `points` returns to 1 and `left` advances to 300.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tokens (sorted)",
              values: [100, 200, 300, 400],
              states: { 1: "visited", 2: "active" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "500", op: "−", right: "200", result: "300" },
            {
              kind: "vars",
              items: [
                { name: "power", value: "300", state: "new" },
                { name: "points", value: "1", state: "new" },
                { name: "best", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Check 300 vs 300 → buy",
          body:
            "The last token between the pointers costs exactly what we hold: `300 >= 300` is True.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "tokens (sorted)",
              values: [100, 200, 300, 400],
              states: { 2: "active" },
              pointers: [
                { name: "left", index: 2 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "300", op: ">=", right: "300", result: "True", verdict: "match", verdictText: "affordable → buy" },
          ],
        },
        {
          title: "Buy 300 → points 2, best 2",
          body:
            "`300 - 300 = 0` power and `points` becomes 2 - a new best. That is the ceiling: we bought three tokens and sold one.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "tokens (sorted)",
              values: [100, 200, 300, 400],
              states: { 2: "visited" },
              pointers: [
                { name: "left", index: 3 },
                { name: "right", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "300", op: "−", right: "300", result: "0" },
            {
              kind: "vars",
              items: [
                { name: "power", value: "0", state: "new" },
                { name: "points", value: "2", state: "found" },
                { name: "best", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Pointers crossed → return 2",
          body:
            "`left = 3` is now past `right = 2`, so `while left <= right` is False: every token has been used. Return `best = 2`.\n\nSorting costs O(n log n) and the pointers sweep the array once - O(n) after the sort, with O(1) extra memory.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why the greedy is safe",
            text: "Every face-up play costs one token for one point - paying less is never worse, so buy the cheapest. Every face-down play earns power for one point - earning more is never worse, so sell the priciest. The snapshot of best handles the points spent on sales.",
          },
          visual: [
            {
              kind: "array",
              label: "tokens (sorted)",
              values: [100, 200, 300, 400],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "calc", label: "left <= right?", left: "3", op: "<=", right: "2", result: "False" },
            { kind: "answer", label: "return", value: "2", sub: "O(n log n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
