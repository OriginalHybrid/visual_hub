import type { Lesson } from "../../lib/types";

export const onlineElection: Lesson = {
  question: 911,
  statement:
    "An election runs over time: on day `times[i]`, person `persons[i]` casts a vote (`times` is strictly increasing). Implement `TopVotedCandidate(persons, times)` with a method `q(t)` that returns the person leading at time `t`, counting only votes cast at times ≤ t. On a tie, the person whose latest vote came most recently wins.",
  example: {
    input:
      "persons = [0,1,1,0,0,1,0], times = [0,5,10,15,20,25,30] · q(3), q(12), q(25), q(15)",
    output: "0, 1, 1, 0",
    explanation:
      "At t = 3 only the vote at time 0 counts, so person 0 leads. At t = 12 person 1 is ahead 2–1. At t = 25 the count is tied 3–3 and person 1's newest vote wins. At t = 15 person 0 ties it 2–2 with the newest vote.",
  },
  tags: ["Array", "Hash Table", "Binary Search", "Design"],
  approaches: [
    {
      id: "replay-per-query",
      name: "Replay votes per query",
      tagline: "For every q(t), recount all votes up to t from scratch.",
      time: "O(n) per query",
      space: "O(n)",
      pseudocode: [
        "count = {}, lead = -1",
        "for time, p in zip(times, persons):",
        "    if time > t: break",
        "    count[p] += 1",
        "    if count[p] >= count[lead]: lead = p",
        "return lead",
      ],
      code: `def q(self, t):
    count = {}
    lead = -1
    for time, p in zip(self.times, self.persons):
        if time > t:
            break
        count[p] = count.get(p, 0) + 1
        if count[p] >= count.get(lead, 0):
            lead = p
    return lead`,
      steps: [
        {
          title: "q(12): replay from scratch",
          body:
            "A query can ignore every optimization and simply replay the votes from the beginning, keeping a `count` per person and the current `lead`.\n\n`lead = -1` is a sentinel with zero votes. Only votes at time ≤ 12 will be counted - the rest are greyed out.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "times",
              values: [0, 5, 10, 15, 20, 25, 30],
              states: { 3: "out", 4: "out", 5: "out", 6: "out" },
              pointers: [{ name: "next", index: 0 }],
            },
            { kind: "hash", label: "count", entries: [], emptyHint: "no votes counted yet" },
            {
              kind: "vars",
              items: [
                { name: "t", value: "12" },
                { name: "lead", value: "−1" },
              ],
            },
          ],
        },
        {
          title: "t = 0: person 0 leads 1–0",
          body:
            "First vote: `count[0] = 1`. Compare it with the leader's votes: `1 ≥ count[-1] = 0` is true, so person 0 becomes the leader.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "times",
              values: [0, 5, 10, 15, 20, 25, 30],
              states: { 0: "visited", 3: "out", 4: "out", 5: "out", 6: "out" },
              pointers: [{ name: "next", index: 0 }],
            },
            { kind: "hash", label: "count", entries: [{ key: "0", value: "1" }] },
            { kind: "calc", left: "1", op: "≥", right: "0", result: "True" },
            { kind: "vars", items: [{ name: "lead", value: "0", state: "active" }] },
          ],
        },
        {
          title: "t = 5: tie 1–1, newest wins",
          body:
            "Person 1 votes: `count[1] = 1`. The comparison `1 ≥ 1` is true - a tie - and the rule says the most recent vote wins it, so `lead = 1`.\n\nThat is exactly what `>=` encodes: on equal counts, the person who just voted takes over.",
          pseudoLine: 5,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "The tie-break rule",
            text: "Strictly greater (>) would keep the old leader on a tie. The problem wants the newest vote to win, so the code uses >=.",
          },
          visual: [
            {
              kind: "array",
              label: "times",
              values: [0, 5, 10, 15, 20, 25, 30],
              states: { 0: "visited", 1: "visited", 3: "out", 4: "out", 5: "out", 6: "out" },
              pointers: [{ name: "next", index: 1 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "1", state: "new" },
              ],
            },
            { kind: "calc", left: "1", op: "≥", right: "1", result: "True" },
            { kind: "vars", items: [{ name: "lead", value: "1", state: "active" }] },
          ],
        },
        {
          title: "t = 10: person 1 leads 2–1",
          body:
            "Person 1 votes again: `count[1] = 2`. Now `2 ≥ 1`, so the leader stays person 1.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "times",
              values: [0, 5, 10, 15, 20, 25, 30],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "out", 4: "out", 5: "out", 6: "out" },
              pointers: [{ name: "next", index: 2 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "2", state: "new" },
              ],
            },
            { kind: "calc", left: "2", op: "≥", right: "1", result: "True" },
            { kind: "vars", items: [{ name: "lead", value: "1" }] },
          ],
        },
        {
          title: "t = 15 > 12 → stop",
          body:
            "The next vote is at time 15, which is after the query time. The loop breaks and returns the current leader.\n\nSo `q(12) = 1` - the whole election was recounted by hand.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "times",
              values: [0, 5, 10, 15, 20, 25, 30],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare", 4: "out", 5: "out", 6: "out" },
              pointers: [{ name: "next", index: 3 }],
            },
            { kind: "vars", items: [{ name: "q(12)", value: "1", state: "found" }] },
          ],
        },
        {
          title: "q(15): person 0 ties it 2–2",
          body:
            "Replay again for `q(15)`: the votes at 0, 5, 10 leave person 1 ahead 2–1, and at exactly t = 15 person 0 votes.\n\nCounts are now `2` and `2`. The comparison `2 ≥ 2` is true, and the newest vote (person 0) takes the lead.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "times",
              values: [0, 5, 10, 15, 20, 25, 30],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active", 4: "out", 5: "out", 6: "out" },
              pointers: [{ name: "next", index: 3 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0", value: "2", state: "new" },
                { key: "1", value: "2" },
              ],
            },
            { kind: "calc", left: "2", op: "≥", right: "2", result: "True" },
            { kind: "vars", items: [{ name: "lead", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Two queries answered",
          body:
            "`q(12) = 1` and `q(15) = 0`. The method is correct but each query re-reads every vote up to t - O(n) per query.\n\nThe fix: the leader only changes at vote times, so record it once in the constructor.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "answer", label: "return", value: "1, 0", sub: "q(12) = 1 · q(15) = 0 · O(n) per query" },
          ],
        },
      ],
    },
    {
      id: "precompute-scan",
      name: "Precompute leaders + linear scan",
      tagline: "Record the leader after every vote once, then scan the table backwards per query.",
      time: "O(n) setup · O(n) per query",
      space: "O(n)",
      pseudocode: [
        "count, lead, leaders = {}, -1, []",
        "for t, p in zip(times, persons):",
        "    count[p] += 1",
        "    if count[p] >= count[lead]: lead = p",
        "    leaders.append((t, lead))",
        "",
        "def q(t):",
        "    for i from len(leaders)-1 down to 0:",
        "        if leaders[i].time <= t: return leaders[i].lead",
      ],
      code: `class TopVotedCandidate:
    def __init__(self, persons, times):
        count = {}
        lead = -1
        self.leaders = []
        for t, p in zip(times, persons):
            count[p] = count.get(p, 0) + 1
            if count[p] >= count.get(lead, 0):
                lead = p
            self.leaders.append((t, lead))

    def q(self, t):
        for i in range(len(self.leaders) - 1, -1, -1):
            if self.leaders[i][0] <= t:
                return self.leaders[i][1]`,
      steps: [
        {
          title: "Record the leader after every vote",
          body:
            "The constructor walks the votes once, keeps the counts, and appends `(time, leader)` after each vote.\n\nA query then never recounts - it only has to find the last recorded time ≤ t.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "times", values: [0, 5, 10, 15, 20, 25, 30] },
            { kind: "hash", label: "count", entries: [], emptyHint: "no votes yet" },
            {
              kind: "vars",
              items: [
                { name: "lead", value: "−1" },
                { name: "leaders", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "t = 0: leader 0 recorded",
          body:
            "`count[0] = 1 ≥ 0` → `lead = 0`, and the pair `(0, 0)` is appended.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "times",
              values: [0, 5, 10, 15, 20, 25, 30],
              states: { 0: "visited" },
              pointers: [{ name: "next", index: 0 }],
            },
            { kind: "hash", label: "count", entries: [{ key: "0", value: "1" }] },
            { kind: "calc", left: "1", op: "≥", right: "0", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "lead", value: "0", state: "active" },
                { name: "leaders", value: "[(0, 0)]" },
              ],
            },
          ],
        },
        {
          title: "t = 5: tie → leader 1",
          body:
            "`count[1] = 1`, and `1 ≥ 1` is true: the tie goes to the newest vote, so `lead = 1` and `(5, 1)` is recorded.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "times",
              values: [0, 5, 10, 15, 20, 25, 30],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "next", index: 1 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "1", state: "new" },
              ],
            },
            { kind: "calc", left: "1", op: "≥", right: "1", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "lead", value: "1", state: "active" },
                { name: "leaders", value: "[(0, 0), (5, 1)]" },
              ],
            },
          ],
        },
        {
          title: "t = 15: tie 2–2 → leader 0",
          body:
            "By t = 15 the counts are `0 → 2` and `1 → 2`. The comparison `2 ≥ 2` is true, so person 0 takes the lead back and `(15, 0)` is recorded.\n\nAfter all seven votes the table is `[(0,0), (5,1), (10,1), (15,0), (20,0), (25,1), (30,0)]`.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "leaders after each vote",
              values: [0, 1, 1, 0, 0, 1, 0],
              indexLabels: [0, 5, 10, 15, 20, 25, 30],
              states: { 3: "active" },
              caption: "small label = vote time",
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "0", value: "2", state: "new" },
                { key: "1", value: "2" },
              ],
            },
            { kind: "calc", left: "2", op: "≥", right: "2", result: "True" },
            { kind: "vars", items: [{ name: "lead", value: "0", state: "active" }] },
          ],
        },
        {
          title: "q(12): scan from the right",
          body:
            "For a query, walk the recorded table backwards and stop at the first time ≤ t.\n\nThe last entry was recorded at time 30 - first compute `30 ≤ 12`.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "leaders",
              values: [0, 1, 1, 0, 0, 1, 0],
              indexLabels: [0, 5, 10, 15, 20, 25, 30],
              states: { 6: "compare" },
              pointers: [{ name: "i", index: 6 }],
            },
            { kind: "calc", left: "30", op: "≤", right: "12", result: "False" },
          ],
        },
        {
          title: "25, 20, 15 are all too late",
          body:
            "Each probe fails the same test, so `i` moves left: `25 ≤ 12` false, `20 ≤ 12` false, `15 ≤ 12` false.\n\nFour entries discarded, nothing returned yet.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "leaders",
              values: [0, 1, 1, 0, 0, 1, 0],
              indexLabels: [0, 5, 10, 15, 20, 25, 30],
              states: { 3: "compare", 4: "out", 5: "out", 6: "out" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "15", op: "≤", right: "12", result: "False" },
          ],
        },
        {
          title: "10 ≤ 12 → return 1",
          body:
            "`leaders[2]` was recorded at time 10, the last vote before 12. Its leader is 1, so `q(12) = 1`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "leaders",
              values: [0, 1, 1, 0, 0, 1, 0],
              indexLabels: [0, 5, 10, 15, 20, 25, 30],
              states: { 2: "found", 3: "out", 4: "out", 5: "out", 6: "out" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", left: "10", op: "≤", right: "12", result: "True" },
            { kind: "vars", items: [{ name: "q(12)", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Linear scan per query",
          body:
            "Correct, but a query may walk the whole table - O(n). The times are sorted, so the scan can be replaced by a binary search.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [{ kind: "answer", label: "return", value: "1", sub: "q(12) · O(n) per query" }],
        },
      ],
    },
    {
      id: "precompute-bisect",
      name: "Precomputed leaders + binary search",
      tagline: "Keep the leader table, then binary search the sorted times for the last vote ≤ t.",
      time: "O(n) setup · O(log n) per query",
      space: "O(n)",
      pseudocode: [
        "count, lead, leaders = {}, -1, []",
        "for t, p in zip(times, persons):",
        "    count[p] += 1",
        "    if count[p] >= count[lead]: lead = p",
        "    leaders.append(lead)",
        "",
        "def q(t):",
        "    lo, hi = 0, len(times) - 1",
        "    while lo < hi:",
        "        mid = (lo + hi + 1) // 2",
        "        if times[mid] <= t: lo = mid",
        "        else: hi = mid - 1",
        "    return leaders[lo]",
      ],
      code: `class TopVotedCandidate:
    def __init__(self, persons, times):
        count = {}
        lead = -1
        self.times = times
        self.leaders = []
        for t, p in zip(times, persons):
            count[p] = count.get(p, 0) + 1
            if count[p] >= count.get(lead, 0):
                lead = p
            self.leaders.append(lead)

    def q(self, t):
        lo, hi = 0, len(self.times) - 1
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if self.times[mid] <= t:
                lo = mid
            else:
                hi = mid - 1
        return self.leaders[lo]`,
      steps: [
        {
          title: "Leaders aligned with vote times",
          body:
            "The constructor is the same one-pass count: after each vote, record who leads. The result is a table parallel to `times`.\n\nEach query is now a search for the last time ≤ t in a sorted array - the textbook setup for binary search.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "leaders",
              values: [0, 1, 1, 0, 0, 1, 0],
              indexLabels: [0, 5, 10, 15, 20, 25, 30],
              caption: "small label = vote time · each leader is the answer until the next vote",
            },
          ],
        },
        {
          title: "q(12): lo = 0, hi = 6",
          body:
            "`hi` starts at the last index, not past it: the answer is always an actual vote time.\n\nInvariant: the answer lives inside `[lo..hi]` at every step.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "leaders",
              values: [0, 1, 1, 0, 0, 1, 0],
              indexLabels: [0, 5, 10, 15, 20, 25, 30],
              window: { from: 0, to: 6 },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 6, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "t", value: "12" }] },
          ],
        },
        {
          title: "mid = (0 + 6 + 1) // 2 = 3",
          body:
            "The `+1` rounds the midpoint up. That matters once `lo` and `hi` are adjacent: it picks `hi` and prevents an infinite loop.\n\nCompute it: `(0 + 6 + 1) // 2 = 7 // 2 = 3`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "mid", left: "(0 + 6 + 1)", op: "//", right: "2", result: "3" },
            {
              kind: "array",
              label: "leaders",
              values: [0, 1, 1, 0, 0, 1, 0],
              indexLabels: [0, 5, 10, 15, 20, 25, 30],
              window: { from: 0, to: 6 },
              states: { 3: "compare" },
              pointers: [{ name: "mid", index: 3 }],
            },
          ],
        },
        {
          title: "times[3] = 15 > 12 → hi = 2",
          body:
            "The comparison `15 ≤ 12` is false, so the answer must be to the left: `hi = mid − 1 = 2`.\n\nIndices 3..6 are discarded in one probe.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            { kind: "calc", left: "15", op: "≤", right: "12", result: "False" },
            {
              kind: "array",
              label: "leaders",
              values: [0, 1, 1, 0, 0, 1, 0],
              indexLabels: [0, 5, 10, 15, 20, 25, 30],
              window: { from: 0, to: 2 },
              states: { 3: "out", 4: "out", 5: "out", 6: "out" },
              pointers: [
                { name: "lo", index: 0 },
                { name: "hi", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "mid = (0 + 2 + 1) // 2 = 1",
          body: "`(0 + 2 + 1) // 2 = 3 // 2 = 1`. Probe `times[1] = 5`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "mid", left: "(0 + 2 + 1)", op: "//", right: "2", result: "1" },
            {
              kind: "array",
              label: "leaders",
              values: [0, 1, 1, 0, 0, 1, 0],
              indexLabels: [0, 5, 10, 15, 20, 25, 30],
              window: { from: 0, to: 2 },
              states: { 1: "compare", 3: "out", 4: "out", 5: "out", 6: "out" },
              pointers: [{ name: "mid", index: 1 }],
            },
          ],
        },
        {
          title: "5 ≤ 12 → lo = 1",
          body:
            "A time ≤ t means the answer is at or after `mid`: `lo = mid = 1`.\n\nNote `mid` itself stays a candidate - that is why this branch uses `lo = mid`, not `mid + 1`.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "5", op: "≤", right: "12", result: "True" },
            {
              kind: "array",
              label: "leaders",
              values: [0, 1, 1, 0, 0, 1, 0],
              indexLabels: [0, 5, 10, 15, 20, 25, 30],
              window: { from: 1, to: 2 },
              states: { 0: "out", 3: "out", 4: "out", 5: "out", 6: "out" },
              pointers: [
                { name: "lo", index: 1 },
                { name: "hi", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "mid = (1 + 2 + 1) // 2 = 2",
          body: "`(1 + 2 + 1) // 2 = 4 // 2 = 2`. Probe `times[2] = 10`.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "mid", left: "(1 + 2 + 1)", op: "//", right: "2", result: "2" },
            {
              kind: "array",
              label: "leaders",
              values: [0, 1, 1, 0, 0, 1, 0],
              indexLabels: [0, 5, 10, 15, 20, 25, 30],
              window: { from: 1, to: 2 },
              states: { 2: "compare", 3: "out", 4: "out", 5: "out", 6: "out" },
              pointers: [{ name: "mid", index: 2 }],
            },
          ],
        },
        {
          title: "10 ≤ 12 → lo = 2",
          body:
            "True again → `lo = 2`. Now `lo == hi == 2`, so the loop ends.\n\nThe last time ≤ 12 is `times[2] = 10`.",
          pseudoLine: 11,
          codeLine: 18,
          visual: [
            { kind: "calc", left: "10", op: "≤", right: "12", result: "True" },
            {
              kind: "array",
              label: "leaders",
              values: [0, 1, 1, 0, 0, 1, 0],
              indexLabels: [0, 5, 10, 15, 20, 25, 30],
              window: { from: 2, to: 2 },
              states: { 0: "out", 1: "out", 3: "out", 4: "out", 5: "out", 6: "out" },
              pointers: [
                { name: "lo", index: 2 },
                { name: "hi", index: 2, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Return leaders[2] = 1",
          body:
            "The leader recorded after the vote at time 10 is 1, so `q(12) = 1`.\n\nNo scanning - the index came straight out of the search.",
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "leaders",
              values: [0, 1, 1, 0, 0, 1, 0],
              indexLabels: [0, 5, 10, 15, 20, 25, 30],
              states: { 2: "found" },
            },
            { kind: "vars", items: [{ name: "q(12)", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Every query in a few probes",
          body:
            "The same search answers the rest: `q(25)` probes 15 → 25 → 30 and lands on index 5 (leader 1); `q(15)` probes 15 → 25 → 20 and lands on index 3 (leader 0); `q(3)` probes 15 → 5 → 0 and lands on index 0 (leader 0).\n\nSetup is O(n); every query is O(log n).",
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            { kind: "answer", label: "return", value: "0 · 1 · 1 · 0", sub: "q(3) · q(12) · q(25) · q(15) · O(log n) per query" },
          ],
        },
      ],
    },
  ],
};
