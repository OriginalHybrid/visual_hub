import type { Lesson } from "../../lib/types";

export const getWatchedVideosByYourFriends: Lesson = {
  question: 1311,
  statement:
    "There are `n` people with ids `0` to `n-1`. `watchedVideos[i]` lists the videos person `i` watched and `friends[i]` lists the people `i` is friends with. Starting from person `id`, return the videos watched by friends exactly `level` friendship-steps away, ordered by how many of them watched each video (ascending), with ties broken by video name.",
  example: {
    input:
      'watchedVideos = [["A","B"],["C"],["B","C"],["D"]], friends = [[1,2],[0,3],[0,3],[1,2]], id = 0, level = 1',
    output: '["B","C"]',
    explanation:
      "The friends 1 step from person 0 are 1 and 2. They watched C, B and C - so B appears once, C twice, and B sorts first.",
  },
  tags: ["Breadth-First Search", "Graph", "Hash Table", "Sorting"],
  approaches: [
    {
      id: "bfs-distances",
      name: "BFS with distances",
      tagline: "Map every person's distance with a full BFS, then keep the level and count videos.",
      time: "O(V + E + v log v)",
      space: "O(V + v)",
      pseudocode: [
        "dist = {id: 0}; queue = [id]",
        "while queue:",
        "    person = queue.pop(0)",
        "    for friend in friends[person]:",
        "        if friend not in dist:",
        "            dist[friend] = dist[person] + 1",
        "            queue.append(friend)",
        "count = {}",
        "for person in dist:",
        "    if dist[person] == level:",
        "        for video in watchedVideos[person]:",
        "            count[video] = count.get(video, 0) + 1",
        "return sorted(count, key=lambda v: (count[v], v))",
      ],
      code: `def watched_videos_by_friends(watchedVideos, friends, id, level):
    dist = {id: 0}
    queue = [id]
    while queue:
        person = queue.pop(0)
        for friend in friends[person]:
            if friend not in dist:
                dist[friend] = dist[person] + 1
                queue.append(friend)
    count = {}
    for person in dist:
        if dist[person] == level:
            for video in watchedVideos[person]:
                count[video] = count.get(video, 0) + 1
    return sorted(count, key=lambda v: (count[v], v))`,
      steps: [
        {
          title: "Start BFS from person 0",
          body:
            "`id = 0` is the source. `dist` maps each reached person to their number of friendship steps - person 0 is 0 steps from themselves - and `queue` holds who to expand next.\n\nBFS expands in order of distance, so the first time a person is reached is always their shortest path.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "friends",
              values: ["[1, 2]", "[0, 3]", "[0, 3]", "[1, 2]"],
              indexLabels: [0, 1, 2, 3],
              caption: "friends[i] = who person i knows",
            },
            { kind: "hash", label: "dist", entries: [{ key: "0", value: "0", state: "new" }] },
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[0]" },
                { name: "level", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pop 0 → discover 1 and 2",
          body:
            "Person 0 leaves the queue. Their friends are 1 and 2, and neither is in `dist` yet, so both are one step further: `dist[1] = dist[2] = 0 + 1 = 1`.\n\nBoth are appended to the queue.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "people",
              values: [0, 1, 2, 3],
              states: { 0: "visited", 1: "active", 2: "active" },
              pointers: [{ name: "expanded", index: 0 }],
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1", state: "new" },
                { key: "2", value: "1", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[1, 2]" }] },
          ],
        },
        {
          title: "Pop 1 → discover 3",
          body:
            "Person 1's friends are 0 and 3. 0 is already in `dist` - revisiting it would only produce a longer path - but 3 is new: `dist[3] = dist[1] + 1 = 2`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "people",
              values: [0, 1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "expanded", index: 1 }],
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "2", state: "new" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[2, 3]" }] },
          ],
        },
        {
          title: "Pop 2 and 3 → nothing new",
          body:
            "Person 2's friends (0, 3) and person 3's friends (1, 2) are all already reached, so no distance changes. The queue empties and BFS is done.\n\nFinal distances: 0 → 0, 1 → 1, 2 → 1, 3 → 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "people",
              values: [0, 1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "0", value: "0" },
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "queue", value: "[]", state: "muted" }] },
          ],
        },
        {
          title: "Keep only distance == level",
          body:
            "`level = 1`, so filter `dist` down to people exactly 1 step away: persons 1 and 2. Person 0 is the source (0 steps) and person 3 is 2 steps away - both are excluded.\n\nA plain loop over `dist` does the filter.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "people",
              values: [0, 1, 2, 3],
              states: { 0: "out", 1: "found", 2: "found", 3: "out" },
            },
            {
              kind: "hash",
              label: "dist",
              entries: [
                { key: "0", value: "0", state: "muted" },
                { key: "1", value: "1", state: "found" },
                { key: "2", value: "1", state: "found" },
                { key: "3", value: "2", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "level", value: "1" }] },
          ],
        },
        {
          title: "Tally the videos they watched",
          body:
            "Person 1 watched `C`; person 2 watched `B` and `C`. Counting each video once per watcher gives `count = {B: 1, C: 2}`.\n\n`count.get(video, 0) + 1` creates the entry on first sight and increments it afterwards.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "watchedVideos",
              entries: [
                { key: "1", value: "C", state: "active" },
                { key: "2", value: "B, C", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "B", value: "1", state: "new" },
                { key: "C", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Sort by (count, name)",
          body:
            "The key `(count[v], v)` sorts by number of watchers first and by name on ties: `(1, 'B')` comes before `(2, 'C')`, so B is listed before C.\n\nReturn `['B', 'C']` - here `v` is the number of distinct videos, which is what the `v log v` term in the complexity pays for.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "key(B)", value: "(1, 'B')" },
                { name: "key(C)", value: "(2, 'C')" },
              ],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "B", value: "1", state: "found" },
                { key: "C", value: "2", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: '["B", "C"]', sub: "B watched once, C twice" },
          ],
        },
      ],
    },
    {
      id: "level-frontier",
      name: "Level-by-level frontier",
      tagline: "Stop at the target level: expand a frontier list exactly level times, then tally only that frontier.",
      time: "O(V + E + v log v)",
      space: "O(V + v)",
      pseudocode: [
        "visited = {id}; frontier = [id]",
        "repeat level times:",
        "    next_frontier = []",
        "    for person in frontier:",
        "        for friend in friends[person]:",
        "            if friend not in visited:",
        "                visited.add(friend)",
        "                next_frontier.append(friend)",
        "    frontier = next_frontier",
        "count = {}",
        "for person in frontier:",
        "    for video in watchedVideos[person]:",
        "        count[video] = count.get(video, 0) + 1",
        "return sorted(count, key=lambda v: (count[v], v))",
      ],
      code: `def watched_videos_by_friends(watchedVideos, friends, id, level):
    visited = {id}
    frontier = [id]
    for _ in range(level):
        next_frontier = []
        for person in frontier:
            for friend in friends[person]:
                if friend not in visited:
                    visited.add(friend)
                    next_frontier.append(friend)
        frontier = next_frontier
    count = {}
    for person in frontier:
        for video in watchedVideos[person]:
            count[video] = count.get(video, 0) + 1
    return sorted(count, key=lambda v: (count[v], v))`,
      steps: [
        {
          title: "Expand exactly level rounds",
          body:
            "Instead of mapping every distance, keep a `frontier`: the people exactly `d` steps away, starting with `[id]` at d = 0. Each round expands the whole frontier once, so after `level` rounds it holds exactly the friends we want.\n\n`visited` stops us from ever walking back to someone already seen.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "friends",
              values: ["[1, 2]", "[0, 3]", "[0, 3]", "[1, 2]"],
              indexLabels: [0, 1, 2, 3],
            },
            {
              kind: "vars",
              items: [
                { name: "frontier", value: "[0]" },
                { name: "visited", value: "{0}" },
                { name: "level", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Round 1: 1 and 2 are unseen",
          body:
            "For the only person in the frontier, 0, check each friend: 1 and 2. Neither is in `visited`, so each one is a new discovery for this round.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "people",
              values: [0, 1, 2, 3],
              states: { 0: "visited", 1: "active", 2: "active" },
              pointers: [{ name: "frontier", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "friend", value: "1, 2" },
                { name: "visited", value: "{0}" },
              ],
            },
          ],
        },
        {
          title: "Add them → next_frontier = [1, 2]",
          body:
            "Both are marked visited and appended to `next_frontier`; at the end of the round `frontier = next_frontier = [1, 2]`.\n\nPerson 3 is still unknown - it can only be reached through 1 or 2, which is exactly one more round.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "people",
              values: [0, 1, 2, 3],
              states: { 0: "visited", 1: "found", 2: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "frontier", value: "[1, 2]" },
                { name: "visited", value: "{0, 1, 2}" },
                { name: "next round", value: "would reach 3", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "level = 1 → stop here",
          body:
            "The loop runs exactly `level` times, so one round is all: `frontier = [1, 2]` is the level-1 friend set - no filtering needed, nobody else was ever in it.\n\nWith `level = 2` one more round would expand [1, 2] and reach only person 3.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "people",
              values: [0, 1, 2, 3],
              states: { 0: "visited", 1: "found", 2: "found", 3: "out" },
            },
            { kind: "vars", items: [{ name: "frontier", value: "[1, 2]" }] },
          ],
        },
        {
          title: "Count the frontier's videos",
          body:
            "Same tally as before: C from person 1, B and C from person 2 → `{B: 1, C: 2}`.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "watchedVideos",
              entries: [
                { key: "1", value: "C", state: "active" },
                { key: "2", value: "B, C", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "B", value: "1", state: "new" },
                { key: "C", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Sort and return",
          body:
            "Sorting the keys by `(count[v], v)` puts B (1 watcher) before C (2 watchers): `['B', 'C']`.\n\nThe work is the same as the first approach, but only the nodes up to `level` are ever touched.",
          pseudoLine: 14,
          codeLine: 16,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "key(B)", value: "(1, 'B')" },
                { name: "key(C)", value: "(2, 'C')" },
              ],
            },
            { kind: "answer", label: "return", value: '["B", "C"]', sub: "frontier only, nothing filtered" },
          ],
        },
      ],
    },
    {
      id: "set-frontier-counter",
      name: "Set frontier + Counter",
      tagline: "The reference solution: sets dedupe the frontier in one comprehension, Counter does the tally.",
      time: "O(V + E + v log v)",
      space: "O(V + v)",
      pseudocode: [
        "frontier, visited = {id}, {id}",
        "repeat level times:",
        "    frontier = {f for person in frontier for f in friends[person] if f not in visited}",
        "    visited |= frontier",
        "count = Counter(v for person in frontier for v in watchedVideos[person])",
        "return sorted(count, key=lambda v: (count[v], v))",
      ],
      code: `from collections import Counter
def watched_videos_by_friends(watchedVideos, friends, id, level):
    frontier, visited = {id}, {id}
    for _ in range(level):
        frontier = {f for person in frontier for f in friends[person] if f not in visited}
        visited |= frontier
    count = Counter(v for person in frontier for v in watchedVideos[person])
    return sorted(count, key=lambda v: (count[v], v))`,
      steps: [
        {
          title: "Sets do the bookkeeping",
          body:
            "`frontier` and `visited` become sets. A set removes duplicates automatically - if two people at the same level know the same friend, that friend appears once.\n\nStart: `frontier = {0}`, `visited = {0}`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "people",
              values: [0, 1, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "frontier", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "frontier", value: "{0}" },
                { name: "visited", value: "{0}" },
              ],
            },
          ],
        },
        {
          title: "The round is one comprehension",
          body:
            "`{f for person in frontier for f in friends[person] if f not in visited}` reads: for each person in the frontier, for each of their friends, keep it only if unseen. From `{0}` that is `{1, 2}`.\n\nThe list version needed an append and a visited check per friend - same work, one expression.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "people",
              values: [0, 1, 2, 3],
              states: { 0: "visited", 1: "active", 2: "active" },
              pointers: [{ name: "frontier", index: 0 }],
            },
            { kind: "vars", items: [{ name: "new frontier", value: "{1, 2}" }] },
          ],
        },
        {
          title: "Mark the round as visited",
          body:
            "`visited |= frontier` unions the new frontier into the visited set → `{0, 1, 2}`. Without it, the next round could walk back to 0 and rediscover 1 and 2.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "people",
              values: [0, 1, 2, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "vars", items: [{ name: "visited", value: "{0, 1, 2}" }] },
          ],
        },
        {
          title: "level = 1 → the loop ends",
          body:
            "The `for` runs exactly `level` times, so one round was all. `frontier = {1, 2}` is the answer set of people.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "people",
              values: [0, 1, 2, 3],
              states: { 0: "visited", 1: "found", 2: "found", 3: "out" },
            },
            { kind: "vars", items: [{ name: "frontier", value: "{1, 2}" }] },
          ],
        },
        {
          title: "Counter tallies in one line",
          body:
            "Flatten the frontier's videos - C, B, C - and let `Counter` count them: `Counter({'C': 2, 'B': 1})`. The same dictionary work as the manual loop, already written for you.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "watchedVideos",
              entries: [
                { key: "1", value: "C", state: "active" },
                { key: "2", value: "B, C", state: "active" },
              ],
            },
            {
              kind: "hash",
              label: "Counter",
              entries: [
                { key: "C", value: "2", state: "new" },
                { key: "B", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Sorted by (count, name) → B, C",
          body:
            "`sorted` over the Counter yields its keys ordered by `(count[v], v)`: B has 1 watcher, C has 2 → `['B', 'C']`.\n\nThis is the reference solution - one BFS round per level, one Counter, one sort.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "key(B)", value: "(1, 'B')" },
                { name: "key(C)", value: "(2, 'C')" },
              ],
            },
            { kind: "answer", label: "return", value: '["B", "C"]', sub: "O(V + E + v log v) time · O(V + v) space" },
          ],
        },
      ],
    },
  ],
};
