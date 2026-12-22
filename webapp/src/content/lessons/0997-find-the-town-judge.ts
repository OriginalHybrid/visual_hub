import type { Lesson } from "../../lib/types";

export const findTheTownJudge: Lesson = {
  question: 997,
  statement:
    "In a town of `n` people labeled 1 to n, the judge trusts nobody, and every other person trusts the judge. Given `trust`, where `trust[i] = [a, b]` means person a trusts person b, return the label of the judge - or `-1` if no judge can be identified.",
  example: {
    input: "n = 2, trust = [[1, 2]]",
    output: "2",
    explanation: "Person 2 trusts nobody and is trusted by person 1, the only other person.",
  },
  tags: ["Array", "Hash Table", "Graph"],
  approaches: [
    {
      id: "check-every-candidate",
      name: "Check every candidate",
      tagline: "For each person, count who they trust and who trusts them, then test both judge rules.",
      time: "O(n · t)",
      space: "O(1)",
      pseudocode: [
        "for cand in 1..n:",
        "    trusts_someone = any(a == cand for a, b in trust)",
        "    trusted_by = sum(1 for a, b in trust if b == cand)",
        "    if not trusts_someone and trusted_by == n - 1:",
        "        return cand",
        "return -1",
      ],
      code: `def find_judge(n, trust):
    for cand in range(1, n + 1):
        trusts_someone = any(a == cand for a, b in trust)
        trusted_by = sum(1 for a, b in trust if b == cand)
        if not trusts_someone and trusted_by == n - 1:
            return cand
    return -1`,
      steps: [
        {
          title: "Candidate 1: gather two facts",
          body:
            "A judge must pass **both** tests: trust nobody, and be trusted by all `n - 1` other people. For each candidate we first gather the two facts, then decide.\n\nStart with `cand = 1` in a town of `n = 2`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "people",
              values: [1, 2],
              states: { 0: "active" },
              pointers: [{ name: "cand", index: 0 }],
            },
            { kind: "matrix", label: "trust pairs (a → b)", rows: [[1, 2]], caption: "each row is one pair: a trusts b" },
          ],
        },
        {
          title: "Does 1 trust anyone?",
          body:
            "Scan the first column - the `a` of every pair: is any `a` equal to 1? The pair `[1, 2]` starts with 1, so yes.\n\nThat gives `trusts_someone = True`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "trust pairs (a → b)", rows: [[1, 2]], states: { "0,0": "compare" } },
            {
              kind: "vars",
              items: [
                { name: "cand", value: "1" },
                { name: "trusts_someone", value: "True", state: "active" },
              ],
            },
          ],
        },
        {
          title: "How many trust 1?",
          body:
            "Now the second column - the `b` of every pair: count pairs with `b == 1`. The only pair ends in 2, so `trusted_by = 0`.\n\nA judge would need `n - 1 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "matrix", label: "trust pairs (a → b)", rows: [[1, 2]], states: { "0,1": "out" } },
            {
              kind: "vars",
              items: [
                { name: "trusted_by", value: "0" },
                { name: "needed = n - 1", value: "1" },
              ],
            },
          ],
        },
        {
          title: "1 fails both checks",
          body:
            "Compare the facts with the rules: `trusts_someone` is True, but a judge must trust **nobody**; and `trusted_by = 0` is not `1`.\n\nBoth conditions are False, so candidate 1 is rejected and the loop moves on.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "people",
              values: [1, 2],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "cand", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "not trusts_someone", value: "False", state: "muted" },
                { name: "trusted_by == 1", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Candidate 2: does 2 trust anyone?",
          body:
            "`cand = 2`: scan the `a` column again. No pair starts with 2, so `trusts_someone = False` - exactly what a judge needs.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "matrix", label: "trust pairs (a → b)", rows: [[1, 2]], states: { "0,0": "out" } },
            {
              kind: "vars",
              items: [
                { name: "cand", value: "2" },
                { name: "trusts_someone", value: "False", state: "found" },
              ],
            },
          ],
        },
        {
          title: "How many trust 2?",
          body:
            "The `b` column: the pair `[1, 2]` ends in 2, so `trusted_by = 1` - exactly `n - 1 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "matrix", label: "trust pairs (a → b)", rows: [[1, 2]], states: { "0,1": "found" } },
            {
              kind: "vars",
              items: [
                { name: "trusted_by", value: "1", state: "found" },
                { name: "needed = n - 1", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Both checks pass → return 2",
          body:
            "Person 2 trusts nobody **and** is trusted by everyone else, so `return cand` gives 2 - the judge.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "The cost",
            text: "This rescans all t trust pairs for each of the n candidates, so it is O(n · t) - slow when the town is big.",
          },
          visual: [
            { kind: "array", label: "people", values: [1, 2], states: { 0: "out", 1: "found" } },
            {
              kind: "answer",
              label: "return",
              value: "2",
              sub: "trusts nobody · trusted by n − 1 = 1 person",
            },
          ],
        },
      ],
    },
    {
      id: "two-maps-one-pass",
      name: "Two maps, one pass",
      tagline: "Record who trusts someone and how many votes each person gets, then test each person once.",
      time: "O(n + t)",
      space: "O(n)",
      pseudocode: [
        "trusts, trusted = set(), {}",
        "for a, b in trust:",
        "    trusts.add(a)",
        "    trusted[b] = trusted.get(b, 0) + 1",
        "for p in 1..n:",
        "    in_trusts = p in trusts",
        "    trusted_by = trusted.get(p, 0)",
        "    if not in_trusts and trusted_by == n - 1:",
        "        return p",
        "return -1",
      ],
      code: `def find_judge(n, trust):
    trusts, trusted = set(), {}
    for a, b in trust:
        trusts.add(a)
        trusted[b] = trusted.get(b, 0) + 1
    for p in range(1, n + 1):
        in_trusts = p in trusts
        trusted_by = trusted.get(p, 0)
        if not in_trusts and trusted_by == n - 1:
            return p
    return -1`,
      steps: [
        {
          title: "Two structures, one pass",
          body:
            "Instead of rescanning the pairs for every candidate, precompute them: `trusts` holds everyone who trusts somebody, and `trusted` counts votes per person.\n\nBoth start empty.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "hash", label: "trusts (set)", entries: [], emptyHint: "nobody yet" },
            { kind: "hash", label: "trusted", entries: [], emptyHint: "no votes yet" },
            { kind: "matrix", label: "trust pairs (a → b)", rows: [[1, 2]] },
          ],
        },
        {
          title: "Pair [1,2]: 1 trusts → add 1",
          body:
            "Take the first pair `[1, 2]`: `a = 1` trusts someone, so 1 goes into the `trusts` set.\n\nThis is the whole first rule, stored once.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "matrix", label: "trust pairs (a → b)", rows: [[1, 2]], states: { "0,0": "active" } },
            { kind: "hash", label: "trusts (set)", entries: [{ key: "1", value: "✓", state: "new" }] },
            { kind: "hash", label: "trusted", entries: [], emptyHint: "no votes yet" },
          ],
        },
        {
          title: "2 gains a vote: 0 + 1",
          body:
            "`b = 2` is trusted, so `trusted[2] = trusted.get(2, 0) + 1` - the key is new, so `get` returns the default 0: `0 + 1 = 1`.\n\nThe second rule is now a dictionary lookup.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "trusted[2] = get(2, 0) + 1", left: "0", op: "+", right: "1", result: "1" },
            { kind: "hash", label: "trusts (set)", entries: [{ key: "1", value: "✓" }] },
            { kind: "hash", label: "trusted", entries: [{ key: "2", value: "1", state: "new" }] },
          ],
        },
        {
          title: "p = 1: is 1 in trusts?",
          body:
            "Now the candidate loop. First lookup: `in_trusts = 1 in trusts`. The set contains 1, so `in_trusts = True`.\n\nCompute the fact first - the decision comes next.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "people", values: [1, 2], states: { 0: "active" }, pointers: [{ name: "p", index: 0 }] },
            { kind: "hash", label: "trusts (set)", entries: [{ key: "1", value: "✓", state: "found" }] },
            { kind: "vars", items: [{ name: "in_trusts", value: "True", state: "active" }] },
          ],
        },
        {
          title: "p = 1: how many votes?",
          body:
            "Second lookup: `trusted.get(1, 0)`. The key 1 never appears in `trusted`, so `get` returns the default: 0.\n\nA judge needs `n - 1 = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "trusted", entries: [{ key: "2", value: "1" }], emptyHint: "1 is not a key" },
            { kind: "vars", items: [{ name: "trusted_by", value: "0" }, { name: "needed = n - 1", value: "1" }] },
          ],
        },
        {
          title: "True or 0 = 1? → reject 1",
          body:
            "`not in_trusts` is False and `trusted_by == n - 1` is `0 == 1` → False. The `and` fails, so 1 is not returned.\n\nMove to the next person.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "array", label: "people", values: [1, 2], states: { 0: "out", 1: "active" }, pointers: [{ name: "p", index: 1 }] },
            {
              kind: "vars",
              items: [
                { name: "not in_trusts", value: "False", state: "muted" },
                { name: "trusted_by == 1", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "p = 2: is 2 in trusts?",
          body:
            "Look up 2 in the set: `trusts = {1}`, so `in_trusts = False` - good, a judge trusts nobody.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "array", label: "people", values: [1, 2], states: { 0: "out", 1: "active" }, pointers: [{ name: "p", index: 1 }] },
            { kind: "hash", label: "trusts (set)", entries: [{ key: "1", value: "✓" }], emptyHint: "2 is not a key" },
            { kind: "vars", items: [{ name: "in_trusts", value: "False", state: "found" }] },
          ],
        },
        {
          title: "p = 2: votes = 1",
          body:
            "`trusted.get(2, 0)` finds the key 2 stored earlier, returning 1. That equals `n - 1 = 1`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "trusted", entries: [{ key: "2", value: "1", state: "found" }] },
            { kind: "vars", items: [{ name: "trusted_by", value: "1", state: "found" }, { name: "needed = n - 1", value: "1" }] },
          ],
        },
        {
          title: "Both pass → return 2",
          body:
            "`not False` is True and `1 == 1` is True, so the condition holds and `return p` gives 2.\n\nEach trust pair was processed once and each person is checked once - linear, not quadratic.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "array", label: "people", values: [1, 2], states: { 0: "out", 1: "found" } },
            { kind: "answer", label: "return", value: "2", sub: "O(n + t) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "in-out-degree",
      name: "In/out degree array",
      tagline: "One counter per person: −1 for trusting, +1 for being trusted. The judge ends at n − 1.",
      time: "O(n + t)",
      space: "O(n)",
      pseudocode: [
        "degree = [0] * (n + 1)",
        "for a, b in trust:",
        "    degree[a] -= 1       # a trusts someone",
        "    degree[b] += 1       # b is trusted",
        "for p in 1..n:",
        "    if degree[p] == n - 1:",
        "        return p",
        "return -1",
      ],
      code: `def find_judge(n, trust):
    degree = [0] * (n + 1)
    for a, b in trust:
        degree[a] -= 1
        degree[b] += 1
    for p in range(1, n + 1):
        if degree[p] == n - 1:
            return p
    return -1`,
      steps: [
        {
          title: "One counter per person",
          body:
            "A trust pair moves exactly one “vote” from a to b. Track each person's net score in `degree`: `-1` when they trust someone, `+1` when they are trusted.\n\nSlot 0 is padding so that person `p` lives at index `p`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "degree",
              values: [0, 0, 0],
              indexLabels: ["pad", "1", "2"],
              caption: "index = person label; index 0 is unused",
            },
            { kind: "vars", items: [{ name: "n", value: "2" }] },
          ],
        },
        {
          title: "1 trusts → 0 − 1",
          body:
            "Process `[a, b] = [1, 2]`. Person 1 trusts someone, so they lose a point: `degree[1] = 0 - 1 = -1`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            { kind: "calc", label: "degree[1] -= 1", left: "0", op: "−", right: "1", result: "−1" },
            {
              kind: "array",
              label: "degree",
              values: [-1, 0, 0],
              indexLabels: ["pad", "1", "2"],
              states: { 1: "active" },
              pointers: [{ name: "a", index: 1 }],
            },
          ],
        },
        {
          title: "2 is trusted → 0 + 1",
          body:
            "Person 2 is on the receiving end, so they gain a point: `degree[2] = 0 + 1 = 1`.\n\nAfter one pair the counters are `[-1, 1]` for people `[1, 2]`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "degree[2] += 1", left: "0", op: "+", right: "1", result: "1" },
            {
              kind: "array",
              label: "degree",
              values: [-1, 1, 0],
              indexLabels: ["pad", "1", "2"],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "b", index: 2 }],
            },
          ],
        },
        {
          title: "Check p = 1: degree −1, target 1",
          body:
            "Now scan the people. For `p = 1`, read `degree[1] = -1`, and compute the target `n - 1 = 2 - 1 = 1`.\n\nJust read the numbers - no conclusion yet.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "target = n − 1", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "array",
              label: "degree",
              values: [-1, 1, 0],
              indexLabels: ["pad", "1", "2"],
              states: { 1: "active" },
              pointers: [{ name: "p", index: 1 }],
            },
            { kind: "vars", items: [{ name: "degree[1]", value: "−1" }] },
          ],
        },
        {
          title: "−1 ≠ 1 → skip person 1",
          body:
            "The comparison `degree[p] == n - 1` is `-1 == 1` → False, so nothing is returned and `p` moves to 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "degree",
              values: [-1, 1, 0],
              indexLabels: ["pad", "1", "2"],
              states: { 1: "out", 2: "active" },
              pointers: [{ name: "p", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "degree[1]", value: "−1" },
                { name: "target", value: "1" },
                { name: "equal?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Check p = 2: degree 1",
          body:
            "For `p = 2`, read `degree[2] = 1`. The target is still `n - 1 = 1`. Compute the comparison: `1 == 1` → True.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "degree",
              values: [-1, 1, 0],
              indexLabels: ["pad", "1", "2"],
              states: { 1: "visited", 2: "active" },
              pointers: [{ name: "p", index: 2 }],
            },
            { kind: "calc", label: "degree[2] vs target", left: "1", op: "=", right: "1", result: "True", verdict: "match" },
          ],
        },
        {
          title: "Equal → return 2",
          body:
            "`degree[2] == n - 1`, so the answer is 2.",
          pseudoLine: 7,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Why one check is enough",
            text: "degree = votes received − people trusted. To reach n − 1 (the maximum possible), a person must have received every vote AND trusted nobody. Both judge rules hide in one number.",
          },
          visual: [
            {
              kind: "array",
              label: "degree",
              values: [-1, 1, 0],
              indexLabels: ["pad", "1", "2"],
              states: { 1: "out", 2: "found" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(n + t) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
