import type { Lesson } from "../../lib/types";

export const flipGameII: Lesson = {
  question: 294,
  statement:
    "Two players take turns on a string of `+` and `-`: a move turns two consecutive `++` into `--`. A player with no move loses, so the last player to move wins. Return `true` if the player who moves first can guarantee a win from the starting string `s`.",
  example: {
    input: 's = "++++"',
    output: "true",
    explanation: 'Flip the middle pair: "++++" becomes "+--+". The opponent has no move left, so the first player wins.',
  },
  tags: ["String", "Backtracking", "Game Theory", "Memoization"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "Try every move and ask the opponent the same question - a move wins if it leaves them losing.",
      time: "O(c!)",
      space: "O(c · n)",
      pseudocode: [
        "def can_win(s):",
        "    for i in range(len(s) - 1):",
        '        if s[i:i+2] == "++":',
        '            nxt = s[:i] + "--" + s[i+2:]',
        "            if not can_win(nxt):",
        "                return True        # opponent is losing",
        "    return False               # no move wins",
      ],
      code: `def can_win(s):
    for i in range(len(s) - 1):
        if s[i] == '+' and s[i + 1] == '+':
            nxt = s[:i] + '--' + s[i + 2:]
            if not can_win(nxt):
                return True     # opponent cannot win from nxt
    return False            # no move, or every move loses`,
      steps: [
        {
          title: 'Root call: can_win("++++")',
          body:
            "The function answers one question: *can the player who is about to move force a win?* It scans the string for legal moves - an index `i` where `s[i]` and `s[i+1]` are both `+`.\n\nIn `++++` the legal moves start at i = 0, 1 and 2. Nothing is decided yet; we only look for moves.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["+", "+", "+", "+"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: 'can_win("++++")', args: "scanning for moves", state: "active" }],
            },
          ],
        },
        {
          title: "First move: flip i = 0",
          body:
            "At i = 0 we found `++`. Flip that pair to `--` and build the next state `--++`.\n\nThe same question now goes to the opponent through `can_win(\"--++\")`: if they cannot win from there, this move wins for us.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["+", "+", "+", "+"],
              states: { 0: "active", 1: "active", 2: "muted", 3: "muted" },
              connectors: [{ from: 0, to: 1, label: "flip", tone: "amber" }],
            },
            {
              kind: "array",
              label: "next state",
              chars: true,
              values: ["-", "-", "+", "+"],
              caption: 'flipping indices 0-1 gives "--++"',
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'can_win("--++")', args: "recurse", state: "active" },
                { name: 'can_win("++++")', args: "waiting on i = 0", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: 'Inside "--++": only move is i = 2',
          body:
            "In `--++` the only `++` starts at index 2. Flip it and recurse on `----`.\n\nThe stack grows one frame deeper - each frame waits for the answer of the frame above it.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["-", "-", "+", "+"],
              states: { 2: "active", 3: "active" },
              connectors: [{ from: 2, to: 3, label: "flip", tone: "amber" }],
            },
            {
              kind: "array",
              label: "next state",
              chars: true,
              values: ["-", "-", "-", "-"],
              caption: 'flipping indices 2-3 gives "----"',
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'can_win("----")', args: "recurse", state: "active" },
                { name: 'can_win("--++")', args: "waiting", state: "waiting" },
                { name: 'can_win("++++")', args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: '"----" has no moves → return False',
          body:
            "The loop finds no `++` at all, so line 7 returns `False`: the player to move loses because the game is already over.\n\nThis base case is what stops the recursion.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["-", "-", "-", "-"],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'can_win("----")', args: "no moves → False", state: "returning" },
                { name: 'can_win("--++")', args: "waiting", state: "waiting" },
                { name: 'can_win("++++")', args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Back in \"--++\": not False = True",
          body:
            "`can_win(\"----\")` came back `False`, and `not False` is `True` - so the move at i = 2 wins. Return `True` immediately; no other move needs to be tried.\n\nThe `--++` frame now returns to its caller.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "can_win('----')", value: "False", state: "muted" },
                { name: "not ...", value: "True", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'can_win("--++")', args: "return True", state: "returning" },
                { name: 'can_win("++++")', args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Root: not True = False → i = 0 fails",
          body:
            "Back at the root, `can_win(\"--++\")` returned `True` - meaning the *opponent* wins after our first move. So `not True` is `False`, and this branch cannot win.\n\nThe loop moves on to the next legal move.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["+", "+", "+", "+"],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "can_win('--++')", value: "True", state: "muted" },
                { name: "not ...", value: "False", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: 'can_win("++++")', args: "i = 0 failed, trying i = 1", state: "active" }],
            },
          ],
        },
        {
          title: "Try i = 1: flip the middle",
          body:
            "The next `++` starts at i = 1. Flipping it gives `+--+` - exactly the winning move from the example.\n\nAgain we recurse before claiming anything.",
          pseudoLine: 4,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["+", "+", "+", "+"],
              states: { 0: "muted", 1: "active", 2: "active", 3: "muted" },
              connectors: [{ from: 1, to: 2, label: "flip", tone: "amber" }],
            },
            {
              kind: "array",
              label: "next state",
              chars: true,
              values: ["+", "-", "-", "+"],
              caption: 'flipping indices 1-2 gives "+--+"',
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'can_win("+--+")', args: "recurse", state: "active" },
                { name: 'can_win("++++")', args: "waiting on i = 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: '"+--+" has no moves → False',
          body:
            "`+--+` contains no two consecutive `+`, so the player to move (the opponent) has nothing to play and loses: return `False`.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["+", "-", "-", "+"],
              states: { 0: "active", 1: "muted", 2: "muted", 3: "active" },
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'can_win("+--+")', args: "no moves → False", state: "returning" },
                { name: 'can_win("++++")', args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Root: not False = True → win",
          body:
            "`not False` is `True`, so the move at i = 1 wins and the root returns `True`: flip the middle pair and the opponent is stuck.\n\nBut notice the cost - every branch re-explores the whole game tree. The next approach fixes that.",
          pseudoLine: 6,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "The blow-up",
            text: "Different orders of the same moves reach the same position, and plain recursion solves each one from scratch. With c = number of ++ pairs the tree can have about c! leaves.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["+", "+", "+", "+"],
              states: { 0: "muted", 1: "found", 2: "found", 3: "muted" },
            },
            { kind: "answer", label: "return", value: "true", sub: "flip the middle pair: +--+" },
          ],
        },
      ],
    },
    {
      id: "memo-search",
      name: "Memoized game search",
      tagline: "Same search, but remember every position's verdict so a repeated position returns instantly.",
      time: "O(2^c · c)",
      space: "O(2^c)",
      pseudocode: [
        "memo = {}",
        "def search(state):",
        "    if state in memo: return memo[state]",
        "    for i in range(len(state) - 1):",
        '        if state[i:i+2] == "++":',
        "            nxt = flip(state, i)",
        "            if not search(nxt):",
        "                memo[state] = True",
        "                return True",
        "    memo[state] = False",
        "    return False",
        "return search(s)",
      ],
      code: `def can_win(s):
    memo = {}
    def search(state):
        if state in memo:
            return memo[state]
        for i in range(len(state) - 1):
            if state[i] == '+' and state[i + 1] == '+':
                nxt = state[:i] + '--' + state[i + 2:]
                if not search(nxt):
                    memo[state] = True
                    return True
        memo[state] = False
        return False
    return search(s)`,
      steps: [
        {
          title: 'search("++++"): check the cache first',
          body:
            "The search is the same as before, with one addition: `memo` maps a position to its already-known verdict. Before doing any work, check whether this position was solved before.\n\n`memo` is empty, so this is a miss and we scan for moves.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["+", "+", "+", "+"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "hash", label: "memo", entries: [], emptyHint: "no cached positions yet" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: 'search("++++")', args: "cache miss", state: "active" }],
            },
          ],
        },
        {
          title: 'i = 0 → recurse on "--++"',
          body:
            "The first legal move flips indices 0-1, producing `--++`. Compute the next state, then recurse on it before deciding anything.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["+", "+", "+", "+"],
              states: { 0: "active", 1: "active" },
              connectors: [{ from: 0, to: 1, label: "flip", tone: "amber" }],
            },
            { kind: "array", label: "next state", chars: true, values: ["-", "-", "+", "+"] },
            { kind: "hash", label: "memo", entries: [], emptyHint: "still empty" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'search("--++")', args: "recurse", state: "active" },
                { name: 'search("++++")', args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: 'Inside "--++": recurse on "----"',
          body:
            "`--++` misses the cache too. Its only move flips indices 2-3, giving `----`, and the stack grows again.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["-", "-", "+", "+"],
              states: { 2: "active", 3: "active" },
              connectors: [{ from: 2, to: 3, label: "flip", tone: "amber" }],
            },
            { kind: "array", label: "next state", chars: true, values: ["-", "-", "-", "-"] },
            { kind: "hash", label: "memo", entries: [], emptyHint: "still empty" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'search("----")', args: "recurse", state: "active" },
                { name: 'search("--++")', args: "waiting", state: "waiting" },
                { name: 'search("++++")', args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: '"----": no moves → cache False',
          body:
            "No `++` exists, so the loop ends and the verdict is stored *before* returning: `memo[\"----\"] = False`.\n\nAny later call on `----` will be answered straight from the cache.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [{ key: '"----"', value: "False", state: "new" }],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'search("----")', args: "return False", state: "returning" },
                { name: 'search("--++")', args: "waiting", state: "waiting" },
                { name: 'search("++++")', args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: 'Back in "--++": cache True',
          body:
            "`search(\"----\")` returned `False`, so `not False` is `True` - `--++` is a winning position. Store the verdict, `memo[\"--++\"] = True`, and return.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "search('----')", value: "False", state: "muted" },
                { name: "not ...", value: "True", state: "found" },
              ],
            },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: '"----"', value: "False" },
                { key: '"--++"', value: "True", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'search("--++")', args: "return True", state: "returning" },
                { name: 'search("++++")', args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Root: i = 0 fails, try i = 1",
          body:
            "The root sees `search(\"--++\") = True`, so `not True` is `False` and i = 0 is not a winning move. Move on: flip indices 1-2 to get `+--+`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["+", "+", "+", "+"],
              states: { 0: "out", 1: "active", 2: "active" },
              connectors: [{ from: 1, to: 2, label: "flip", tone: "amber" }],
            },
            { kind: "array", label: "next state", chars: true, values: ["+", "-", "-", "+"] },
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: '"----"', value: "False" },
                { key: '"--++"', value: "True" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'search("+--+")', args: "recurse", state: "active" },
                { name: 'search("++++")', args: "waiting on i = 1", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: '"+--+": no moves → cache False',
          body:
            "`+--+` has no `++`, so the loop ends and `memo[\"+--+\"] = False` is stored before returning `False`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: '"----"', value: "False" },
                { key: '"--++"', value: "True" },
                { key: '"+--+"', value: "False", state: "new" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'search("+--+")', args: "return False", state: "returning" },
                { name: 'search("++++")', args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Root: not False → cache True, return",
          body:
            "`not False` is `True`, so the root is winning: `memo[\"++++\"] = True` and return `True`.\n\nOn a longer string the payoff is huge: from `\"++++++\"`, two different move orders both reach `----++`, and the second visit is answered from the cache in O(1).",
          pseudoLine: 9,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why it helps",
            text: "Each position is solved once. There are at most 2^c reachable positions (each of the c starting ++ pairs is either flipped or not), far fewer than the c! move orders.",
          },
          visual: [
            {
              kind: "hash",
              label: "memo (final)",
              entries: [
                { key: '"----"', value: "False" },
                { key: '"--++"', value: "True" },
                { key: '"+--+"', value: "False" },
                { key: '"++++"', value: "True", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["+", "+", "+", "+"],
              states: { 0: "muted", 1: "found", 2: "found", 3: "muted" },
            },
            { kind: "answer", label: "return", value: "true", sub: "O(2^c · c) time · O(2^c) space" },
          ],
        },
      ],
    },
    {
      id: "grundy",
      name: "Sprague-Grundy",
      tagline: "Every block of +'s is an independent game; XOR their Grundy numbers - non-zero means the first player wins.",
      time: "O(n + c²)",
      space: "O(c)",
      pseudocode: [
        "runs = lengths of the maximal '+' blocks",
        "g[p] = Grundy number of a block of length p   # g[0] = g[1] = 0",
        "for p in 2..max(runs):",
        "    reach = { g[i] ^ g[p-2-i] for i in 0..p-2 }",
        "    g[p] = mex(reach)     # smallest non-negative missing",
        "total = g[r] XOR'd over all runs",
        "return total != 0         # non-zero → first player wins",
      ],
      code: `def can_win(s):
    runs = [len(r) for r in s.split('-') if r]
    g = [0] * (max(runs, default=0) + 1)
    for p in range(2, len(g)):
        reach = {g[i] ^ g[p - 2 - i] for i in range(p - 1)}
        m = 0
        while m in reach:
            m += 1
        g[p] = m
    total = 0
    for p in runs:
        total ^= g[p]
    return total != 0`,
      steps: [
        {
          title: "Split into independent blocks",
          body:
            "A `--` splits the string into blocks that never interact: a move inside one block cannot change another. So the game is a sum of independent games, one per maximal run of `+`.\n\nFor `++++` there is a single run of length 4.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["+", "+", "+", "+"],
              states: { 0: "active", 1: "active", 2: "active", 3: "active" },
              caption: "one block, no '-' separators",
            },
            { kind: "vars", items: [{ name: "runs", value: "[4]", state: "active" }] },
          ],
        },
        {
          title: "Base cases: g[0] = g[1] = 0",
          body:
            "`g[p]` is the Grundy number of a single block of length p. A block of length 0 or 1 has no `++`, so the player to move loses - its Grundy number is 0.\n\nEverything longer is built from these.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "g[p]",
              values: [0, 0],
              indexLabels: [0, 1],
              states: { 0: "muted", 1: "muted" },
              caption: "no move inside a block of length 0 or 1",
            },
          ],
        },
        {
          title: "p = 2: compute reachable Grundy numbers",
          body:
            "A move in a block of length p flips a pair at index i and splits it into a left block of length i and a right block of length p-2-i. The resulting position has Grundy number `g[i] ^ g[p-2-i]`.\n\nFor p = 2 there is one split: i = 0 gives `g[0] ^ g[0]`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "g[p]",
              values: [0, 0],
              indexLabels: [0, 1],
              pointers: [{ name: "p", index: 1 }],
            },
            { kind: "calc", label: "split i = 0 → (0, 0)", left: "g[0]", op: "^", right: "g[0]", result: "0" },
            { kind: "hash", label: "reach", entries: [{ key: "0 ^ 0", value: "0", state: "new" }] },
          ],
        },
        {
          title: "p = 2: mex{0} = 1",
          body:
            "`mex` is the smallest non-negative integer not in the set. 0 is taken, so `g[2] = 1`.\n\nMeaning: a block of 2 is a first-player win.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "reach",
              entries: [{ key: "0", value: "taken", state: "found" }],
            },
            {
              kind: "vars",
              items: [
                { name: "mex", value: "0 is taken → try 1 → 1 is free", state: "active" },
                { name: "g[2]", value: "1", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "g[p]",
              values: [0, 0, 1],
              indexLabels: [0, 1, 2],
              states: { 2: "found" },
            },
          ],
        },
        {
          title: "p = 3: reach = {0} → g[3] = 1",
          body:
            "Two splits: i = 0 → `g[0] ^ g[1] = 0`, and i = 1 → `g[1] ^ g[0] = 0`. The set is just `{0}`, so mex is 1 again.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "g[p]",
              values: [0, 0, 1],
              indexLabels: [0, 1, 2],
              pointers: [{ name: "p", index: 2 }],
            },
            { kind: "calc", label: "split i = 0 → (0, 1)", left: "g[0]", op: "^", right: "g[1]", result: "0" },
            { kind: "calc", label: "split i = 1 → (1, 0)", left: "g[1]", op: "^", right: "g[0]", result: "0" },
            {
              kind: "hash",
              label: "reach",
              entries: [
                { key: "g[0]^g[1]", value: "0" },
                { key: "g[1]^g[0]", value: "0" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "mex{0}", value: "1 → g[3] = 1", state: "found" }],
            },
          ],
        },
        {
          title: "p = 4: reach = {1, 0, 1} = {0, 1}",
          body:
            "Three splits now: i = 0 → `g[0] ^ g[2] = 0 ^ 1 = 1`, i = 1 → `g[1] ^ g[1] = 0`, i = 2 → `g[2] ^ g[0] = 1`.\n\nThe distinct values are `{0, 1}` - the set, not the list, is what matters.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "g[p]",
              values: [0, 0, 1, 1],
              indexLabels: [0, 1, 2, 3],
              pointers: [{ name: "p", index: 3 }],
            },
            { kind: "calc", label: "split i = 0 → (0, 2)", left: "g[0]", op: "^", right: "g[2]", result: "1" },
            { kind: "calc", label: "split i = 1 → (1, 1)", left: "g[1]", op: "^", right: "g[1]", result: "0" },
            { kind: "calc", label: "split i = 2 → (2, 0)", left: "g[2]", op: "^", right: "g[0]", result: "1" },
            {
              kind: "hash",
              label: "reach",
              entries: [
                { key: "1", value: "taken", state: "found" },
                { key: "0", value: "taken", state: "found" },
              ],
            },
          ],
        },
        {
          title: "p = 4: mex{0, 1} = 2",
          body:
            "0 and 1 are both present, so the smallest missing value is 2: `g[4] = 2`.\n\nThe whole g table is now complete for runs up to length 4.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "reach",
              entries: [
                { key: "0", value: "taken", state: "found" },
                { key: "1", value: "taken", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "mex", value: "2 is free → g[4] = 2", state: "found" }],
            },
            {
              kind: "array",
              label: "g[p]",
              values: [0, 0, 1, 1, 2],
              indexLabels: [0, 1, 2, 3, 4],
              states: { 4: "found" },
            },
          ],
        },
        {
          title: "XOR the runs: 2 ≠ 0 → win",
          body:
            "The Grundy number of the whole string is the XOR over its runs: `g[4] = 2`. A non-zero value means the first player has a winning move - exactly the theorem behind this approach.\n\nFor `++++` the theorem agrees with the search: `true`.",
          pseudoLine: 7,
          codeLine: 13,
          note: {
            kind: "tip",
            title: "Why XOR",
            text: "Independently combined games add under XOR. Zero means every move hands the opponent a non-zero position; non-zero means some move reaches zero.",
          },
          visual: [
            { kind: "calc", label: "total = XOR of g[run]", left: "0", op: "^", right: "g[4] = 2", result: "2", verdict: "match", verdictText: "non-zero → first player wins" },
            { kind: "answer", label: "return", value: "true", sub: "O(n + c²) time · O(c) space" },
          ],
        },
      ],
    },
  ],
};
