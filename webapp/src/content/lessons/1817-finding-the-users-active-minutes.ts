import type { Lesson } from "../../lib/types";

const LOGS: number[][] = [
  [0, 5],
  [1, 2],
  [0, 2],
  [0, 5],
  [1, 3],
];

const SORTED_LOGS: number[][] = [
  [0, 2],
  [0, 5],
  [0, 5],
  [1, 2],
  [1, 3],
];

export const findingTheUsersActiveMinutes: Lesson = {
  question: 1817,
  statement:
    "Each log `[userID, time]` records that a user acted at a given minute. A user's active minutes (UAM) is the number of **distinct** minutes in which they acted. Given `logs` and `k`, return an array `answer` of length `k` where `answer[j]` is the number of users whose UAM is `j + 1`.",
  example: {
    input: "logs = [[0,5],[1,2],[0,2],[0,5],[1,3]], k = 5",
    output: "[0,2,0,0,0]",
    explanation:
      "User 0 acted at minutes 5, 2 and 5 again → 2 distinct minutes; user 1 at minutes 2 and 3 → 2. Both have UAM 2, so answer[1] = 2.",
  },
  tags: ["Array", "Hash Table"],
  approaches: [
    {
      id: "list-per-user",
      name: "List per user",
      tagline: "Group every user's minutes in a list and skip a minute that is already there.",
      time: "O(n²) worst case",
      space: "O(n)",
      pseudocode: [
        "minutes = {}                     # user -> list of minutes",
        "for user, t in logs:",
        "    if user not in minutes:",
        "        minutes[user] = []",
        "    if t not in minutes[user]:    # linear scan of the list",
        "        minutes[user].append(t)",
        "answer = [0] * k",
        "for ts in minutes.values():",
        "    answer[len(ts) - 1] += 1",
        "return answer",
      ],
      code: `def finding_users_active_minutes(logs, k):
    minutes = {}
    for user, t in logs:
        if user not in minutes:
            minutes[user] = []
        if t not in minutes[user]:
            minutes[user].append(t)
    answer = [0] * k
    for ts in minutes.values():
        answer[len(ts) - 1] += 1
    return answer`,
      steps: [
        {
          title: "Logs are (user, minute) pairs",
          body:
            "Each row is one action. The same user can appear many times, and the same minute can repeat - the fourth row is `(0, 5)`, exactly the pair from the first row.\n\n`k = 5` means the answer has 5 slots: slot `j` counts users with UAM `j + 1`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: LOGS,
              caption: "each row is [user, minute]",
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "5" },
                { name: "answer slots", value: "5 (UAM 1..5)" },
              ],
            },
          ],
        },
        {
          title: "Row 1: user 0 is new → [5]",
          body:
            "`minutes` starts empty. User 0 is unknown, so lines 4-5 create an empty list, and then `5 not in []` is true, so 5 is appended.\n\nResult: `{0: [5]}`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: LOGS,
              states: { "0,0": "active", "0,1": "active" },
            },
            { kind: "hash", label: "minutes", entries: [{ key: "0", value: "[5]", state: "new" }] },
            { kind: "vars", items: [{ name: "5 in []", value: "false" }] },
          ],
        },
        {
          title: "Row 2: user 1 → [2]",
          body:
            "User 1 is new too: create `[]`, check `2 not in []` (true), append.\n\n`minutes = {0: [5], 1: [2]}`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: LOGS,
              states: { "1,0": "active", "1,1": "active" },
            },
            {
              kind: "hash",
              label: "minutes",
              entries: [
                { key: "0", value: "[5]" },
                { key: "1", value: "[2]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Row 3: is 2 already in [5]?",
          body:
            "User 0 already has `[5]`. The check `2 not in [5]` scans the list and finds nothing - 2 is new.\n\nThis linear scan is why a list is the slow choice: for a user with m stored minutes it costs up to m comparisons per log.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: LOGS,
              states: { "2,0": "active", "2,1": "active" },
            },
            {
              kind: "hash",
              label: "minutes",
              entries: [{ key: "0", value: "[5]", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "2 in [5]", value: "false" },
                { name: "action", value: "append" },
              ],
            },
          ],
        },
        {
          title: "Append 2 → [5, 2]",
          body:
            "The condition was true, so append: `{0: [5, 2]}`. User 0 now has two distinct minutes stored.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "minutes", entries: [{ key: "0", value: "[5, 2]", state: "new" }] },
          ],
        },
        {
          title: "Row 4: 5 is already there → skip",
          body:
            "Check `5 not in [5, 2]` - this time the scan finds 5 immediately, so the condition is false and nothing is appended.\n\nThat is exactly how duplicate minutes are collapsed.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: LOGS,
              states: { "3,0": "active", "3,1": "active" },
            },
            {
              kind: "hash",
              label: "minutes",
              entries: [{ key: "0", value: "[5, 2]", state: "found" }],
            },
            {
              kind: "vars",
              items: [
                { name: "5 in [5, 2]", value: "true" },
                { name: "action", value: "skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Row 5: user 1 gets 3 → [2, 3]",
          body:
            "`3 not in [2]` is true, so append: `{0: [5, 2], 1: [2, 3]}`.\n\nAll five logs are processed.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: LOGS,
              states: { "4,0": "active", "4,1": "active" },
            },
            {
              kind: "hash",
              label: "minutes",
              entries: [
                { key: "0", value: "[5, 2]" },
                { key: "1", value: "[2, 3]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Tally the list lengths",
          body:
            "For each user, the number of distinct minutes is `len(ts)`: 2 for user 0 and 2 for user 1.\n\nThe slot index is `len(ts) - 1`: `2 - 1 = 1`, so both users increment `answer[1]`. Two increments: `0 + 2 = 2`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "minutes",
              entries: [
                { key: "0", value: "[5, 2] → len 2" },
                { key: "1", value: "[2, 3] → len 2" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdictText: "slot index for UAM 2" },
            {
              kind: "array",
              label: "answer",
              values: [0, 2, 0, 0, 0],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 1: "found" },
              caption: "cell j holds the number of users with UAM j + 1",
            },
          ],
        },
        {
          title: "Return answer",
          body:
            "`[0, 2, 0, 0, 0]` - two users with UAM 2, nobody with UAM 1, 3, 4 or 5.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "answer", label: "return", value: "[0, 2, 0, 0, 0]", sub: "two users with 2 active minutes" },
          ],
        },
      ],
    },
    {
      id: "sort-count",
      name: "Sort and count neighbours",
      tagline: "Sort so duplicates sit side by side, then count a minute only when the pair changes.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "rows = sorted(logs)              # by user, then minute",
        "counts = {}                      # user -> distinct minutes",
        "prev = None",
        "for user, t in rows:",
        "    if (user, t) != prev:        # a new pair, not a duplicate",
        "        counts[user] = counts.get(user, 0) + 1",
        "        prev = (user, t)",
        "answer = [0] * k",
        "for c in counts.values():",
        "    answer[c - 1] += 1",
        "return answer",
      ],
      code: `def finding_users_active_minutes(logs, k):
    rows = sorted(logs)
    counts = {}
    prev = None
    for user, t in rows:
        if (user, t) != prev:
            counts[user] = counts.get(user, 0) + 1
            prev = (user, t)
    answer = [0] * k
    for c in counts.values():
        answer[c - 1] += 1
    return answer`,
      steps: [
        {
          title: "Sort the logs",
          body:
            "Sorting pairs orders by user first, then by minute, so every duplicate `(user, minute)` becomes adjacent.\n\nSorted: `[[0,2],[0,5],[0,5],[1,2],[1,3]]`. Now one pass can spot repeats by comparing each row with the previous one.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "rows",
              rows: SORTED_LOGS,
              caption: "duplicates are neighbours now",
            },
            { kind: "vars", items: [{ name: "prev", value: "None" }] },
          ],
        },
        {
          title: "Row (0,2) vs prev = None → new",
          body:
            "Compare the current pair with `prev`. Nothing was seen before, so they differ: `counts[0] = 0 + 1 = 1`, and `prev` becomes `(0, 2)`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "rows",
              rows: SORTED_LOGS,
              states: { "0,0": "active", "0,1": "active" },
            },
            { kind: "hash", label: "counts", entries: [{ key: "0", value: "1", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "None" },
                { name: "current", value: "(0, 2)" },
                { name: "same?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "(0,5) differs from (0,2) → count 2",
          body:
            "`(0, 5) != (0, 2)`, so this is a new minute for user 0: `counts[0] = 1 + 1 = 2`. Then `prev` is updated to `(0, 5)`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "rows",
              rows: SORTED_LOGS,
              states: { "1,0": "active", "1,1": "active" },
            },
            { kind: "hash", label: "counts", entries: [{ key: "0", value: "2", state: "new" }] },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "(0, 2)" },
                { name: "current", value: "(0, 5)" },
                { name: "same?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "(0,5) again → same pair, skip",
          body:
            "The next row is identical to `prev = (0, 5)`, so the `if` is false: no increment and no update. The duplicate is ignored.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "rows",
              rows: SORTED_LOGS,
              states: { "1,0": "muted", "1,1": "muted", "2,0": "active", "2,1": "active" },
            },
            { kind: "hash", label: "counts", entries: [{ key: "0", value: "2", state: "muted" }] },
            {
              kind: "vars",
              items: [
                { name: "prev", value: "(0, 5)" },
                { name: "current", value: "(0, 5)" },
                { name: "same?", value: "yes", state: "found" },
              ],
            },
          ],
        },
        {
          title: "User 1 appears → count 1",
          body:
            "`(1, 2)` differs from `(0, 5)` - different user and different minute. `counts[1] = 0 + 1 = 1`, and `prev = (1, 2)`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "rows",
              rows: SORTED_LOGS,
              states: { "3,0": "active", "3,1": "active" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "0", value: "2" },
                { key: "1", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "prev", value: "(1, 2)" }] },
          ],
        },
        {
          title: "(1,3) → count 2",
          body:
            "The last row differs from `(1, 2)`: `counts[1] = 1 + 1 = 2`.\n\nFinal counts: `{0: 2, 1: 2}`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "rows",
              rows: SORTED_LOGS,
              states: { "4,0": "active", "4,1": "active" },
            },
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "0", value: "2" },
                { key: "1", value: "2", state: "new" },
              ],
            },
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Tally the counts",
          body:
            "Same tally as before: each count `c` increments `answer[c - 1]`. `2 - 1 = 1`, so both users hit slot 1 → `[0, 2, 0, 0, 0]`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "counts",
              entries: [
                { key: "0", value: "2" },
                { key: "1", value: "2" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1" },
            {
              kind: "array",
              label: "answer",
              values: [0, 2, 0, 0, 0],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 1: "found" },
            },
          ],
        },
        {
          title: "Return answer",
          body:
            "`[0, 2, 0, 0, 0]`. Sorting cost O(n log n), but the duplicate check afterwards is a single comparison per row.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "answer", label: "return", value: "[0, 2, 0, 0, 0]", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "set-per-user",
      name: "Set per user",
      tagline: "A set adds in O(1) and ignores duplicates - exactly what active minutes needs.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "minutes = {}                              # user -> set of minutes",
        "for user, t in logs:",
        "    minutes.setdefault(user, set()).add(t) # duplicates collapse",
        "answer = [0] * k",
        "for ts in minutes.values():",
        "    answer[len(ts) - 1] += 1",
        "return answer",
      ],
      code: `def finding_users_active_minutes(logs, k):
    minutes = {}
    for user, t in logs:
        minutes.setdefault(user, set()).add(t)
    answer = [0] * k
    for ts in minutes.values():
        answer[len(ts) - 1] += 1
    return answer`,
      steps: [
        {
          title: "One set per user",
          body:
            "A set adds in O(1) and silently ignores duplicates - exactly the two behaviours this problem needs.\n\n`minutes` maps each user to the set of minutes they acted in, and `answer` starts as `k` zeros.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: LOGS,
              caption: "each row is [user, minute]",
            },
            { kind: "vars", items: [{ name: "k", value: "5" }] },
          ],
        },
        {
          title: "Row 1: {0: {5}}",
          body:
            "`setdefault(0, set())` creates an empty set the first time user 0 appears, then `.add(5)` inserts 5.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: LOGS,
              states: { "0,0": "active", "0,1": "active" },
            },
            { kind: "hash", label: "minutes", entries: [{ key: "0", value: "{5}", state: "new" }] },
          ],
        },
        {
          title: "Row 2: {1: {2}}",
          body:
            "User 1 is new: its set is created and 2 is added. `minutes = {0: {5}, 1: {2}}`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: LOGS,
              states: { "1,0": "active", "1,1": "active" },
            },
            {
              kind: "hash",
              label: "minutes",
              entries: [
                { key: "0", value: "{5}" },
                { key: "1", value: "{2}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Row 3: 2 joins {5} → {2, 5}",
          body:
            "User 0 already has a set; adding 2 gives `{2, 5}`. Order inside a set is not meaningful - only the count matters.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: LOGS,
              states: { "2,0": "active", "2,1": "active" },
            },
            {
              kind: "hash",
              label: "minutes",
              entries: [
                { key: "0", value: "{2, 5}", state: "new" },
                { key: "1", value: "{2}" },
              ],
            },
          ],
        },
        {
          title: "Row 4: 5 is already in the set",
          body:
            "Adding 5 again changes nothing - the set is still `{2, 5}`. No check and no branch needed; the set does the deduplication itself.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: LOGS,
              states: { "3,0": "active", "3,1": "active" },
            },
            {
              kind: "hash",
              label: "minutes",
              entries: [
                { key: "0", value: "{2, 5}", state: "found" },
                { key: "1", value: "{2}" },
              ],
            },
          ],
        },
        {
          title: "Row 5: {1: {2, 3}}",
          body:
            "Adding 3 to user 1's set gives `{2, 3}`. Final structure: `{0: {2, 5}, 1: {2, 3}}`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "logs",
              rows: LOGS,
              states: { "4,0": "active", "4,1": "active" },
            },
            {
              kind: "hash",
              label: "minutes",
              entries: [
                { key: "0", value: "{2, 5}" },
                { key: "1", value: "{2, 3}", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Tally: len(set) is the UAM",
          body:
            "`len({2, 5}) = 2` and `len({2, 3}) = 2`, so both users increment `answer[2 - 1] = answer[1]`.\n\nThe answer becomes `[0, 2, 0, 0, 0]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "minutes",
              entries: [
                { key: "0", value: "{2, 5} → len 2" },
                { key: "1", value: "{2, 3} → len 2" },
              ],
            },
            { kind: "calc", left: "2", op: "−", right: "1", result: "1", verdictText: "slot index for UAM 2" },
            {
              kind: "array",
              label: "answer",
              values: [0, 2, 0, 0, 0],
              indexLabels: [1, 2, 3, 4, 5],
              states: { 1: "found" },
              caption: "cell j holds the number of users with UAM j + 1",
            },
          ],
        },
        {
          title: "Return answer",
          body:
            "Each log is inserted once, each insert is O(1) on average, and the tally walks at most `n` users: O(n) time, O(n) space.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "[0, 2, 0, 0, 0]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
