import type { Lesson } from "../../lib/types";

export const stickersToSpellWord: Lesson = {
  question: 691,
  statement:
    "You are given sticker strings and a `target` string. Each sticker is a bag of letters you may cut apart and rearrange, and you have unlimited copies of every sticker. Return the minimum number of stickers needed to spell `target`, or `-1` if it cannot be spelled.",
  example: {
    input: 'stickers = ["with","example","science"], target = "thehat"',
    output: "3",
    explanation: '"with" twice supplies t, h, t, h and "example" supplies e, a.',
  },
  tags: ["Array", "String", "Dynamic Programming", "Backtracking", "Breadth-First Search", "Memoization"],
  approaches: [
    {
      id: "plain-recursion",
      name: "Plain recursion",
      tagline: "Try every sticker at every step and recurse on what is left - no memory at all.",
      time: "O(S^T)",
      space: "O(T)",
      pseudocode: [
        "min_stickers(target):",
        "    if target is empty: return 0",
        "    best = infinity",
        "    for each sticker:",
        "        rest = target minus one of each sticker letter",
        "        if rest == target: skip    # sticker made no progress",
        "        best = min(best, 1 + min_stickers(rest))",
        "    return best (or -1 if still infinity)",
      ],
      code: `def min_stickers(stickers, target):
    if not target:
        return 0
    best = float("inf")
    for sticker in stickers:
        rest = target
        for ch in sticker:
            rest = rest.replace(ch, "", 1)
        if len(rest) == len(target):
            continue
        best = min(best, 1 + min_stickers(stickers, rest))
    return best if best < float("inf") else -1`,
      steps: [
        {
          title: 'Enter with target "thehat"',
          body:
            "The most literal idea: pick a sticker, remove the letters it can give, then recursively spell whatever is left. No memory - every branch is recomputed from scratch.\n\nThe target is not empty, so the base case does not fire; `best` starts at infinity.",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["t", "h", "e", "h", "a", "t"],
              caption: "6 letters to spell",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: 'min_stickers("thehat")', args: "no memo yet", state: "active" }],
            },
            { kind: "vars", items: [{ name: "best", value: "∞" }] },
          ],
        },
        {
          title: 'Apply "with" letter by letter',
          body:
            'For the first sticker we copy the target and remove one occurrence of each sticker letter: `w` and `i` are absent so nothing changes, `t` removes the first t, and `h` removes the first h.\n\nWhat remains is `"ehat"`.',
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: 'sticker "with"',
              chars: true,
              values: ["w", "i", "t", "h"],
              states: { 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: "rest after removing",
              chars: true,
              values: ["e", "h", "a", "t"],
              caption: '"thehat" minus w, i, t, h',
            },
          ],
        },
        {
          title: "4 < 6 → this branch counts",
          body:
            "Before recursing we check the guard: `len(rest) = 4` differs from `len(target) = 6`, so the sticker did make progress.\n\nA sticker that removes nothing would hit `continue` here - without that guard the recursion would never shrink and never end.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["t", "h", "e", "h", "a", "t"],
              states: { 0: "out", 1: "out" },
            },
            {
              kind: "calc",
              left: "4",
              op: "<",
              right: "6",
              result: "True",
              verdict: "match",
              verdictText: "rest is shorter → recurse",
            },
          ],
        },
        {
          title: 'Recurse on "ehat"',
          body:
            'The call for `"ehat"` is pushed on top of the stack; the outer call waits for its result. Inside, the loop starts over with the same three stickers.',
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "rest",
              chars: true,
              values: ["e", "h", "a", "t"],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'min_stickers("ehat")', args: "trying the same 3 stickers", state: "active" },
                { name: 'min_stickers("thehat")', args: "waiting for 1 + result", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: 'Again "with" → "ea"',
          body:
            'In the inner call the first sticker is again `"with"`: it removes `t` and `h` from `"ehat"`, leaving `"ea"`.',
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: 'sticker "with"',
              chars: true,
              values: ["w", "i", "t", "h"],
            },
            {
              kind: "array",
              label: "rest after removing",
              chars: true,
              values: ["e", "a"],
              caption: '"ehat" minus t, h',
            },
          ],
        },
        {
          title: '"with" makes no progress on "ea"',
          body:
            'Now `rest` is still `"ea"` after trying `"with"` - none of w, i, t, h is present. Equal lengths means the sticker is skipped; recursing here would loop forever.\n\nThe next sticker is `"example"`.',
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "rest",
              chars: true,
              values: ["e", "a"],
              states: { 0: "muted", 1: "muted" },
            },
            {
              kind: "calc",
              left: "2",
              op: "==",
              right: "2",
              result: "True",
              verdictText: "nothing removed → continue",
            },
          ],
        },
        {
          title: '"example" empties "ea"',
          body:
            '`e` removes the e, `a` removes the a, and the remaining letters of `"example"` (x, m, p, l, e) are no-ops. `rest` becomes the empty string.',
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "rest before",
              chars: true,
              values: ["e", "a"],
              states: { 0: "active", 1: "active" },
            },
            { kind: "vars", items: [{ name: "rest after example", value: '""', state: "new" }] },
          ],
        },
        {
          title: "Empty rest → base case returns 0",
          body:
            'The recursive call on `""` hits the base case immediately and returns 0. So the `"example"` branch at `"ea"` costs `1 + 0 = 1`.',
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'min_stickers("")', args: "base case → 0", state: "returning" },
                { name: 'min_stickers("ea")', args: "gets 1 + 0", state: "active" },
                { name: 'min_stickers("ehat")', state: "waiting" },
                { name: 'min_stickers("thehat")', state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
              verdict: "match",
              verdictText: "cost of the example branch",
            },
          ],
        },
        {
          title: "Unwind: ea = 1, ehat = 2, thehat = 3",
          body:
            'Every other branch is still explored: `"science"` on `"ea"` leaves `"a"`, which needs one more sticker, so it costs 2 and loses to 1. Back up the chain: `"ehat" = 1 + 1 = 2` and `"thehat" = 1 + 2 = 3`.\n\nThe other first stickers also get tried from `"thehat"` - none of them beats 3.',
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              label: "unwinding",
              items: [
                { name: "ea", value: "1", state: "found" },
                { name: "ehat", value: "2", state: "found" },
                { name: "thehat", value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Answer: 3",
          body:
            'Three stickers spell `"thehat"`: `"with"` twice and `"example"` once. But the search tree grows like S^T - every extra target letter multiplies the branches - which is why this version is only a starting point.',
          pseudoLine: 8,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "3", sub: '"with" + "with" + "example"' }],
        },
      ],
    },
    {
      id: "bfs",
      name: "BFS over remaining targets",
      tagline: "Treat each leftover string as a node: the first time the empty string is reached is the shortest sticker chain.",
      time: "O(S · T · 2^T)",
      space: "O(T · 2^T)",
      pseudocode: [
        "counts = letter counts of every sticker",
        "queue = [(target, 0)]     # remaining target, stickers used",
        "seen = {target: 0}        # remaining target -> stickers used",
        "while queue:",
        "    remaining, used = pop the oldest entry",
        "    if remaining is empty: return used",
        "    need = letter counts of remaining",
        "    for each sticker:",
        "        nxt = need minus sticker, floored at 0",
        "        if nxt is shorter and unseen: push (nxt, used + 1)",
        "return -1",
      ],
      code: `from collections import Counter, deque

def min_stickers(stickers, target):
    counts = [Counter(s) for s in stickers]
    queue = deque([(target, 0)])
    seen = {target: 0}
    while queue:
        remaining, used = queue.popleft()
        if not remaining:
            return used
        need = Counter(remaining)
        for sticker in counts:
            nxt = "".join(ch * max(0, need[ch] - sticker[ch]) for ch in need)
            if len(nxt) < len(remaining) and nxt not in seen:
                seen[nxt] = used + 1
                queue.append((nxt, used + 1))
    return -1`,
      steps: [
        {
          title: "Turn stickers into letter counts",
          body:
            'Before searching, compress each sticker into the letters it can supply. Order never matters - only how many of each letter we get.\n\n`"example"` has two e\'s, which is exactly why one copy can cover two e\'s in a longer target.',
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["t", "h", "e", "h", "a", "t"],
            },
            {
              kind: "hash",
              label: "sticker letters",
              entries: [
                { key: "with", value: "t1 h1 w1 i1" },
                { key: "example", value: "e2 x1 a1 m1 p1 l1" },
                { key: "science", value: "s1 c2 i1 e2 n1" },
              ],
            },
          ],
        },
        {
          title: "Queue starts with the full target",
          body:
            "This is BFS over *remaining strings*: each level is one more sticker used. Begin with `(target, 0)` and remember every leftover string ever queued, so no state is expanded twice.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "queue (front → back)", chars: true, values: ["t", "h", "e", "h", "a", "t"] },
            {
              kind: "vars",
              items: [
                { name: "used", value: "0" },
                { name: "seen", value: "{thehat: 0}" },
              ],
            },
          ],
        },
        {
          title: "Pop thehat - level 0",
          body:
            "Take the oldest entry. `remaining` is not empty, so we do not return yet - `used = 0` is only a candidate answer when the leftover is empty.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "array", label: "queue (front → back)", values: [], caption: "empty after the pop" },
            {
              kind: "vars",
              items: [
                { name: "remaining", value: '"thehat"', state: "active" },
                { name: "used", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Count what is missing",
          body:
            "The multiset of remaining letters is `t2 h2 e1 a1`. Only after counting do we decide anything - the counts drive every next move.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "need",
              entries: [
                { key: "t", value: "2", state: "active" },
                { key: "h", value: "2", state: "active" },
                { key: "e", value: "1" },
                { key: "a", value: "1" },
              ],
            },
          ],
        },
        {
          title: 'Use "with" → "thea"',
          body:
            'For each sticker, subtract its letters from `need`, never going below zero: `t: 2−1 = 1`, `h: 2−1 = 1`, while e and a are untouched.\n\nThe result `"thea"` has length 4 < 6 and was never seen, so it is pushed with `used + 1 = 1`.',
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "nxt = need − with",
              entries: [
                { key: "t", value: "1", state: "new" },
                { key: "h", value: "1", state: "new" },
                { key: "e", value: "1" },
                { key: "a", value: "1" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "nxt", value: '"thea"' },
                { name: "shorter?", value: "4 < 6 ✓" },
                { name: "seen?", value: "no → push" },
              ],
            },
          ],
        },
        {
          title: 'Also "example" and "science"',
          body:
            '`"example"` removes both e and a: `e: 1−2 → 0`, `a: 1−1 = 0`, leaving `t2 h2 = "tthh"`. `"science"` only removes the e, leaving `t2 h2 a1 = "tthha"`.\n\nThe queue now holds the whole level 1: three states, each one sticker away.',
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "queue (front → back)",
              values: ["thea", "tthh", "tthha"],
              states: { 0: "active", 1: "active", 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "from example", value: '"tthh"' },
                { name: "from science", value: '"tthha"' },
                { name: "used", value: "1 for all three" },
              ],
            },
          ],
        },
        {
          title: 'Level 2: "thea" expands',
          body:
            'Pop `"thea"`: `need = t1 h1 e1 a1`. `"with"` removes t and h → `"ea"`; `"example"` removes e and a → `"th"`; `"science"` removes only e → `"tha"`.\n\nAll three are new, so they join the back of the queue at `used = 2`.',
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "need",
              entries: [
                { key: "t", value: "1" },
                { key: "h", value: "1" },
                { key: "e", value: "1" },
                { key: "a", value: "1" },
              ],
            },
            {
              kind: "array",
              label: "queue (front → back)",
              values: ["tthh", "tthha", "ea", "th", "tha"],
              states: { 2: "active", 3: "active", 4: "active" },
            },
          ],
        },
        {
          title: 'Dead ends: "tthh" and "tthha"',
          body:
            'From `"tthh"`, `"with"` gives `"th"` - already seen - and the other two stickers change nothing. From `"tthha"` every result (`"tha"`, `"tthh"`) is already in `seen`.\n\nSkipping repeats is what keeps BFS polynomial in the number of distinct remainders.',
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "seen so far",
              entries: [
                { key: "thehat", value: "0", state: "muted" },
                { key: "thea", value: "1", state: "muted" },
                { key: "tthh", value: "1", state: "muted" },
                { key: "tthha", value: "1", state: "muted" },
                { key: "ea", value: "2" },
                { key: "th", value: "2" },
                { key: "tha", value: "2" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "new states", value: "none" }],
            },
          ],
        },
        {
          title: 'Pop "ea" at level 2 → "" appears',
          body:
            '`need = e1 a1`. `"example"` covers both → `""`, pushed at `used = 3`. `"science"` covers only the e → `"a"`, also at 3.\n\n`"th"` and `"tha"` are popped next and add nothing new, so the queue holds `["", "a"]`.',
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "queue (front → back)",
              values: ["", "a"],
              states: { 0: "found", 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "remaining", value: '"ea"' },
                { name: "pushed", value: '"", "a"' },
                { name: "used", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Pop the empty string → return 3",
          body:
            "The front of the queue is `\"\"`. Because BFS explores by levels, it arrives with the fewest stickers possible - `used = 3`.\n\nSo the answer is 3, matching the with + with + example spelling.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "remaining", value: '""', state: "found" },
                { name: "used", value: "3", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "first empty target popped" },
          ],
        },
      ],
    },
    {
      id: "memo-dfs",
      name: "Memoized DFS",
      tagline: "Same recursion, but cache every leftover target - and only try stickers that cover its first letter.",
      time: "O(S · T · 2^T)",
      space: "O(T · 2^T)",
      pseudocode: [
        "counts = letter counts of every sticker",
        'memo = {"": 0}',
        "dp(remaining):",
        "    if remaining in memo: return memo[remaining]",
        "    need = letter counts of remaining",
        "    best = infinity",
        "    for each sticker:",
        "        if sticker has no remaining[0]: skip",
        "        nxt = need minus sticker, floored at 0",
        "        if nxt is shorter: best = min(best, 1 + dp(nxt))",
        "    memo[remaining] = best",
        "    return best",
        "answer = dp(target)",
        "return answer if finite else -1",
      ],
      code: `from collections import Counter

def min_stickers(stickers, target):
    counts = [Counter(s) for s in stickers]
    memo = {"": 0}

    def dp(remaining):
        if remaining in memo:
            return memo[remaining]
        need = Counter(remaining)
        best = float("inf")
        for sticker in counts:
            if sticker[remaining[0]] == 0:
                continue
            nxt = "".join(ch * max(0, need[ch] - sticker[ch]) for ch in need)
            if len(nxt) < len(remaining):
                best = min(best, 1 + dp(nxt))
        memo[remaining] = best
        return best

    ans = dp(target)
    return ans if ans < float("inf") else -1`,
      steps: [
        {
          title: 'Call dp on "thehat"',
          body:
            "Same search as before, with two upgrades: every leftover string is cached, and `memo` already knows that `\"\"` costs 0 stickers.\n\nThe first call has nothing cached for `\"thehat\"`, so it works through its body.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "target",
              chars: true,
              values: ["t", "h", "e", "h", "a", "t"],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: 'dp("thehat")', args: "not in memo", state: "active" }],
            },
            { kind: "hash", label: "memo", entries: [{ key: '""', value: "0", state: "found" }] },
          ],
        },
        {
          title: "Count what the target needs",
          body:
            "`need = t2 h2 e1 a1`. Counting first gives the numbers every subtraction will use - no decision is made yet.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "need",
              entries: [
                { key: "t", value: "2" },
                { key: "h", value: "2" },
                { key: "e", value: "1" },
                { key: "a", value: "1" },
              ],
            },
          ],
        },
        {
          title: "First letter t → only with qualifies",
          body:
            'Whatever sticker we use first must contain `remaining[0] = \'t\'` - the t has to come from somewhere, and sticker order is irrelevant. `"example"` and `"science"` have no t, so they are skipped entirely.\n\n`"with"` is the only candidate.',
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "does sticker have t?",
              entries: [
                { key: "with", value: "1 → keep", state: "found" },
                { key: "example", value: "0 → skip", state: "muted" },
                { key: "science", value: "0 → skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Subtract: nxt = "thea"',
          body:
            '`need - with`: `t: 2−1 = 1`, `h: 2−1 = 1`, `e: 1−0 = 1`, `a: 1−0 = 1`. The leftover is `"thea"`, built in the order the letters appear in `need`.',
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "nxt",
              entries: [
                { key: "t", value: "1", state: "new" },
                { key: "h", value: "1", state: "new" },
                { key: "e", value: "1" },
                { key: "a", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "nxt", value: '"thea"' }] },
          ],
        },
        {
          title: '4 < 6 → recurse into "thea"',
          body:
            'The leftover is shorter, so `dp("thea")` is called. Its result will be added to the 1 sticker we just spent.',
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'dp("thea")', args: "not in memo", state: "active" },
                { name: 'dp("thehat")', args: "waiting", state: "waiting" },
              ],
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "dp(thea)",
              result: "?",
            },
          ],
        },
        {
          title: 'dp("thea") → "ea"',
          body:
            'Inside `"thea"`, `need = t1 h1 e1 a1` and the first letter is again `t` - again only `"with"` qualifies. Subtracting it leaves `e1 a1 = "ea"`, shorter than `"thea"`, so we recurse once more.',
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "need for thea",
              entries: [
                { key: "t", value: "1" },
                { key: "h", value: "1" },
                { key: "e", value: "1" },
                { key: "a", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "only candidate", value: "with" }, { name: "nxt", value: '"ea"', state: "new" }] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: 'dp("ea")', state: "active" },
                { name: 'dp("thea")', state: "waiting" },
                { name: 'dp("thehat")', state: "waiting" },
              ],
            },
          ],
        },
        {
          title: 'dp("ea") counts: e1 a1',
          body:
            'At the bottom, `need = e1 a1`. This time two stickers contain the first letter `e`: `"example"` (two e\'s) and `"science"` (two e\'s). Both will be tried; we keep the best.',
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "need",
              entries: [
                { key: "e", value: "1" },
                { key: "a", value: "1" },
              ],
            },
            {
              kind: "hash",
              label: "stickers with e",
              entries: [
                { key: "example", value: "e2 → candidate", state: "found" },
                { key: "science", value: "e2 → candidate", state: "found" },
              ],
            },
          ],
        },
        {
          title: 'Try "example" first',
          body:
            '`"example"` covers e and a completely: `e: 1−2 → 0`, `a: 1−1 = 0`, so `nxt = ""`. The base case is already in `memo` with value 0.\n\nThis branch costs `1 + 0 = 1`.',
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [{ key: '""', value: "0", state: "found" }],
            },
            { kind: "vars", items: [{ name: "nxt", value: '""' }, { name: "best", value: "1", state: "found" }] },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
              verdict: "match",
              verdictText: "example leaves nothing",
            },
          ],
        },
        {
          title: 'Try "science": 1 + 1 = 2',
          body:
            '`"science"` removes only the e, leaving `"a"`. That calls `dp("a")`: it needs `a1`, `"example"` covers it, so `dp("a") = 1`.\n\nSo this branch costs `1 + 1 = 2` - worse than 1, so `best` stays 1.',
          pseudoLine: 10,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "too-big",
              verdictText: "2 > 1 · keep the example branch",
            },
            { kind: "vars", items: [{ name: 'dp("a")', value: "1" }, { name: "best", value: "1" }] },
          ],
        },
        {
          title: 'Memo fills while unwinding',
          body:
            "Each solved leftover is cached before returning: `\"ea\" → 1`, `\"thea\" → 2`, `\"thehat\" → 3`. Any future branch that reaches one of these strings gets the answer instantly.\n\nThat is the whole difference from plain recursion: each distinct remainder is solved once.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "memo",
              entries: [
                { key: '""', value: "0", state: "muted" },
                { key: '"a"', value: "1", state: "muted" },
                { key: '"ea"', value: "1", state: "found" },
                { key: '"thea"', value: "2", state: "found" },
                { key: '"thehat"', value: "3", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Answer: 3",
          body:
            '`dp("thehat")` returns 3, and the final line converts infinity to `-1` when impossible - not needed here. The pruned, memoized search touches only a small fraction of the plain recursion tree.',
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "ans", value: "3", state: "found" },
                { name: "ans < ∞", value: "True" },
              ],
            },
            { kind: "answer", label: "return", value: "3", sub: "memoized · first-letter pruning" },
          ],
        },
      ],
    },
  ],
};
