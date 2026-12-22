import type { Lesson } from "../../lib/types";

export const numberOfMusicPlaylists: Lesson = {
  question: 920,
  statement:
    "You are going on a trip and want to listen to exactly `goal` songs. Your player holds `n` different songs, and a playlist may repeat a song only if at least `k` other songs were played since its last play. Count the playlists of length `goal` in which every one of the `n` songs is played at least once, modulo 10⁹ + 7.",
  example: {
    input: "n = 3, goal = 3, k = 1",
    output: "6",
    explanation:
      "Three slots and three songs: every song must appear, so the valid playlists are exactly the 3! = 6 orderings of the three songs.",
  },
  tags: ["Math", "Dynamic Programming", "Combinatorics"],
  approaches: [
    {
      id: "enumerate",
      name: "Enumerate every playlist",
      tagline: "Build all goal-song sequences, keep only those that use every song and respect the k-gap.",
      time: "O(n^goal · goal)",
      space: "O(goal)",
      pseudocode: [
        "count = 0",
        "def extend(playlist):",
        "    if len(playlist) == goal:",
        "        if len(set(playlist)) == n: count += 1",
        "        return",
        "    for song in range(n):",
        "        if song in playlist and playlist[::-1].index(song) < k:",
        "            continue",
        "        extend(playlist + [song])",
        "extend([])",
        "return count",
      ],
      code: `def num_music_playlists(n, goal, k):
    count = 0
    def extend(playlist):
        nonlocal count
        if len(playlist) == goal:
            if len(set(playlist)) == n:
                count += 1
            return
        for song in range(n):
            if song in playlist and playlist[::-1].index(song) < k:
                continue
            extend(playlist + [song])
    extend([])
    return count`,
      steps: [
        {
          title: "Three slots, three songs",
          body:
            "A playlist is just a sequence of song ids. `n = 3` songs are available, `goal = 3` slots must be filled, and `k = 1` means a song may return only after at least one other song.\n\nThe literal solution: build every sequence of length `goal`, then keep the ones that use all `n` songs and never break the gap rule.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "array", label: "songs", values: [0, 1, 2], caption: "the whole library" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "goal", value: "3" },
                { name: "k", value: "1" },
                { name: "playlist", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Slot 1: pick song 0",
          body:
            "The loop tries songs in order 0, 1, 2, so the first branch is `[0]`. A first play can never break the k-gap rule - there is no earlier play to measure from.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "playlist",
              values: [0],
              states: { 0: "active" },
              caption: "one song chosen",
            },
            { kind: "array", label: "songs", values: [0, 1, 2], states: { 0: "active" } },
          ],
        },
        {
          title: "Song 0 is too soon",
          body:
            "For slot 2 the loop starts again at song 0. Its last play is the final cell, so `playlist[::-1].index(0) = 0` songs sit after it - fewer than `k = 1`.\n\n`0 < 1` is true, so `continue` rejects song 0 without recursing.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "playlist",
              values: [0],
              states: { 0: "compare" },
              caption: "song 0 is the most recent song",
            },
            {
              kind: "vars",
              items: [
                { name: "song", value: "0" },
                { name: "gap since its last play", value: "0" },
                { name: "needed (k)", value: "1" },
                { name: "0 < 1 → skip", value: "yes", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Slot 2: song 1 fits",
          body:
            "Song 1 has never been played, so the membership test fails and the gap check is skipped entirely - new songs are always allowed. The branch becomes `[0, 1]`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "playlist",
              values: [0, 1],
              states: { 1: "active" },
              caption: "extend([0]) → extend([0, 1])",
            },
            { kind: "array", label: "songs", values: [0, 1, 2], states: { 0: "visited", 1: "active" } },
          ],
        },
        {
          title: "Slot 3: [0, 1, 0] uses only 2 songs",
          body:
            "Slot 3 tries song 0 first. One song (1) sits between its two plays, so the gap is legal and the sequence is built. But the length is now `goal`, and the check counts distinct songs: `len({0, 1}) = 2`, not 3.\n\nSo `count` is not incremented. Repeats may be legal, but every song must still appear.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "playlist",
              values: [0, 1, 0],
              states: { 0: "compare", 2: "active" },
              caption: "complete, but song 2 is missing",
            },
            {
              kind: "calc",
              label: "distinct songs",
              left: "len({0, 1})",
              op: "==",
              right: "n",
              result: "2 == 3 → False",
            },
            { kind: "vars", items: [{ name: "count", value: "0" }] },
          ],
        },
        {
          title: "Slot 3: [0, 1, 2] is complete",
          body:
            "The next candidate for slot 3 is song 2. Length is `goal` and the set is {0, 1, 2} - three distinct songs - so the condition holds and `count` grows by one.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "playlist",
              values: [0, 1, 2],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "calc",
              label: "distinct songs",
              left: "len({0, 1, 2})",
              op: "==",
              right: "n",
              result: "3 == 3 → True",
              verdict: "match",
              verdictText: "all songs used → count += 1",
            },
            { kind: "vars", items: [{ name: "count", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Six permutations in total",
          body:
            "The recursion keeps going: `[0, 2, 1]`, `[1, 0, 2]`, ... With `goal = 3` and `n = 3`, any repeat leaves a song unused, so the only counted playlists are the 3! = 6 orderings.\n\nCorrect - but the search builds every gap-legal sequence (3 · 2 · 2 = 12 of length 3, plus all shorter prefixes) to find 6. For `goal = 50` it would never finish.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            { kind: "answer", label: "return", value: "6", sub: "exponential search · 12 gap-legal sequences" },
          ],
        },
      ],
    },
    {
      id: "memoized-dp",
      name: "Memoized DP (played × unique)",
      tagline: "Count playlists by state - songs played and distinct songs used - and cache each state.",
      time: "O(goal · n)",
      space: "O(goal · n)",
      pseudocode: [
        "memo = {}",
        "def dp(played, unique):",
        "    if played == goal:",
        "        return 1 if unique == n else 0",
        "    if (played, unique) in memo: return memo[(played, unique)]",
        "    new_song = (n - unique) * dp(played + 1, unique + 1)",
        "    replay = max(unique - k, 0) * dp(played + 1, unique)",
        "    memo[(played, unique)] = (new_song + replay) % MOD",
        "    return memo[(played, unique)]",
        "return dp(0, 0)",
      ],
      code: `def num_music_playlists(n, goal, k):
    MOD = 10**9 + 7
    memo = {}
    def dp(played, unique):
        if played == goal:
            return 1 if unique == n else 0
        if (played, unique) in memo:
            return memo[(played, unique)]
        new_song = (n - unique) * dp(played + 1, unique + 1)
        replay = max(unique - k, 0) * dp(played + 1, unique)
        memo[(played, unique)] = (new_song + replay) % MOD
        return memo[(played, unique)]
    return dp(0, 0)`,
      steps: [
        {
          title: "Ask a smaller question",
          body:
            "`dp(played, unique)` = number of ways to finish a playlist once `played` songs are down and `unique` different songs have been used. The next song is either brand new or a replay - and those two counts are all the state needs.\n\nStart from `dp(0, 0)` with an empty memo.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            { kind: "hash", label: "memo", entries: [], emptyHint: "nothing solved yet" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dp(0, 0)", args: "played = 0 · unique = 0", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "goal", value: "3" },
                { name: "k", value: "1" },
              ],
            },
          ],
        },
        {
          title: "dp(0, 0): 3 new songs, no replay",
          body:
            "New-song choices: `n - unique = 3 - 0 = 3`. Replay choices: `max(unique - k, 0) = max(0 - 1, 0) = 0` - nothing has been played, so nothing can repeat.\n\nOnly the new branch survives, and it calls `dp(1, 1)`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              label: "new songs available",
              left: "n − unique",
              op: "=",
              right: "3 − 0",
              result: "3",
            },
            {
              kind: "vars",
              items: [
                { name: "replay factor", value: "max(0 − 1, 0) = 0", state: "muted" },
                { name: "calls", value: "3 · dp(1, 1) + 0 · dp(1, 0)" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "dp(0, 0)", args: "waiting on dp(1, 1)", state: "waiting" }],
            },
          ],
        },
        {
          title: "dp(1, 1): 2 new songs",
          body:
            "One song is down and one is used. New choices: `3 - 1 = 2`. Replay choices: `max(1 - 1, 0) = 0` - the only used song was just played, and with `k = 1` it cannot repeat yet.\n\nSo this state is `2 · dp(2, 2)`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "new songs available", left: "n − unique", op: "=", right: "3 − 1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "replay factor", value: "max(1 − 1, 0) = 0", state: "muted" },
                { name: "calls", value: "2 · dp(2, 2) + 0 · dp(2, 1)" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp(1, 1)", args: "waiting on dp(2, 2)", state: "waiting" },
                { name: "dp(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dp(2, 2): new-song branch",
          body:
            "Two songs down, two used. New choices: `3 - 2 = 1` - only song 2 is left - so the first branch is `1 · dp(3, 3)`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "new songs available", left: "n − unique", op: "=", right: "3 − 2", result: "1" },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp(2, 2)", args: "1 · dp(3, 3) + ...", state: "active" },
                { name: "dp(1, 1)", args: "waiting", state: "waiting" },
                { name: "dp(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "dp(2, 2): replay branch",
          body:
            "Replay choices: `max(2 - 1, 0) = 1`. Of the two used songs, the most recent one is blocked, so exactly one may be repeated. The second branch is `1 · dp(3, 2)`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "replays allowed", left: "max(unique − k, 0)", op: "=", right: "max(2 − 1, 0)", result: "1" },
            {
              kind: "vars",
              items: [
                { name: "new branch", value: "1 · dp(3, 3)" },
                { name: "replay branch", value: "1 · dp(3, 2)", state: "active" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dp(2, 2)", args: "waiting on dp(3, 3) and dp(3, 2)", state: "waiting" },
                { name: "dp(1, 1)", args: "waiting", state: "waiting" },
                { name: "dp(0, 0)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Base case dp(3, 3) = 1",
          body:
            "`played == goal` - the playlist is full. The return is `1 if unique == n else 0`: here 3 == 3, so the new-song branch contributes 1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "played", value: "3 = goal" }, { name: "unique", value: "3 = n" }] },
            { kind: "calc", label: "dp(3, 3)", left: "1 if 3 == 3", op: "else", right: "0", result: "1", verdict: "match" },
          ],
        },
        {
          title: "Base case dp(3, 2) = 0",
          body:
            "The replay branch also reaches `goal` songs - but only 2 distinct songs were used, so one song never played. `2 == 3` is false and the base case returns 0.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "vars", items: [{ name: "played", value: "3 = goal" }, { name: "unique", value: "2 ≠ 3", state: "muted" }] },
            { kind: "calc", label: "dp(3, 2)", left: "1 if 2 == 3", op: "else", right: "0", result: "0" },
          ],
        },
        {
          title: "dp(2, 2) = 1·1 + 1·0 = 1",
          body:
            "Both children returned: 1 from `dp(3, 3)` and 0 from `dp(3, 2)`. Sum the branches and store the result - the next time `(2, 2)` is asked, the memo answers instantly.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "1·1 + 1·0", op: "=", right: "dp(2, 2)", result: "1" },
            { kind: "hash", label: "memo", entries: [{ key: "(3,3)", value: "1" }, { key: "(3,2)", value: "0" }, { key: "(2,2)", value: "1", state: "new" }] },
          ],
        },
        {
          title: "dp(1, 1) = 2·1 = 2",
          body:
            "`dp(1, 1)` had only the new-song branch `2 · dp(2, 2)` (replay was 0), so it returns `2 · 1 = 2` and memoizes it.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "2·1", op: "=", right: "dp(1, 1)", result: "2" },
            { kind: "hash", label: "memo", entries: [{ key: "(3,3)", value: "1" }, { key: "(3,2)", value: "0" }, { key: "(2,2)", value: "1" }, { key: "(1,1)", value: "2", state: "new" }] },
          ],
        },
        {
          title: "dp(0, 0) = 3·2 = 6",
          body:
            "The root combines its 3 new-song choices with the 2 completions below: `3 · 2 = 6`. Every state was solved once - at most `goal · n` of them.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "3·2", op: "=", right: "dp(0, 0)", result: "6" },
            { kind: "hash", label: "memo", entries: [{ key: "(3,3)", value: "1" }, { key: "(3,2)", value: "0" }, { key: "(2,2)", value: "1" }, { key: "(1,1)", value: "2" }, { key: "(0,0)", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Return dp(0, 0) = 6",
          body: "The initial call returns the memoized root value: 6 valid playlists.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [{ kind: "answer", label: "return", value: "6", sub: "O(goal · n) time · O(goal · n) space" }],
        },
      ],
    },
    {
      id: "bottom-up-dp",
      name: "Bottom-up DP table",
      tagline: "Fill dp[unique][played] column by column: add a new song from the row above, or replay one from the same row.",
      time: "O(goal · n)",
      space: "O(goal · n)",
      pseudocode: [
        "dp = (n+1) × (goal+1) table of zeros",
        "dp[0][0] = 1",
        "for unique in 1..n:",
        "    for played in unique..goal:",
        "        dp[unique][played] = dp[unique-1][played-1] * (n - unique + 1)",
        "        dp[unique][played] += dp[unique][played-1] * max(unique - k, 0)",
        "        dp[unique][played] %= MOD",
        "return dp[n][goal]",
      ],
      code: `def num_music_playlists(n, goal, k):
    MOD = 10**9 + 7
    dp = [[0] * (goal + 1) for _ in range(n + 1)]
    dp[0][0] = 1
    for unique in range(1, n + 1):
        for played in range(unique, goal + 1):
            dp[unique][played] = dp[unique - 1][played - 1] * (n - unique + 1)
            dp[unique][played] += dp[unique][played - 1] * max(unique - k, 0)
            dp[unique][played] %= MOD
    return dp[n][goal]`,
      steps: [
        {
          title: "Rows are distinct songs, columns are length",
          body:
            "`dp[unique][played]` = playlists of `played` songs using exactly `unique` distinct ones. The last song was either new - `n - unique + 1` choices, coming from `dp[unique-1][played-1]` - or a replay - `max(unique - k, 0)` choices, coming from `dp[unique][played-1]`.\n\nThe base: the empty playlist, `dp[0][0] = 1`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["u \\ p", "0", "1", "2", "3"],
                ["0", "1", "0", "0", "0"],
                ["1", "·", "·", "·", "·"],
                ["2", "·", "·", "·", "·"],
                ["3", "·", "·", "·", "·"],
              ],
              states: { "1,1": "found" },
              caption: "dp[unique][played] - bottom right is the answer",
            },
          ],
        },
        {
          title: "u = 1, p = 1: the first song",
          body:
            "New-song term: `dp[0][0] · (3 - 1 + 1) = 1 · 3 = 3`. Replay term: `dp[1][0] · max(1 - 1, 0) = 0 · 0 = 0`.\n\nTotal 3 - the three one-song playlists [0], [1], [2].",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "new song", left: "dp[0][0] · (3 − 1 + 1)", op: "=", right: "1 · 3", result: "3" },
            { kind: "calc", label: "replay", left: "dp[1][0] · max(1 − 1, 0)", op: "=", right: "0 · 0", result: "0" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["u \\ p", "0", "1", "2", "3"],
                ["0", "1", "0", "0", "0"],
                ["1", "0", "3", "·", "·"],
                ["2", "·", "·", "·", "·"],
                ["3", "·", "·", "·", "·"],
              ],
              states: { "2,2": "active", "1,1": "compare", "2,1": "compare" },
              caption: "dp[1][1] = 3 + 0 = 3",
            },
          ],
        },
        {
          title: "u = 1, p = 2: no repeat allowed",
          body:
            "New-song term: `dp[0][1] · 3 = 0 · 3 = 0` - one song can never have used 0 distinct songs. Replay term: `dp[1][1] · max(1 - 1, 0) = 3 · 0 = 0` - with `k = 1` the only song cannot repeat yet.\n\nSo `dp[1][2] = 0`, and `dp[1][3]` is 0 the same way.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "new song", left: "dp[0][1] · 3", op: "=", right: "0 · 3", result: "0" },
            { kind: "calc", label: "replay", left: "dp[1][1] · max(1 − 1, 0)", op: "=", right: "3 · 0", result: "0" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["u \\ p", "0", "1", "2", "3"],
                ["0", "1", "0", "0", "0"],
                ["1", "0", "3", "0", "0"],
                ["2", "·", "·", "·", "·"],
                ["3", "·", "·", "·", "·"],
              ],
              states: { "2,3": "active", "1,2": "compare", "2,2": "compare" },
              caption: "row 1 is done: 0, 3, 0, 0",
            },
          ],
        },
        {
          title: "u = 2, p = 2: two different songs",
          body:
            "New-song term: `dp[1][1] · (3 - 2 + 1) = 3 · 2 = 6`. Replay term: `dp[2][1] · max(2 - 1, 0) = 0 · 1 = 0` - two distinct songs cannot fit in one slot.\n\n`dp[2][2] = 6`: the 3 · 2 ordered pairs of different songs.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "new song", left: "dp[1][1] · (3 − 2 + 1)", op: "=", right: "3 · 2", result: "6" },
            { kind: "calc", label: "replay", left: "dp[2][1] · max(2 − 1, 0)", op: "=", right: "0 · 1", result: "0" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["u \\ p", "0", "1", "2", "3"],
                ["0", "1", "0", "0", "0"],
                ["1", "0", "3", "0", "0"],
                ["2", "0", "0", "6", "·"],
                ["3", "·", "·", "·", "·"],
              ],
              states: { "3,3": "active", "2,2": "compare", "3,2": "compare" },
              caption: "dp[2][2] = 6 + 0 = 6",
            },
          ],
        },
        {
          title: "u = 2, p = 3: the replay pays",
          body:
            "New-song term: `dp[1][2] · 2 = 0 · 2 = 0`. Replay term: `dp[2][2] · max(2 - 1, 0) = 6 · 1 = 6` - each two-song playlist can repeat its older song.\n\n`dp[2][3] = 6`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "new song", left: "dp[1][2] · 2", op: "=", right: "0 · 2", result: "0" },
            { kind: "calc", label: "replay", left: "dp[2][2] · max(2 − 1, 0)", op: "=", right: "6 · 1", result: "6" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["u \\ p", "0", "1", "2", "3"],
                ["0", "1", "0", "0", "0"],
                ["1", "0", "3", "0", "0"],
                ["2", "0", "0", "6", "6"],
                ["3", "·", "·", "·", "·"],
              ],
              states: { "3,4": "active", "3,3": "compare" },
              caption: "row 2 is done: 0, 0, 6, 6",
            },
          ],
        },
        {
          title: "u = 3, p = 3: every song once",
          body:
            "New-song term: `dp[2][2] · (3 - 3 + 1) = 6 · 1 = 6`. Replay term: `dp[3][2] · max(3 - 1, 0) = 0 · 2 = 0` - 3 distinct songs need at least 3 slots.\n\n`dp[3][3] = 6` - every permutation of the three songs.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "new song", left: "dp[2][2] · (3 − 3 + 1)", op: "=", right: "6 · 1", result: "6" },
            { kind: "calc", label: "replay", left: "dp[3][2] · max(3 − 1, 0)", op: "=", right: "0 · 2", result: "0" },
            {
              kind: "matrix",
              label: "dp",
              rows: [
                ["u \\ p", "0", "1", "2", "3"],
                ["0", "1", "0", "0", "0"],
                ["1", "0", "3", "0", "0"],
                ["2", "0", "0", "6", "6"],
                ["3", "0", "0", "0", "6"],
              ],
              states: { "4,4": "active", "3,3": "compare", "4,3": "compare" },
              caption: "the answer cell dp[3][3] = 6",
            },
          ],
        },
        {
          title: "Return dp[3][3] = 6",
          body:
            "The bottom-right cell is the answer. Every cell is filled once from its top and left neighbours - O(goal · n) time, and only two rows would be needed if we rolled the table.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "dp (final)",
              rows: [
                ["u \\ p", "0", "1", "2", "3"],
                ["0", "1", "0", "0", "0"],
                ["1", "0", "3", "0", "0"],
                ["2", "0", "0", "6", "6"],
                ["3", "0", "0", "0", "6"],
              ],
              states: { "4,4": "found" },
            },
            { kind: "answer", label: "return", value: "6", sub: "O(goal · n) time · O(goal · n) space" },
          ],
        },
      ],
    },
  ],
};
