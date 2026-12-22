import type { Lesson } from "../../lib/types";

export const closestRoom: Lesson = {
  question: 1847,
  statement:
    "There is a hotel with `n` rooms, each with a unique id and a size. Given `rooms[i] = [roomId_i, size_i]` and queries `[preferred_i, minSize_i]`, return for each query the id of the qualifying room (`size >= minSize_i`) closest to `preferred_i` - the smaller id on a tie - or `-1` when no room qualifies.",
  example: {
    input: "rooms = [[2,2],[1,2],[3,2]], queries = [[3,1],[3,3],[5,2]]",
    output: "[3,-1,3]",
    explanation:
      "Query [3,1]: all rooms qualify and 3 is closest to 3. Query [3,3]: no room has size ≥ 3. Query [5,2]: all qualify and 3 is closest to 5.",
  },
  tags: ["Array", "Binary Search", "Sorting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force scan",
      tagline: "For every query, check every room and keep the closest one that is big enough.",
      time: "O(n · k)",
      space: "O(1) extra",
      pseudocode: [
        "answer = []",
        "for pref, min_size in queries:",
        "    best, best_dist = -1, infinity",
        "    for room_id, size in rooms:",
        "        if size < min_size: continue",
        "        dist = |room_id - pref|",
        "        if dist < best_dist or (dist == best_dist and room_id < best):",
        "            best, best_dist = room_id, dist",
        "    answer.append(best)",
        "return answer",
      ],
      code: `def closest_room(rooms, queries):
    answer = []
    for pref, min_size in queries:
        best, best_dist = -1, float("inf")
        for room_id, size in rooms:
            if size < min_size:
                continue
            dist = abs(room_id - pref)
            if dist < best_dist or (dist == best_dist and room_id < best):
                best, best_dist = room_id, dist
        answer.append(best)
    return answer`,
      steps: [
        {
          title: "Query [3,1]: reset best",
          body:
            "Handle the queries one at a time. For `[3, 1]` we need a room of size at least 1, as close as possible to id 3.\n\nReset the running best: `best = -1` and `best_dist = ∞` - any real distance beats this placeholder.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "rooms",
              rows: [
                [2, 2],
                [1, 2],
                [3, 2],
              ],
              caption: "rooms[i] = [roomId, size]",
            },
            {
              kind: "vars",
              items: [
                { name: "pref", value: "3" },
                { name: "min_size", value: "1" },
                { name: "best", value: "−1", state: "muted" },
                { name: "best_dist", value: "∞" },
              ],
            },
          ],
        },
        {
          title: "All three rooms qualify",
          body:
            "Check the filter `size >= min_size` for every room: `2 >= 1`, `2 >= 1`, `2 >= 1`. None hits `continue`, so all three rooms are candidates.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "rooms",
              rows: [
                [2, 2],
                [1, 2],
                [3, 2],
              ],
              states: { "0,1": "active", "1,1": "active", "2,1": "active" },
              caption: "size column checked against min_size = 1",
            },
            { kind: "vars", items: [{ name: "candidates", value: "3", state: "new" }] },
          ],
        },
        {
          title: "Distances from 3",
          body:
            "For each candidate compute `|room_id - 3|`: room 2 gives 1, room 1 gives 2 and room 3 gives 0.\n\nNothing is chosen yet - these are just the numbers.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "rooms",
              rows: [
                [2, 2],
                [1, 2],
                [3, 2],
              ],
              states: { "0,0": "active", "1,0": "active", "2,0": "active" },
              caption: "id column: 2, 1, 3",
            },
            {
              kind: "hash",
              label: "dist = |id − 3|",
              entries: [
                { key: "room 2", value: "1" },
                { key: "room 1", value: "2" },
                { key: "room 3", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Room 3 wins",
          body:
            "The smallest distance is 0, from room 3, so `best = 3` and `best_dist = 0`.\n\nThe second half of the condition is the tie rule: when two rooms are equally close, `room_id < best` keeps the smaller id.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "rooms",
              rows: [
                [2, 2],
                [1, 2],
                [3, 2],
              ],
              states: { "2,0": "found", "2,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "3", state: "found" },
                { name: "best_dist", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Query [3,3]: reset best",
          body:
            "`answer` now holds `[3]`. The next query is `[3, 3]`: preferred id 3, but only rooms of size at least 3 qualify.\n\nReset `best = -1` and `best_dist = ∞`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "rooms",
              rows: [
                [2, 2],
                [1, 2],
                [3, 2],
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "pref", value: "3" },
                { name: "min_size", value: "3" },
                { name: "answer so far", value: "[3]" },
              ],
            },
          ],
        },
        {
          title: "No room is big enough",
          body:
            "Every room is size 2 and `2 < 3`, so each one hits `continue`. Zero candidates survive this query.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "rooms",
              rows: [
                [2, 2],
                [1, 2],
                [3, 2],
              ],
              states: {
                "0,0": "out",
                "0,1": "out",
                "1,0": "out",
                "1,1": "out",
                "2,0": "out",
                "2,1": "out",
              },
            },
            {
              kind: "vars",
              items: [
                { name: "candidates", value: "0", state: "muted" },
                { name: "best", value: "−1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Store −1 for [3,3]",
          body:
            "With no candidate the inner loop never touches `best`, so appending it stores −1: `answer = [3, -1]`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "answer",
              values: [3, -1],
              indexLabels: ["q0", "q1"],
              states: { 1: "muted" },
            },
            { kind: "vars", items: [{ name: "answer[1]", value: "−1", state: "muted" }] },
          ],
        },
        {
          title: "Query [5,2]: reset best",
          body:
            "Last query `[5, 2]`: every room has size 2 ≥ 2, so all three are candidates again. Reset the best first.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "rooms",
              rows: [
                [2, 2],
                [1, 2],
                [3, 2],
              ],
              states: { "0,1": "active", "1,1": "active", "2,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "pref", value: "5" },
                { name: "min_size", value: "2" },
                { name: "answer so far", value: "[3, -1]" },
              ],
            },
          ],
        },
        {
          title: "Distances from 5",
          body: "`|2 - 5| = 3`, `|1 - 5| = 4`, `|3 - 5| = 2`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "rooms",
              rows: [
                [2, 2],
                [1, 2],
                [3, 2],
              ],
              states: { "0,0": "active", "1,0": "active", "2,0": "active" },
            },
            {
              kind: "hash",
              label: "dist = |id − 5|",
              entries: [
                { key: "room 2", value: "3" },
                { key: "room 1", value: "4" },
                { key: "room 3", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Room 3 wins again",
          body: "The minimum distance is 2, from room 3, so `best = 3` and `best_dist = 2`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "rooms",
              rows: [
                [2, 2],
                [1, 2],
                [3, 2],
              ],
              states: { "2,0": "found", "2,1": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "3", state: "found" },
                { name: "best_dist", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return [3, −1, 3]",
          body:
            "The third query appends 3, so `answer = [3, -1, 3]` is returned.\n\nEvery query scanned every room - O(n·k). The next approach stops rescanning by sorting once.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "answer",
              values: [3, -1, 3],
              indexLabels: ["q0", "q1", "q2"],
              states: { 0: "found", 2: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[3, -1, 3]",
              sub: "one closest room per query",
            },
          ],
        },
      ],
    },
    {
      id: "offline-sorted-ids",
      name: "Offline sweep + sorted ids",
      tagline:
        "Sort queries by size threshold, add qualifying rooms once into a sorted id set, then binary search the nearest neighbour.",
      time: "O(n log n + k log k + k log n)",
      space: "O(n + k)",
      pseudocode: [
        "sort rooms by size, descending",
        "order = query indexes sorted by minSize, descending",
        "ids = sorted set of room ids (empty)",
        "answer, i = [-1] * k, 0",
        "for qi in order:",
        "    pref, min_size = queries[qi]",
        "    while rooms[i].size >= min_size: ids.add(rooms[i].id); i += 1",
        "    pos = first index in ids with id >= pref",
        "    best = id among ids[pos-1], ids[pos] closest to pref",
        "    answer[qi] = best",
        "return answer",
      ],
      code: `from sortedcontainers import SortedList

def closest_room(rooms, queries):
    rooms.sort(key=lambda r: r[1], reverse=True)
    order = sorted(range(len(queries)), key=lambda i: queries[i][1], reverse=True)
    ids = SortedList()
    answer, i = [-1] * len(queries), 0
    for qi in order:
        pref, min_size = queries[qi]
        while i < len(rooms) and rooms[i][1] >= min_size:
            ids.add(rooms[i][0])
            i += 1
        pos = ids.bisect_left(pref)
        best, best_dist = -1, float("inf")
        for j in (pos - 1, pos):
            if 0 <= j < len(ids) and abs(ids[j] - pref) < best_dist:
                best, best_dist = ids[j], abs(ids[j] - pref)
        answer[qi] = best
    return answer`,
      steps: [
        {
          title: "Sort both sides",
          body:
            "Sort rooms by size descending and queries by `minSize` descending, keeping each query's original index.\n\nAfter this, a query with a smaller threshold only *adds* rooms to the id set - nothing ever leaves it.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "rooms by size",
              rows: [
                [2, 2],
                [1, 2],
                [3, 2],
              ],
              caption: "all sizes are equal, so the order is unchanged",
            },
            {
              kind: "hash",
              label: "query order (minSize desc)",
              entries: [
                { key: "q1", value: "[3, 3]" },
                { key: "q2", value: "[5, 2]" },
                { key: "q0", value: "[3, 1]" },
              ],
            },
          ],
        },
        {
          title: "[3,3]: no room is added",
          body:
            "Start with the largest threshold. The `while` looks at the biggest remaining room: size 2 >= 3 is false, so no id is inserted.\n\n`ids` stays empty and `i` stays 0.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "rooms",
              rows: [
                [2, 2],
                [1, 2],
                [3, 2],
              ],
              states: { "0,1": "compare", "1,1": "muted", "2,1": "muted" },
            },
            { kind: "array", label: "ids (sorted)", values: [], caption: "empty so far" },
            {
              kind: "vars",
              items: [
                { name: "min_size", value: "3" },
                { name: "rooms[i].size", value: "2" },
                { name: "added?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "pos = bisect_left([], 3) = 0",
          body:
            "Binary search for 3 in an empty list lands at position 0 - where 3 would be inserted.\n\nWith length 0 there is no element at 0 and none before it: both candidate slots, `pos - 1 = -1` and `pos = 0`, are out of range.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "array", label: "ids (sorted)", values: [] },
            {
              kind: "vars",
              items: [
                { name: "pref", value: "3" },
                { name: "pos", value: "0", state: "new" },
                { name: "len(ids)", value: "0" },
              ],
            },
          ],
        },
        {
          title: "No neighbour → answer[1] = −1",
          body: "No neighbour can beat `best = -1`, so the query's slot stays −1.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "answer",
              values: [-1, -1, -1],
              indexLabels: ["q0", "q1", "q2"],
              states: { 1: "active" },
            },
            { kind: "vars", items: [{ name: "best", value: "−1", state: "muted" }] },
          ],
        },
        {
          title: "[5,2]: insert ids 2, 1, 3",
          body:
            "Now `[5, 2]`: every room has size 2 >= 2, so all ids enter the sorted set - 2 first, then 1 (which slides in front of 2), then 3.\n\n`ids = [1, 2, 3]` and all rooms are consumed (`i = 3`).",
          pseudoLine: 7,
          codeLine: 11,
          note: {
            kind: "tip",
            title: "Why SortedList",
            text: "A plain list with bisect.insort works too, but insertion shifts elements - O(n). SortedList (the sortedcontainers package) keeps order with O(log n) updates.",
          },
          visual: [
            {
              kind: "matrix",
              label: "rooms",
              rows: [
                [2, 2],
                [1, 2],
                [3, 2],
              ],
              states: { "0,1": "visited", "1,1": "visited", "2,1": "visited" },
            },
            {
              kind: "array",
              label: "ids (sorted)",
              values: [1, 2, 3],
              states: { 0: "active", 1: "active", 2: "active" },
              caption: "insertion order: 2 → 1 → 3",
            },
          ],
        },
        {
          title: "pos = bisect_left([1,2,3], 5) = 3",
          body:
            "5 is bigger than every stored id, so it would be inserted at the very end: `pos = 3`.\n\nThe right neighbour `ids[3]` does not exist - only `ids[2] = 3` is in range.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "array", label: "ids (sorted)", values: [1, 2, 3] },
            {
              kind: "vars",
              items: [
                { name: "pref", value: "5" },
                { name: "pos", value: "3", state: "new" },
                { name: "len(ids)", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Only neighbour 3: |3 − 5| = 2",
          body:
            "Compute the distance for the only valid neighbour. The bounds check `0 <= j < len(ids)` skips the right slot, which would be index 3.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "ids (sorted)",
              values: [1, 2, 3],
              states: { 2: "compare" },
              pointers: [{ name: "pos−1", index: 2 }],
            },
            { kind: "calc", label: "distance", left: "5", op: "−", right: "3", result: "2" },
            { kind: "vars", items: [{ name: "right neighbour", value: "none", state: "muted" }] },
          ],
        },
        {
          title: "answer[2] = 3",
          body: "With a single candidate it wins by default: `answer[2] = 3`.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "answer",
              values: [-1, -1, 3],
              indexLabels: ["q0", "q1", "q2"],
              states: { 2: "found" },
            },
            {
              kind: "array",
              label: "ids (sorted)",
              values: [1, 2, 3],
              states: { 2: "found" },
            },
          ],
        },
        {
          title: "[3,1]: nothing new, pos = 2",
          body:
            "Last query `[3, 1]`: every room was already added, so the `while` is skipped and `ids` stays `[1, 2, 3]`.\n\n`bisect_left([1, 2, 3], 3)` = 2 - 3 sits exactly at index 2.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "ids (sorted)",
              values: [1, 2, 3],
              states: { 2: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "pref", value: "3" },
                { name: "min_size", value: "1" },
                { name: "pos", value: "2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Neighbours 2 and 3: distances 1 and 0",
          body:
            "The two candidates are `ids[1] = 2` on the left and `ids[2] = 3` on the right.\n\nDistances: `|2 - 3| = 1` and `|3 - 3| = 0`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "ids (sorted)",
              values: [1, 2, 3],
              states: { 1: "compare", 2: "compare" },
              pointers: [
                { name: "pos−1", index: 1 },
                { name: "pos", index: 2 },
              ],
            },
            {
              kind: "hash",
              label: "distance to 3",
              entries: [
                { key: "ids[1] = 2", value: "1" },
                { key: "ids[2] = 3", value: "0", state: "found" },
              ],
            },
          ],
        },
        {
          title: "0 < 1 → answer[0] = 3",
          body:
            "0 is smaller, so `answer[0] = 3`. The final array is `[3, -1, 3]`.\n\nEach room enters the id set once and each query does one binary search - O(n log n + k log k + k log n).",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "answer",
              values: [3, -1, 3],
              indexLabels: ["q0", "q1", "q2"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[3, -1, 3]",
              sub: "q0 → 3 · q1 → none · q2 → 3",
            },
          ],
        },
      ],
    },
  ],
};
