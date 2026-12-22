import type { Lesson } from "../../lib/types";

export const smallestSufficientTeam: Lesson = {
  question: 1125,
  statement:
    "In a project there are `n` people and a list of required skills `req_skills`. `people[i]` is the list of skills the i-th person has. Return a smallest list of people indexes such that every required skill is covered by at least one chosen person. Any smallest team is accepted.",
  example: {
    input:
      "req_skills = [\"algorithms\",\"math\",\"java\",\"reactjs\",\"c\",\"sharp\"], people = [[\"algorithms\",\"math\",\"java\"],[\"algorithms\",\"math\",\"reactjs\"],[\"java\",\"c\",\"sharp\"],[\"algorithms\",\"math\",\"c\"],[\"math\",\"c\"],[\"java\",\"reactjs\",\"c\"],[\"algorithms\",\"math\",\"java\",\"c\",\"sharp\"]]",
    output: "[1, 2]",
    explanation:
      "Person 1 covers algorithms, math, reactjs and person 2 covers java, c, sharp - together all 6 skills. No single person covers all 6, so 2 is minimal. ([0, 1, 2] also covers everything, but with 3 people it is not smallest.)",
  },
  tags: ["Array", "Dynamic Programming", "Bitmask", "Bit Manipulation"],
  approaches: [
    {
      id: "every-team-size",
      name: "Try every team size",
      tagline: "Enumerate teams of size 1, then 2, then 3... and return the first one that covers all skills.",
      time: "O(2^m · n)",
      space: "O(m)",
      pseudocode: [
        "masks[i] = person i's skills as bits",
        "full = (1 << n) - 1",
        "for k from 1 to m:",
        "    for team in combinations(range(m), k):",
        "        covered = OR of masks[i] in team",
        "        if covered == full:",
        "            return list(team)",
        "return []",
      ],
      code: `from itertools import combinations
def smallest_team(req_skills, people):
    idx = {s: i for i, s in enumerate(req_skills)}
    masks = []
    for skills in people:
        m = 0
        for s in skills:
            m |= 1 << idx[s]
        masks.append(m)
    full = (1 << len(req_skills)) - 1
    for k in range(1, len(people) + 1):
        for team in combinations(range(len(people)), k):
            covered = 0
            for i in team:
                covered |= masks[i]
            if covered == full:
                return list(team)
    return []`,
      steps: [
        {
          title: "Skills become bit positions",
          body:
            "Give every required skill a bit: `algorithms` = bit 0 (value 1), `math` = bit 1 (2), `java` = bit 2 (4), `reactjs` = bit 3 (8), `c` = bit 4 (16), `sharp` = bit 5 (32).\n\nA set of skills is now just a 6-bit number, and combining two sets is a bitwise OR. The goal is all six bits: `full = 2^6 − 1 = 63 = 111111`.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "bit i → skill",
              values: ["algorithms", "math", "java", "reactjs", "c", "sharp"],
              caption: "cell index = bit number",
            },
            { kind: "vars", items: [{ name: "full", value: "63 = 111111" }] },
          ],
        },
        {
          title: "Mask every person",
          body:
            "OR together the bits of each person's skills. Person 1 knows `algorithms`, `math`, `reactjs` → bits 0, 1, 3 → `1 | 2 | 8 = 11` (`001011`).\n\nThe full list is below - person 6 is closest to everything, with 5 of the 6 skills.",
          pseudoLine: 1,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "person 1", left: "1 | 2", op: "|", right: "8", result: "11" },
            {
              kind: "array",
              label: "person masks",
              values: [7, 11, 52, 19, 18, 28, 55],
              caption: "index = person · value = skill bits",
            },
          ],
        },
        {
          title: "k = 1: can one person do it?",
          body:
            "Smallest teams first. The largest single mask is person 6: `55 = 110111`. Compare with the goal: `55 ≠ 63` - bit 3 (`reactjs`) is missing.\n\nNo size-1 team works, so `k` moves on to 2.",
          pseudoLine: 3,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "person masks",
              values: [7, 11, 52, 19, 18, 28, 55],
              states: { 6: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "covered", value: "55 = 110111" },
                { name: "missing", value: "63 & ~55 = 8 → reactjs" },
                { name: "size 1?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "k = 2: try pair (0, 1)",
          body:
            "Now teams of two, in lexicographic order - `(0, 1)` first. OR the two masks: `7 = 000111` and `11 = 001011`.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "person masks",
              values: [7, 11, 52, 19, 18, 28, 55],
              states: { 0: "active", 1: "compare" },
            },
            {
              kind: "calc",
              left: "7",
              op: "|",
              right: "11",
              result: "15",
              verdict: "too-small",
              verdictText: "15 ≠ 63 → keep looking",
            },
          ],
        },
        {
          title: "Pair (0, 2): 7 | 52 = 55",
          body:
            "Next `(0, 2)`: `7 = 000111` and `52 = 110100` → `000111 | 110100 = 110111 = 55`. Still missing `reactjs`, so still not 63.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "person masks",
              values: [7, 11, 52, 19, 18, 28, 55],
              states: { 0: "active", 2: "compare" },
            },
            {
              kind: "calc",
              left: "7",
              op: "|",
              right: "52",
              result: "55",
              verdict: "too-small",
              verdictText: "55 ≠ 63 → missing reactjs",
            },
          ],
        },
        {
          title: "Pair (1, 2): 11 | 52 = 63",
          body:
            "The scan continues: `(0,3) = 23`, `(0,4) = 23`, `(0,5) = 31`, `(0,6) = 55` - all short of 63. Then `(1, 2)`: `11 = 001011` and `52 = 110100` → `001011 | 110100 = 111111 = 63`.\n\nEvery required skill is covered.",
          pseudoLine: 5,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "person masks",
              values: [7, 11, 52, 19, 18, 28, 55],
              states: { 1: "active", 2: "compare" },
            },
            {
              kind: "calc",
              left: "11",
              op: "|",
              right: "52",
              result: "63",
              verdict: "match",
              verdictText: "63 = 111111 → all skills covered",
            },
          ],
        },
        {
          title: "Return the first sufficient team",
          body:
            "Because `k` grew from 1 upward, the first success has minimum size. Return `[1, 2]`.\n\n`[1, 6]` or `[2, 6]` would also be size 2 and equally accepted - the problem allows any smallest team.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "person masks",
              values: [7, 11, 52, 19, 18, 28, 55],
              states: { 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: "[1, 2]", sub: "2 people cover all 6 skills" },
          ],
        },
      ],
    },
    {
      id: "dp-over-people",
      name: "DP over people",
      tagline: "Map every reachable skill mask to the smallest team that built it, adding one person at a time.",
      time: "O(m · 2^n)",
      space: "O(2^n)",
      pseudocode: [
        "dp = {0: []}                    # mask -> smallest team",
        "for i, pm in enumerate(masks):",
        "    for mask, team in list(dp.items()):",
        "        nxt = mask | pm",
        "        if nxt == mask: continue",
        "        if nxt not in dp or len(dp[nxt]) > len(team) + 1:",
        "            dp[nxt] = team + [i]",
        "return dp[full]",
      ],
      code: `def smallest_team(req_skills, people):
    idx = {s: i for i, s in enumerate(req_skills)}
    masks = []
    for skills in people:
        m = 0
        for s in skills:
            m |= 1 << idx[s]
        masks.append(m)
    full = (1 << len(req_skills)) - 1
    dp = {0: []}
    for i, pm in enumerate(masks):
        for mask, team in list(dp.items()):
            nxt = mask | pm
            if nxt == mask:
                continue
            if nxt not in dp or len(dp[nxt]) > len(team) + 1:
                dp[nxt] = team + [i]
    return dp[full]`,
      steps: [
        {
          title: "Start with the empty team",
          body:
            "`dp` maps a covered-skill mask to the smallest team that reaches it. Begin with nothing covered: `dp = {0: []}`.\n\nThe target mask is `full = 63`.",
          pseudoLine: 1,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "dp", entries: [{ key: "0 (000000)", value: "[] · size 0" }] },
            { kind: "vars", items: [{ name: "full", value: "63 = 111111" }] },
          ],
        },
        {
          title: "Person 0: compute 0 | 7",
          body:
            "Take people one at a time. Person 0 has mask 7, and for every mask already in `dp` the new mask is `mask | 7`.\n\nOnly `mask = 0` exists so far, so compute `0 | 7 = 7`.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "person masks",
              values: [7, 11, 52, 19, 18, 28, 55],
              states: { 0: "active" },
            },
            { kind: "calc", left: "0", op: "|", right: "7", result: "7" },
            { kind: "hash", label: "dp", entries: [{ key: "0 (000000)", value: "[]" }] },
          ],
        },
        {
          title: "7 is new → dp[7] = [0]",
          body:
            "Mask 7 is not in `dp` yet, so store the team that reached it: `dp[7] = [] + [0] = [0]`.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "0 (000000)", value: "[]" },
                { key: "7 (000111)", value: "[0]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Person 1: compute 0 | 11 and 7 | 11",
          body:
            "Person 1 has mask 11. `dp` now holds two masks, so compute both extensions:\n\n`0 | 11 = 11` and `7 | 11 = 15`.",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "person masks",
              values: [7, 11, 52, 19, 18, 28, 55],
              states: { 1: "active" },
            },
            { kind: "calc", left: "0", op: "|", right: "11", result: "11" },
            { kind: "calc", left: "7", op: "|", right: "11", result: "15" },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "0 (000000)", value: "[]" },
                { key: "7 (000111)", value: "[0]" },
              ],
            },
          ],
        },
        {
          title: "Both are new → store them",
          body:
            "`dp[11] = [1]` and `dp[15] = [0, 1]`. Each team is exactly the old team plus the new person.",
          pseudoLine: 7,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "0 (000000)", value: "[]" },
                { key: "7 (000111)", value: "[0]" },
                { key: "11 (001011)", value: "[1]", state: "new" },
                { key: "15 (001111)", value: "[0, 1]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Person 2: compute mask | 52",
          body:
            "Person 2 has mask 52. Compute `mask | 52` for all four masks currently in `dp`:",
          pseudoLine: 4,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "person masks",
              values: [7, 11, 52, 19, 18, 28, 55],
              states: { 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "0 | 52", value: "52" },
                { name: "7 | 52", value: "55" },
                { name: "11 | 52", value: "63" },
                { name: "15 | 52", value: "63" },
              ],
            },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "0 (000000)", value: "[]" },
                { key: "7 (000111)", value: "[0]" },
                { key: "11 (001011)", value: "[1]" },
                { key: "15 (001111)", value: "[0, 1]" },
              ],
            },
          ],
        },
        {
          title: "52 and 55 are new, 63 keeps the shortest team",
          body:
            "`dp[52] = [2]` and `dp[55] = [0, 2]`. Mask 63 is reached twice: `[1, 2]` from mask 11 and `[0, 1, 2]` from mask 15.\n\nThe guard `len(dp[63]) > len(team) + 1` becomes `2 > 3` - false, so the 2-person team is kept.",
          pseudoLine: 6,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "0 (000000)", value: "[]" },
                { key: "7 (000111)", value: "[0]" },
                { key: "11 (001011)", value: "[1]" },
                { key: "15 (001111)", value: "[0, 1]" },
                { key: "52 (110100)", value: "[2]", state: "new" },
                { key: "55 (110111)", value: "[0, 2]", state: "new" },
                { key: "63 (111111)", value: "[1, 2]", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "63 via mask 11", value: "[1, 2] → kept" },
                { name: "63 via mask 15", value: "[0, 1, 2] → 2 > 3? no → rejected" },
              ],
            },
          ],
        },
        {
          title: "Return dp[63] = [1, 2]",
          body:
            "People 3-6 do shorten a few other masks (31 becomes `[0, 5]`, 55 becomes `[6]`), but no route to 63 needs fewer than 2 people, and 2 is already stored. Return `[1, 2]`.",
          pseudoLine: 8,
          codeLine: 18,
          visual: [
            { kind: "hash", label: "dp[63]", entries: [{ key: "63 (111111)", value: "[1, 2]", state: "found" }] },
            { kind: "answer", label: "return", value: "[1, 2]", sub: "O(m · 2^n) time · O(2^n) space" },
          ],
        },
      ],
    },
    {
      id: "bitmask-dp-lowest-missing",
      name: "Bitmask DP (lowest missing skill)",
      tagline: "Fill dp in mask order and only branch on people covering the lowest missing skill - most transitions disappear.",
      time: "O(2^n · m) worst case",
      space: "O(2^n)",
      pseudocode: [
        "idx = bit position of each skill",
        "masks[i] = person i's skills as bits",
        "full = (1 << n) - 1",
        "dp = {0: []}",
        "for mask in 0..full:",
        "    if mask not in dp or mask == full: continue",
        "    miss = full & ~mask",
        "    bit = miss & -miss",
        "    for i, pm in enumerate(masks):",
        "        if pm & bit:",
        "            nxt = mask | pm",
        "            if nxt not in dp or len(dp[mask]) + 1 < len(dp[nxt]):",
        "                dp[nxt] = dp[mask] + [i]",
        "return dp[full]",
      ],
      code: `def smallest_team(req_skills, people):
    idx = {s: i for i, s in enumerate(req_skills)}
    masks = [0] * len(people)
    for i, skills in enumerate(people):
        for s in skills:
            masks[i] |= 1 << idx[s]
    full = (1 << len(req_skills)) - 1
    dp = {0: []}
    for mask in range(full + 1):
        if mask not in dp or mask == full:
            continue
        miss = full & ~mask
        bit = miss & -miss
        for i, pm in enumerate(masks):
            if pm & bit:
                nxt = mask | pm
                if nxt not in dp or len(dp[mask]) + 1 < len(dp[nxt]):
                    dp[nxt] = dp[mask] + [i]
    return dp[full]`,
      steps: [
        {
          title: "Same masks, scan in mask order",
          body:
            "Same encoding as before: `masks = [7, 11, 52, 19, 18, 28, 55]` and `full = 63`. But now `dp` is filled by iterating masks in increasing order.\n\nFor each reachable mask, `miss = full & ~mask` is what is still missing and `bit = miss & -miss` isolates the lowest missing skill - the cheapest thing to demand from the next person.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "person masks",
              values: [7, 11, 52, 19, 18, 28, 55],
              caption: "index = person · value = skill bits",
            },
            { kind: "hash", label: "dp", entries: [{ key: "0 (000000)", value: "[]" }] },
            { kind: "vars", items: [{ name: "full", value: "63 = 111111" }] },
          ],
        },
        {
          title: "mask 0: miss = 63, bit = 1",
          body:
            "`mask = 0` is reachable. `miss = 63 & ~0 = 63 = 111111`, and the lowest missing bit is `bit = 63 & -63 = 1` - `algorithms`.\n\nOnly people whose mask contains bit 1 are worth trying: persons 0, 1, 3 and 6.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "mask", value: "0 (000000)" },
                { name: "miss", value: "63 (111111)" },
                { name: "bit", value: "1 → algorithms", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "person masks",
              values: [7, 11, 52, 19, 18, 28, 55],
              states: { 0: "compare", 1: "compare", 3: "compare", 6: "compare" },
            },
          ],
        },
        {
          title: "Branch on bit 1 → four new masks",
          body:
            "For those four people compute `nxt = mask | pm`: `0 | 7 = 7`, `0 | 11 = 11`, `0 | 19 = 19`, `0 | 55 = 55`. All four masks are new, so each gets a one-person team.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "0 | 7", value: "7 → dp[7] = [0]" },
                { name: "0 | 11", value: "11 → dp[11] = [1]" },
                { name: "0 | 19", value: "19 → dp[19] = [3]" },
                { name: "0 | 55", value: "55 → dp[55] = [6]" },
              ],
            },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "0 (000000)", value: "[]" },
                { key: "7 (000111)", value: "[0]", state: "new" },
                { key: "11 (001011)", value: "[1]", state: "new" },
                { key: "19 (010011)", value: "[3]", state: "new" },
                { key: "55 (110111)", value: "[6]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "mask 7: miss = 56, bit = 8",
          body:
            "The next reachable mask in order is 7 (`000111`). `miss = 63 & ~7 = 56 = 111000`, so `bit = 8` - `reactjs`.\n\nOnly persons 1 (`11`) and 5 (`28`) contain that bit.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "mask", value: "7 (000111)" },
                { name: "miss", value: "56 (111000)" },
                { name: "bit", value: "8 → reactjs", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "person masks",
              values: [7, 11, 52, 19, 18, 28, 55],
              states: { 1: "compare", 5: "compare" },
            },
          ],
        },
        {
          title: "7 | 11 = 15 and 7 | 28 = 31",
          body:
            "Both targets are new, so store the teams: `dp[15] = [0, 1]` and `dp[31] = [0, 5]`.",
          pseudoLine: 13,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "7", op: "|", right: "11", result: "15" },
            { kind: "calc", left: "7", op: "|", right: "28", result: "31" },
            {
              kind: "hash",
              label: "dp",
              entries: [
                { key: "7 (000111)", value: "[0]" },
                { key: "11 (001011)", value: "[1]" },
                { key: "15 (001111)", value: "[0, 1]", state: "new" },
                { key: "19 (010011)", value: "[3]" },
                { key: "31 (011111)", value: "[0, 5]", state: "new" },
                { key: "55 (110111)", value: "[6]" },
              ],
            },
          ],
        },
        {
          title: "mask 11: miss = 52, bit = 4",
          body:
            "Next is mask 11 (`001011`). `miss = 63 & ~11 = 52 = 110100`, so `bit = 4` - `java`. Persons 0, 2, 5 and 6 have it.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "mask", value: "11 (001011)" },
                { name: "miss", value: "52 (110100)" },
                { name: "bit", value: "4 → java", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "person masks",
              values: [7, 11, 52, 19, 18, 28, 55],
              states: { 0: "compare", 2: "compare", 5: "compare", 6: "compare" },
            },
          ],
        },
        {
          title: "11 | 52 = 63 → first team for the goal",
          body:
            "Compute `11 | pm` for each candidate. `11 | 52 = 63` covers everything and 63 is new, so `dp[63] = [1, 2]`.\n\n`11 | 19 = 27` is new too → `dp[27] = [1, 3]`. The rest (`11 | 18 = 27`, `11 | 28 = 31`, `11 | 55 = 63`) are not shorter than what already exists (`2 < 2` is false).",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "calc",
              left: "11",
              op: "|",
              right: "52",
              result: "63",
              verdict: "match",
              verdictText: "all skills → dp[63] = [1, 2]",
            },
            {
              kind: "vars",
              items: [
                { name: "11 | 19", value: "27 → new, dp[27] = [1, 3]" },
                { name: "11 | 18", value: "27 → size 2, not < 2" },
                { name: "11 | 28", value: "31 → size 2, not < 2" },
                { name: "11 | 55", value: "63 → size 2, not < 2" },
              ],
            },
          ],
        },
        {
          title: "mask 15: miss = 48, bit = 16",
          body:
            "Mask 15 (`[0, 1]`, `001111`). `miss = 63 & ~15 = 48 = 110000`, so `bit = 16` - `c`. Five people have it: 2, 3, 4, 5 and 6.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "mask", value: "15 (001111)" },
                { name: "miss", value: "48 (110000)" },
                { name: "bit", value: "16 → c", state: "active" },
              ],
            },
            {
              kind: "array",
              label: "person masks",
              values: [7, 11, 52, 19, 18, 28, 55],
              states: { 2: "compare", 3: "compare", 4: "compare", 5: "compare", 6: "compare" },
            },
          ],
        },
        {
          title: "mask 15: five candidates, zero updates",
          body:
            "`15 | 52 = 63`, `15 | 19 = 31`, `15 | 18 = 31`, `15 | 28 = 31`, `15 | 55 = 63`. Every target already has a team of size ≤ 2, and this route needs `len(dp[15]) + 1 = 3` people.\n\n`3 < 2` is false for all five - the pruning just saved five pointless stores.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "15 | 52", value: "63 · 3 < 2? no" },
                { name: "15 | 19", value: "31 · 3 < 2? no" },
                { name: "15 | 18", value: "31 · 3 < 2? no" },
                { name: "15 | 28", value: "31 · 3 < 2? no" },
                { name: "15 | 55", value: "63 · 3 < 2? no" },
              ],
            },
            { kind: "hash", label: "dp[63] unchanged", entries: [{ key: "63 (111111)", value: "[1, 2]", state: "muted" }] },
          ],
        },
        {
          title: "Return dp[63] = [1, 2]",
          body:
            "The remaining masks (19, 27, 31, 52, 55...) cannot beat size 2 either, and mask 63 itself is skipped because it is `full`. Return `[1, 2]`.",
          pseudoLine: 14,
          codeLine: 19,
          visual: [
            { kind: "hash", label: "dp[63]", entries: [{ key: "63 (111111)", value: "[1, 2]", state: "found" }] },
            { kind: "answer", label: "return", value: "[1, 2]", sub: "O(2^n · m) worst case · O(2^n) space" },
          ],
        },
      ],
    },
  ],
};
