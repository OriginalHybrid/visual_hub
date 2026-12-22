import type { Lesson } from "../../lib/types";

export const dota2Senate: Lesson = {
  question: 649,
  statement:
    "The Dota2 senate has two parties: Radiant (`R`) and Dire (`D`). Senators act in order; each may ban one opposing senator, who loses every future turn. When one party has no senators left, the other announces victory. Given `senate`, return `\"Radiant\"` or `\"Dire\"`.",
  example: {
    input: 'senate = "RDD"',
    output: '"Dire"',
    explanation:
      'The first R bans a D, the remaining D bans that R, and the last D wins alone. With "RD" the single R bans the single D → "Radiant".',
  },
  tags: ["String", "Greedy", "Queue", "Simulation"],
  approaches: [
    {
      id: "naive-simulation",
      name: "Naive simulation",
      tagline: "Track who is banned and let each live senator ban the next live opponent.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "banned = [False] * n",
        "repeat forever:",
        "    for i in 0..n-1:",
        "        if banned[i]: skip",
        "        j = next index after i (wrapping)",
        "        while j != i and (banned[j] or senate[j] == senate[i]):",
        "            j = next index after j (wrapping)",
        "        if j == i: return the party of senate[i]",
        "        banned[j] = True        # senator i bans senator j",
      ],
      code: `def predict_party(senate):
    n = len(senate)
    banned = [False] * n
    while True:
        for i in range(n):
            if banned[i]:
                continue
            j = (i + 1) % n
            while j != i and (banned[j] or senate[j] == senate[i]):
                j = (j + 1) % n
            if j == i:
                return "Radiant" if senate[i] == "R" else "Dire"
            banned[j] = True`,
      steps: [
        {
          title: "Set up: nobody banned",
          body:
            "At the start every senator can still act. We go around the circle in index order; a senator who is not banned bans the next live opponent.\n\nThe array shows the senate `RDD`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "senate",
              chars: true,
              values: ["R", "D", "D"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "banned", value: "none" },
              ],
            },
          ],
        },
        {
          title: "i = 0 (R) scans for an opponent",
          body:
            "Senator 0 is Radiant. It looks at `j = 1`: is that senator banned? No. Is it the same party? No - it is D.\n\nSo `j = 1` is a valid target. This check happens before any ban.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "senate",
              chars: true,
              values: ["R", "D", "D"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "senate[i]", value: "R" },
                { name: "senate[j]", value: "D" },
                { name: "banned[j]?", value: "no" },
                { name: "same party?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "Ban the D at index 1",
          body:
            "The target is confirmed, so senator 0 bans senator 1: `banned[1] = True`.\n\nFrom now on index 1 is skipped whenever the turn reaches it.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "senate",
              chars: true,
              values: ["R", "D", "D"],
              states: { 0: "active", 1: "out" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "vars", items: [{ name: "banned", value: "[1]" }] },
          ],
        },
        {
          title: "i = 1 is banned → skip",
          body:
            "The turn moves to index 1, but that senator is banned: `continue` jumps to the next index without banning anyone.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "senate",
              chars: true,
              values: ["R", "D", "D"],
              states: { 1: "out" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "vars", items: [{ name: "action", value: "skip", state: "muted" }] },
          ],
        },
        {
          title: "i = 2 (D) scans for an opponent",
          body:
            "Index 2 is Dire. Scanning from `j = 0`: not banned, and `senate[0] = R` is the other party - a valid target.\n\nAgain the check comes first.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "senate",
              chars: true,
              values: ["R", "D", "D"],
              states: { 0: "compare", 1: "out", 2: "active" },
              pointers: [
                { name: "i", index: 2 },
                { name: "j", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "senate[i]", value: "D" },
                { name: "senate[j]", value: "R" },
                { name: "banned[j]?", value: "no" },
                { name: "same party?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "Ban the R at index 0",
          body:
            "Senator 2 bans senator 0. Now both `0` and `1` are out, and only the D at index 2 can still act.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "senate",
              chars: true,
              values: ["R", "D", "D"],
              states: { 0: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "vars", items: [{ name: "banned", value: "[0, 1]" }] },
          ],
        },
        {
          title: "Round 2: no opponent left",
          body:
            "The next pass starts at i = 0 (banned) and i = 1 (banned). At i = 2 the scan goes j = 0 (banned), j = 1 (banned), and wraps to j = 2 = i.\n\nNo live opponent exists, so the D announces victory.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "senate",
              chars: true,
              values: ["R", "D", "D"],
              states: { 0: "out", 1: "out", 2: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "j", value: "0 → 1 → 2" },
                { name: "live opponents", value: "0" },
              ],
            },
            { kind: "answer", label: "return", value: "Dire", sub: "senate[2] is D" },
          ],
        },
      ],
    },
    {
      id: "round-by-round",
      name: "Round-by-round bans",
      tagline: "One pass = one round. Keep ban counters so a ban from the end of a round carries into the next.",
      time: "O(n²) worst",
      space: "O(n)",
      pseudocode: [
        "bans = {R: 0, D: 0}",
        "while both parties remain in senate:",
        "    survivors = []",
        "    for s in senate:",
        "        if bans[s] > 0: bans[s] -= 1",
        "        else: bans[other] += 1; survivors.append(s)",
        "    senate = survivors",
        "return the party of the remaining senator",
      ],
      code: `def predict_party(senate):
    senate = list(senate)
    bans = {"R": 0, "D": 0}
    while "R" in senate and "D" in senate:
        survivors = []
        for s in senate:
            if bans[s] > 0:
                bans[s] -= 1
            else:
                bans["D" if s == "R" else "R"] += 1
                survivors.append(s)
        senate = survivors
    return "Radiant" if senate[0] == "R" else "Dire"`,
      steps: [
        {
          title: "Round 1 begins",
          body:
            "Instead of searching for the next opponent, count pending bans per party. When a senator acts it adds a ban for the other party; a senator with a pending ban against it is simply removed.\n\nCounters start at zero.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "senate",
              chars: true,
              values: ["R", "D", "D"],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "bans",
              entries: [
                { key: "R", value: "0" },
                { key: "D", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "round", value: "1" }] },
          ],
        },
        {
          title: "Senator 0 (R): bans[R] = 0",
          body:
            "First senator is R. Check the counter that would ban it: `bans[R] = 0`.\n\n0 is not greater than 0, so this senator is free to act.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "senate",
              chars: true,
              values: ["R", "D", "D"],
              states: { 0: "active" },
              pointers: [{ name: "s", index: 0 }],
            },
            {
              kind: "hash",
              label: "bans",
              entries: [
                { key: "R", value: "0", state: "active" },
                { key: "D", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "check", value: "0 > 0 → no" }] },
          ],
        },
        {
          title: "The R bans a D",
          body:
            "An acting R adds one pending ban against Dire: `bans[D] = 1`. The R itself survives into `survivors`.\n\nNothing is removed yet - the next D we meet will consume that ban.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "senate",
              chars: true,
              values: ["R", "D", "D"],
              states: { 0: "visited" },
              pointers: [{ name: "s", index: 0 }],
            },
            {
              kind: "hash",
              label: "bans",
              entries: [
                { key: "R", value: "0" },
                { key: "D", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "survivors", value: "[R]" }] },
          ],
        },
        {
          title: "Senator 1 (D): bans[D] = 1",
          body:
            "Next is D. Its ban counter is 1 - greater than 0 - so this senator is banned before it can act.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "senate",
              chars: true,
              values: ["R", "D", "D"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "s", index: 1 }],
            },
            {
              kind: "hash",
              label: "bans",
              entries: [
                { key: "R", value: "0" },
                { key: "D", value: "1", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "check", value: "1 > 0 → yes" }] },
          ],
        },
        {
          title: "The D is removed",
          body:
            "Consume the ban: `bans[D]` drops back to 0, and this D is not appended to `survivors`.\n\nIt has lost every future turn.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "senate",
              chars: true,
              values: ["R", "D", "D"],
              states: { 1: "out" },
              pointers: [{ name: "s", index: 1 }],
            },
            {
              kind: "hash",
              label: "bans",
              entries: [
                { key: "R", value: "0" },
                { key: "D", value: "0", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "survivors", value: "[R]" }] },
          ],
        },
        {
          title: "Senator 2 (D): bans[D] = 0",
          body:
            "The last senator of the round is D and its counter is now 0, so it is free to act.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "senate",
              chars: true,
              values: ["R", "D", "D"],
              states: { 1: "out", 2: "active" },
              pointers: [{ name: "s", index: 2 }],
            },
            {
              kind: "hash",
              label: "bans",
              entries: [
                { key: "R", value: "0" },
                { key: "D", value: "0", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "check", value: "0 > 0 → no" }] },
          ],
        },
        {
          title: "The D bans an R",
          body:
            "It adds a ban against Radiant: `bans[R] = 1`, and it survives. Round 1 ends with `senate = [R, D]`.\n\nThe pending R ban carries over - that is why the counters live outside the round loop.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "senate",
              chars: true,
              values: ["R", "D", "D"],
              states: { 2: "visited" },
              pointers: [{ name: "s", index: 2 }],
            },
            {
              kind: "hash",
              label: "bans",
              entries: [
                { key: "R", value: "1", state: "new" },
                { key: "D", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "survivors", value: "[R, D]" }] },
          ],
        },
        {
          title: "Round 2: the R is banned",
          body:
            "The surviving senate is `[R, D]`. Process R first: `bans[R] = 1 > 0`, so it is banned.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "senate (round 2)",
              chars: true,
              values: ["R", "D"],
              states: { 0: "active" },
              pointers: [{ name: "s", index: 0 }],
            },
            {
              kind: "hash",
              label: "bans",
              entries: [
                { key: "R", value: "1", state: "found" },
                { key: "D", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "check", value: "1 > 0 → yes" }] },
          ],
        },
        {
          title: "Remove the R",
          body:
            "`bans[R]` is consumed back to 0 and the R is dropped. Only D remains in `survivors`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "senate (round 2)",
              chars: true,
              values: ["R", "D"],
              states: { 0: "out" },
              pointers: [{ name: "s", index: 0 }],
            },
            {
              kind: "hash",
              label: "bans",
              entries: [
                { key: "R", value: "0", state: "muted" },
                { key: "D", value: "0" },
              ],
            },
            { kind: "vars", items: [{ name: "survivors", value: "[D]" }] },
          ],
        },
        {
          title: "Only Dire remains",
          body:
            "The while condition `\"R\" in senate and \"D\" in senate` is now false - every survivor is D.\n\nReturn the party of the last senator.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "senate",
              chars: true,
              values: ["D"],
              states: { 0: "found" },
            },
            { kind: "answer", label: "return", value: "Dire", sub: "no Radiant senators left" },
          ],
        },
      ],
    },
    {
      id: "two-queues",
      name: "Two queues",
      tagline: "Queue each party's indexes. Compare the two fronts: the smaller index acts first and re-enters one round later.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "radiant, dire = indexes of R, indexes of D",
        "while both queues are non-empty:",
        "    r = front of radiant; d = front of dire",
        "    if r < d: radiant.append(r + n)      # R acts first",
        "    else: dire.append(d + n)             # D acts first",
        "return the party with a non-empty queue",
      ],
      code: `from collections import deque
def predict_party(senate):
    n = len(senate)
    radiant, dire = deque(), deque()
    for i, s in enumerate(senate):
        if s == "R":
            radiant.append(i)
        else:
            dire.append(i)
    while radiant and dire:
        r = radiant.popleft()
        d = dire.popleft()
        if r < d:
            radiant.append(r + n)
        else:
            dire.append(d + n)
    return "Radiant" if radiant else "Dire"`,
      steps: [
        {
          title: "Fill the two queues",
          body:
            "Put every senator's index into the queue of its party, in order. The front of each queue is that party's next senator to act.\n\nFor `RDD`: radiant = [0], dire = [1, 2].",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "senate",
              chars: true,
              values: ["R", "D", "D"],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "queues (front → back)",
              entries: [
                { key: "radiant", value: "[0]" },
                { key: "dire", value: "[1, 2]" },
              ],
            },
            { kind: "vars", items: [{ name: "n", value: "3" }] },
          ],
        },
        {
          title: "Pop the fronts: r = 0, d = 1",
          body:
            "Take the senator at the front of each queue. These two are the next to act - one of them will ban the other.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "senate",
              chars: true,
              values: ["R", "D", "D"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "r", index: 0 },
                { name: "d", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "hash",
              label: "queues",
              entries: [
                { key: "radiant", value: "front = 0", state: "active" },
                { key: "dire", value: "front = 1", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "0" },
                { name: "d", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Compare 0 < 1 → True",
          body:
            "Smaller index means that senator acts first in this round. `0 < 1`, so the R from index 0 acts - the D at 1 is banned.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "calc",
              left: "0",
              op: "<",
              right: "1",
              result: "True",
              verdict: "match",
              verdictText: "R acts first",
            },
            {
              kind: "array",
              label: "senate",
              chars: true,
              values: ["R", "D", "D"],
              states: { 0: "active", 1: "compare" },
            },
          ],
        },
        {
          title: "R survives into next round: 0 + 3 = 3",
          body:
            "The winning R stays in the game, but it has used its turn: re-enter it at the back with index `r + n = 0 + 3 = 3`. The D at 1 is simply gone.\n\nUsing `r + n` keeps the queue sorted by turn order forever.",
          pseudoLine: 4,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "senate",
              chars: true,
              values: ["R", "D", "D"],
              states: { 0: "visited", 1: "out" },
            },
            {
              kind: "hash",
              label: "queues (front → back)",
              entries: [
                { key: "radiant", value: "[3]", state: "new" },
                { key: "dire", value: "[2]" },
              ],
            },
            { kind: "vars", items: [{ name: "r + n", value: "0 + 3 = 3" }] },
          ],
        },
        {
          title: "Next fronts: r = 3, d = 2",
          body:
            "Round 2: the R's index is now 3 (it acts after everyone in round 1), the D's is 2.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "senate",
              chars: true,
              values: ["R", "D", "D"],
              states: { 2: "compare" },
              pointers: [{ name: "d", index: 2, tone: "mint" }],
            },
            {
              kind: "hash",
              label: "queues",
              entries: [
                { key: "radiant", value: "[3]", state: "active" },
                { key: "dire", value: "[2]", state: "active" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "r", value: "3" },
                { name: "d", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Compare 3 < 2 → False",
          body:
            "This time the D has the smaller index. `3 < 2` is false, so the D at index 2 acts and the R is banned.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "3", op: "<", right: "2", result: "False" },
            {
              kind: "hash",
              label: "queues",
              entries: [
                { key: "radiant", value: "[3]", state: "active" },
                { key: "dire", value: "[2]", state: "active" },
              ],
            },
          ],
        },
        {
          title: "D survives: 2 + 3 = 5",
          body:
            "The D re-enters at `d + n = 2 + 3 = 5`, and the R at 3 is removed. The radiant queue is now empty.",
          pseudoLine: 5,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "senate",
              chars: true,
              values: ["R", "D", "D"],
              states: { 2: "visited" },
            },
            {
              kind: "hash",
              label: "queues (front → back)",
              entries: [
                { key: "radiant", value: "[]", state: "muted" },
                { key: "dire", value: "[5]", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "d + n", value: "2 + 3 = 5" }] },
          ],
        },
        {
          title: "radiant empty → Dire",
          body:
            "The while loop stops when one queue is empty - that party has no senators left. Radiant is empty, so Dire wins.\n\nEach index enters and leaves a queue once, so this runs in O(n).",
          pseudoLine: 6,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "queues (final)",
              entries: [
                { key: "radiant", value: "[]", state: "muted" },
                { key: "dire", value: "[5]", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "Dire", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
