import type { Lesson } from "../../lib/types";

export const firstDayInAllRooms: Lesson = {
  question: 1997,
  statement:
    "There are `n` rooms numbered `0` to `n - 1`. You start in room `0` on day `0` and visit exactly one room per day. In room `i`, count your visits including today: an odd count sends you to `nextVisit[i]` next, an even count moves you to room `i + 1`. Return the first day on which every room has been visited.",
  example: {
    input: "nextVisit = [0, 0, 2]",
    output: "6",
    explanation:
      "The room sequence is 0, 0, 1, 0, 0, 1, 2 - the last room, 2, is entered on day 6.",
  },
  tags: ["Array", "Dynamic Programming", "Simulation"],
  approaches: [
    {
      id: "simulate-days",
      name: "Simulate day by day",
      tagline: "Follow the rules literally, one day at a time.",
      time: "O(2ⁿ)",
      space: "O(n)",
      pseudocode: [
        "visits = [0]*n, seen = day = room = 0",
        "while True:",
        "    visits[room] += 1",
        "    if visits[room] == 1:",
        "        seen += 1",
        "        if seen == n: return day",
        "    if visits[room] is odd:",
        "        room = nextVisit[room]",
        "    else:",
        "        room += 1",
        "    day += 1",
      ],
      code: `def first_day_in_all_rooms(nextVisit):
    visits = [0] * len(nextVisit)
    seen = day = room = 0
    while True:
        visits[room] += 1
        if visits[room] == 1:
            seen += 1
            if seen == len(visits):
                return day
        if visits[room] % 2 == 1:
            room = nextVisit[room]
        else:
            room += 1
        day += 1`,
      steps: [
        {
          title: "Zero the counters",
          body:
            "This approach just replays the walk. `visits[i]` counts the days spent in room `i`, `seen` counts rooms touched at least once, and `room` is where we stand right now.\n\nDay 0 begins in room 0, so every counter starts at zero. `nextVisit = [0, 0, 2]` is the rulebook: room 0 sends you back to 0, room 1 sends you back to 0, room 2 sends you to 2.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "nextVisit",
              values: [0, 0, 2],
              pointers: [{ name: "room", index: 0 }],
            },
            { kind: "array", label: "visits", values: [0, 0, 0] },
            {
              kind: "vars",
              items: [
                { name: "day", value: "0" },
                { name: "seen", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Day 0 · room 0, visit #1",
          body:
            "Increment the counter for room 0: `visits[0] = 1`. One visit is odd, so the rule sends us to `nextVisit[0] = 0` - we stay put.\n\nRoom 0 now counts as seen, but the day is spent.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nextVisit",
              values: [0, 0, 2],
              states: { 0: "active" },
              pointers: [{ name: "room", index: 0 }],
            },
            { kind: "array", label: "visits", values: [1, 0, 0], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "day", value: "0" },
                { name: "seen", value: "1" },
                { name: "next", value: "nextVisit[0] = 0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Day 1 · room 0, visit #2",
          body:
            "Back in room 0 for the second time. `visits[0] = 2` is even, so this time we advance to room 1.\n\nThis is the only way to make progress: a room must be left on an even visit before the next room opens up.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nextVisit",
              values: [0, 0, 2],
              states: { 0: "active" },
              pointers: [{ name: "room", index: 0 }],
            },
            { kind: "array", label: "visits", values: [2, 0, 0], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "day", value: "1" },
                { name: "seen", value: "1" },
                { name: "next", value: "room 1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Day 2 · room 1, visit #1",
          body:
            "Room 1 has never been visited, so after the increment it holds 1 - odd. `nextVisit[1] = 0` sends us all the way back to room 0.\n\nFirst visits push you backwards; that is why rooms get replayed over and over.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nextVisit",
              values: [0, 0, 2],
              states: { 1: "active" },
              pointers: [{ name: "room", index: 1 }],
            },
            {
              kind: "array",
              label: "visits",
              values: [2, 1, 0],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "2" },
                { name: "seen", value: "2" },
                { name: "next", value: "nextVisit[1] = 0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Day 3 · room 0, visit #3",
          body:
            "Room 0 now has 3 visits - odd again - and `nextVisit[0] = 0` keeps us in room 0 for one more day.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nextVisit",
              values: [0, 0, 2],
              states: { 0: "active" },
              pointers: [{ name: "room", index: 0 }],
            },
            {
              kind: "array",
              label: "visits",
              values: [3, 1, 0],
              states: { 0: "active", 1: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "3" },
                { name: "seen", value: "2" },
                { name: "next", value: "nextVisit[0] = 0", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Day 4 · room 0, visit #4",
          body:
            "The fourth visit to room 0 is even, so we finally move forward to room 1 again.\n\nDays 3-4 replayed days 0-1 exactly: from room 0 it always takes two days to reach room 1.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nextVisit",
              values: [0, 0, 2],
              states: { 0: "active" },
              pointers: [{ name: "room", index: 0 }],
            },
            {
              kind: "array",
              label: "visits",
              values: [4, 1, 0],
              states: { 0: "active", 1: "visited" },
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "4" },
                { name: "seen", value: "2" },
                { name: "next", value: "room 1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Day 5 · room 1, visit #2",
          body:
            "Second visit to room 1 - even - so we advance to room 2, the last room.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "nextVisit",
              values: [0, 0, 2],
              states: { 1: "active" },
              pointers: [{ name: "room", index: 1 }],
            },
            {
              kind: "array",
              label: "visits",
              values: [4, 2, 0],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "5" },
                { name: "seen", value: "2" },
                { name: "next", value: "room 2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Day 6 · room 2 → all rooms seen",
          body:
            "Room 2 is entered for the first time, so `seen` becomes 3 = `n`, and the code returns `day` immediately - day 6. The visit count is odd, but the return happens before the move.\n\nNotice how much of the walk was pure replay. The day-by-day method pays for every repeated day; the next approach skips them.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "nextVisit",
              values: [0, 0, 2],
              states: { 2: "found" },
              pointers: [{ name: "room", index: 2 }],
            },
            {
              kind: "array",
              label: "visits",
              values: [4, 2, 1],
              states: { 0: "visited", 1: "visited", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "6" },
                { name: "seen", value: "3 = n", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "6", sub: "first day all rooms have been visited" },
          ],
        },
      ],
    },
    {
      id: "parity-dp",
      name: "Parity DP",
      tagline: "dp[i] = the first day in room i; a bounce just replays a known stretch.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "dp = [0] * n            # dp[i] = first day in room i",
        "for i in 1 .. n-1:",
        "    back = nextVisit[i-1]",
        "    detour = dp[i-1] - dp[back]",
        "    dp[i] = dp[i-1] + 1 + detour + 1",
        "return dp[n-1]",
      ],
      code: `def first_day_in_all_rooms(nextVisit):
    MOD = 10**9 + 7
    n = len(nextVisit)
    dp = [0] * n              # dp[i] = first day we stand in room i
    for i in range(1, n):
        back = nextVisit[i-1]
        detour = dp[i-1] - dp[back]
        dp[i] = (dp[i-1] + 1 + detour + 1) % MOD
    return dp[-1]`,
      steps: [
        {
          title: "dp[i] = first day in room i",
          body:
            "We only care when each room is entered for the first time. `dp[i]` is that day, and `dp[0] = 0` because day 0 starts in room 0.\n\nThe other entries are filled left to right: you cannot enter room `i` before you have entered room `i-1`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "nextVisit",
              values: [0, 0, 2],
              pointers: [{ name: "room", index: 0 }],
            },
            {
              kind: "array",
              label: "dp",
              values: [0, "?", "?"],
              states: { 0: "found" },
              caption: "? = not computed yet",
            },
          ],
        },
        {
          title: "i = 1 · where does the bounce go?",
          body:
            "The first time we stand in room `i-1` the visit count is 1 - odd - so the rules send us to `nextVisit[i-1]`. Call that room `back`.\n\nFor `i = 1`: `back = nextVisit[0] = 0`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nextVisit",
              values: [0, 0, 2],
              states: { 0: "active" },
              pointers: [{ name: "i-1", index: 0 }],
            },
            {
              kind: "array",
              label: "dp",
              values: [0, "?", "?"],
              states: { 0: "active" },
            },
            { kind: "vars", items: [{ name: "back", value: "0", state: "active" }] },
          ],
        },
        {
          title: "How long is the detour?",
          body:
            "We know when room `back` was first entered (`dp[back]`) and when room `i-1` was first entered (`dp[i-1]`). The stretch between those moments lasted `dp[i-1] - dp[back]` days.\n\nAfter the bounce that same stretch must be walked again. Here `i = 1`: `0 - 0 = 0`, because `back` is room 0 itself.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "dp", values: [0, "?", "?"], states: { 0: "active" } },
            { kind: "calc", label: "detour", left: "dp[0]", op: "−", right: "dp[0]", result: "0" },
          ],
        },
        {
          title: "dp[1] = 0 + 1 + 0 + 1 = 2",
          body:
            "Add it up: `dp[i-1]` days to reach room `i-1`, one day for the bounce, `detour` days to return, one more day to step into room `i`.\n\n`dp[1] = 0 + 1 + 0 + 1 = 2` - room 1 is first entered on day 2, matching the simulation. Everything is taken modulo `10⁹ + 7`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 2, "?"],
              states: { 0: "muted", 1: "found" },
            },
            {
              kind: "calc",
              label: "dp[1]",
              left: "0 + 1 + 0",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "room 1 entered on day 2",
            },
          ],
        },
        {
          title: "i = 2 · back = nextVisit[1] = 0",
          body:
            "Repeat the recipe for the last room. The bounce from room 1 goes to `nextVisit[1] = 0`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nextVisit",
              values: [0, 0, 2],
              states: { 1: "active" },
              pointers: [{ name: "i-1", index: 1 }],
            },
            { kind: "array", label: "dp", values: [0, 2, "?"], states: { 1: "active" } },
            { kind: "vars", items: [{ name: "back", value: "0", state: "active" }] },
          ],
        },
        {
          title: "detour = dp[1] − dp[0] = 2",
          body:
            "The path from first entering room 0 to first entering room 1 lasted `2 - 0 = 2` days - days 0 to 2 in the simulation. That whole path is replayed after the bounce.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 2, "?"],
              states: { 0: "compare", 1: "active" },
            },
            { kind: "calc", label: "detour", left: "2", op: "−", right: "0", result: "2" },
          ],
        },
        {
          title: "dp[2] = 2 + 1 + 2 + 1 = 6",
          body:
            "`2` days to reach room 1, one day bounced back to room 0, `2` days to return to room 1, one final day to enter room 2.\n\nTotal: 6.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, 2, 6],
              states: { 0: "muted", 1: "muted", 2: "found" },
            },
            {
              kind: "calc",
              label: "dp[2]",
              left: "2 + 1 + 2",
              op: "+",
              right: "1",
              result: "6",
              verdict: "match",
              verdictText: "room 2 entered on day 6",
            },
          ],
        },
        {
          title: "Return dp[n-1] = 6",
          body:
            "The last room is entered on day 6, which is exactly the first day every room has been visited. One pass over the rooms: `O(n)`.\n\nThe `% MOD` keeps the numbers small even for huge `n`, where the true answer is astronomically large.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "nextVisit", values: [0, 0, 2] },
            { kind: "array", label: "dp", values: [0, 2, 6], states: { 0: "muted", 1: "muted", 2: "found" } },
            { kind: "answer", label: "return", value: "6", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
