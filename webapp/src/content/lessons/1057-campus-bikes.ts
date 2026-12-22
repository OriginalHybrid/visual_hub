import type { Lesson } from "../../lib/types";

export const campusBikes: Lesson = {
  question: 1057,
  statement:
    "On a campus there are `n` workers and `m` bikes (`n ≤ m`), each at a distinct point. Repeatedly take the closest available (worker, bike) pair by Manhattan distance - ties go to the smallest worker index, then the smallest bike index - and assign that bike to that worker. Return `answer`, where `answer[i]` is the bike assigned to worker `i`.",
  example: {
    input: "workers = [[0,0],[2,1]], bikes = [[1,2],[3,3]]",
    output: "[1, 0]",
    explanation: "Worker 1 is closest to bike 0 (distance 2), so worker 0 ends up with bike 1 (distance 6).",
  },
  tags: ["Array", "Greedy", "Sorting", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "sort-all-pairs",
      name: "Sort all pairs",
      tagline: "Measure every worker-bike pair, sort them, and match greedily whenever both sides are free.",
      time: "O(w · b log(w · b))",
      space: "O(w · b)",
      pseudocode: [
        "pairs = []",
        "for i, (wx, wy) in enumerate(workers):",
        "    for j, (bx, by) in enumerate(bikes):",
        "        d = |wx - bx| + |wy - by|",
        "        pairs.append((d, i, j))",
        "pairs.sort()",
        "result, taken = [-1] * n, set()",
        "for d, i, j in pairs:",
        "    if result[i] == -1 and j not in taken:",
        "        result[i] = j",
        "        taken.add(j)",
        "return result",
      ],
      code: `def assign_bikes(workers, bikes):
    pairs = []
    for i, (wx, wy) in enumerate(workers):
        for j, (bx, by) in enumerate(bikes):
            d = abs(wx - bx) + abs(wy - by)
            pairs.append((d, i, j))
    pairs.sort()
    result = [-1] * len(workers)
    taken = set()
    for d, i, j in pairs:
        if result[i] == -1 and j not in taken:
            result[i] = j
            taken.add(j)
    return result`,
      steps: [
        {
          title: "Measure every worker-bike pair",
          body:
            "The nested loops visit all `w × b = 4` pairs and store `(distance, worker, bike)`. The matrix collects the distances - row = worker, column = bike.\n\nOne distance by hand: worker 0 at (0, 0) and bike 0 at (1, 2) → `|0 − 1| + |0 − 2| = 1 + 2 = 3`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "distance[worker][bike]",
              rows: [
                [3, 6],
                [2, 3],
              ],
              states: { "0,0": "active" },
              caption: "row = worker · column = bike",
            },
            {
              kind: "vars",
              items: [
                { name: "worker 0", value: "(0, 0)" },
                { name: "worker 1", value: "(2, 1)" },
                { name: "bike 0", value: "(1, 2)" },
                { name: "bike 1", value: "(3, 3)" },
              ],
            },
            { kind: "calc", label: "worker 0 → bike 0", left: "|0 − 1|", op: "+", right: "|0 − 2|", result: "3" },
          ],
        },
        {
          title: "Sort by (distance, worker, bike)",
          body:
            "`pairs.sort()` orders the tuples lexicographically: shortest distance first, and equal distances by worker index, then bike index. That order is exactly the tie-breaking rule of the problem.\n\nWorker 0 comes before worker 1 at distance 3, and nothing is assigned yet.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "pairs after sort",
              values: ["(2, 1, 0)", "(3, 0, 0)", "(3, 1, 1)", "(6, 0, 1)"],
              states: { 0: "active" },
              caption: "distance first · then worker · then bike",
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[-1, -1]" },
                { name: "taken", value: "∅" },
              ],
            },
          ],
        },
        {
          title: "Closest pair: worker 1 → bike 0",
          body:
            "The first tuple has distance 2: worker 1 and bike 0. Worker 1 has no bike yet and bike 0 is free, so the pair is locked in.\n\n`result[1] = 0` and bike 0 is marked as taken.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "distance[worker][bike]",
              rows: [
                [3, 6],
                [2, 3],
              ],
              states: { "1,0": "found" },
              caption: "distance 2 is the smallest",
            },
            {
              kind: "vars",
              items: [
                { name: "pair", value: "(2, 1, 0)" },
                { name: "result", value: "[-1, 0]", state: "new" },
                { name: "taken", value: "{0}" },
              ],
            },
          ],
        },
        {
          title: "Next (3, 0, 0): bike 0 already taken",
          body:
            "Distance 3 ties with `(3, 1, 1)`, but the sort puts worker 0 first. Bike 0 belongs to worker 1 already, so this pair is skipped - no assignment, no removal.\n\nThe check `j not in taken` fails before `result[0]` is touched.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "distance[worker][bike]",
              rows: [
                [3, 6],
                [2, 3],
              ],
              states: { "0,0": "compare", "1,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "pair", value: "(3, 0, 0)" },
                { name: "bike 0 taken", value: "yes", state: "muted" },
                { name: "action", value: "skip" },
              ],
            },
          ],
        },
        {
          title: "Next (3, 1, 1): worker 1 is busy",
          body:
            "Worker 1 already owns bike 0, so `result[1] == -1` is false and this pair is skipped too.\n\nA worker gets exactly one bike - once assigned, all their remaining pairs are useless.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "distance[worker][bike]",
              rows: [
                [3, 6],
                [2, 3],
              ],
              states: { "1,1": "compare", "1,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "pair", value: "(3, 1, 1)" },
                { name: "worker 1 assigned", value: "yes", state: "muted" },
                { name: "action", value: "skip" },
              ],
            },
          ],
        },
        {
          title: "Last pair: worker 0 → bike 1",
          body:
            "The only pair left is `(6, 0, 1)`. Worker 0 is still free and bike 1 was never taken, so `result[0] = 1`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "distance[worker][bike]",
              rows: [
                [3, 6],
                [2, 3],
              ],
              states: { "0,1": "found", "1,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "pair", value: "(6, 0, 1)" },
                { name: "result", value: "[1, 0]", state: "found" },
                { name: "taken", value: "{0, 1}" },
              ],
            },
          ],
        },
        {
          title: "Return [1, 0]",
          body:
            "Every worker has a bike, so the loop ends and `result` is returned.\n\nSorting dominates the cost: `w · b` pairs, each comparison cheap.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "[1, 0]", sub: "worker 0 → bike 1 · worker 1 → bike 0" }],
        },
      ],
    },
    {
      id: "per-worker-heap",
      name: "Per-worker heap",
      tagline: "Keep one candidate per worker in a min-heap and only reveal a worker's next bike when needed.",
      time: "O(w · b log(w · b))",
      space: "O(w · b)",
      pseudocode: [
        "for each worker: build (distance, worker, bike) list",
        "sort each list descending - worst first",
        "heap = one entry per worker: its best option",
        "while some worker has no bike:",
        "    pop the smallest (d, worker, bike) from the heap",
        "    if that bike is already taken:",
        "        push the worker's next option instead",
        "    else:",
        "        assign the bike to the worker",
        "return result",
      ],
      code: `import heapq

def assign_bikes(workers, bikes):
    heap, rest = [], []
    for i, (wx, wy) in enumerate(workers):
        options = sorted(((abs(wx - bx) + abs(wy - by), i, j)
                          for j, (bx, by) in enumerate(bikes)), reverse=True)
        rest.append(options)
        heapq.heappush(heap, options.pop())

    result, taken = [-1] * len(workers), set()
    while len(taken) < len(workers):
        _, i, j = heapq.heappop(heap)
        if j in taken:
            heapq.heappush(heap, rest[i].pop())
        else:
            result[i] = j
            taken.add(j)
    return result`,
      steps: [
        {
          title: "Each worker's options, worst first",
          body:
            "For every worker we build all `(distance, worker, bike)` triples and sort them descending. The worst option sits at the end, so `options.pop()` hands back the best remaining one in O(1).\n\nWorker 0: (6, 0, 1) then (3, 0, 0). Worker 1: (3, 1, 1) then (2, 1, 0).",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "worker 0 options (worst → best)",
              values: ["(6, 0, 1)", "(3, 0, 0)"],
            },
            {
              kind: "array",
              label: "worker 1 options (worst → best)",
              values: ["(3, 1, 1)", "(2, 1, 0)"],
            },
          ],
        },
        {
          title: "Seed the heap with each worker's best",
          body:
            "Push one candidate per worker into a min-heap: `(3, 0, 0)` for worker 0 and `(2, 1, 0)` for worker 1. The heap always compares the current best of every unassigned worker.\n\nShown smallest first.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "heap",
              values: ["(2, 1, 0)", "(3, 0, 0)"],
              states: { 0: "active" },
              caption: "min-heap · one entry per worker",
            },
            { kind: "vars", items: [{ name: "heap size", value: "2" }] },
          ],
        },
        {
          title: "Pop the smallest: (2, 1, 0)",
          body:
            "The heap returns its minimum: distance 2, worker 1, bike 0. This is the globally closest pair among the candidates, exactly what the greedy rule wants.\n\nAfter the pop only worker 0's candidate remains.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            { kind: "array", label: "heap after pop", values: ["(3, 0, 0)"] },
            { kind: "vars", items: [{ name: "popped", value: "(2, 1, 0)", state: "new" }] },
          ],
        },
        {
          title: "Bike 0 is free → assign it",
          body:
            "`j = 0` is not in `taken`, so worker 1 keeps bike 0: `result[1] = 0`. No replacement is pushed - worker 1 is done.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "distance[worker][bike]",
              rows: [
                [3, 6],
                [2, 3],
              ],
              states: { "1,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[-1, 0]", state: "new" },
                { name: "taken", value: "{0}" },
              ],
            },
          ],
        },
        {
          title: "Pop (3, 0, 0): bike 0 taken → push next",
          body:
            "Worker 0's best is `(3, 0, 0)`, but bike 0 is gone. Instead of giving up on worker 0, reveal their next option: `rest[0].pop()` is `(6, 0, 1)`, pushed back into the heap.\n\nThis is the lazy part - only the necessary options ever enter the heap.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "array", label: "heap", values: ["(6, 0, 1)"], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "popped", value: "(3, 0, 0)" },
                { name: "bike 0 taken", value: "yes", state: "muted" },
                { name: "pushed", value: "(6, 0, 1)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop (6, 0, 1) → worker 0 gets bike 1",
          body:
            "The heap now holds one pair: distance 6, worker 0, bike 1. Worker 0 is free and bike 1 was never taken, so `result[0] = 1`.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "distance[worker][bike]",
              rows: [
                [3, 6],
                [2, 3],
              ],
              states: { "0,1": "found", "1,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[1, 0]", state: "found" },
                { name: "taken", value: "{0, 1}" },
              ],
            },
          ],
        },
        {
          title: "Return [1, 0]",
          body:
            "Both workers are assigned, the heap empties, and `result` is returned.\n\nThe heap holds at most `w` entries instead of all `w · b` pairs at once.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [{ kind: "answer", label: "return", value: "[1, 0]", sub: "lazy heap · w entries at a time" }],
        },
      ],
    },
    {
      id: "bucket-by-distance",
      name: "Bucket by distance",
      tagline: "Distances are small integers - drop each pair into a bucket and scan buckets in order.",
      time: "O(w · b + D)",
      space: "O(w · b + D)",
      pseudocode: [
        "limit = 2000  # max distance is < 2000",
        "buckets = [[] for _ in range(limit)]",
        "for i, worker in enumerate(workers):",
        "    for j, bike in enumerate(bikes):",
        "        d = |wx - bx| + |wy - by|",
        "        buckets[d].append((i, j))",
        "result, taken = [-1] * n, [False] * m",
        "for d in range(limit):            # closest distances first",
        "    for i, j in buckets[d]:",
        "        if result[i] == -1 and not taken[j]:",
        "            result[i], taken[j] = j, True",
        "return result",
      ],
      code: `def assign_bikes(workers, bikes):
    limit = 2000                      # coordinates are < 1000
    buckets = [[] for _ in range(limit)]
    for i, (wx, wy) in enumerate(workers):
        for j, (bx, by) in enumerate(bikes):
            d = abs(wx - bx) + abs(wy - by)
            buckets[d].append((i, j))
    result, taken = [-1] * len(workers), [False] * len(bikes)
    for d in range(limit):
        for i, j in buckets[d]:
            if result[i] == -1 and not taken[j]:
                result[i] = j
                taken[j] = True
    return result`,
      steps: [
        {
          title: "Distance 3 lands in bucket 3",
          body:
            "Coordinates are below 1000, so a Manhattan distance is at most `999 + 999 = 1998` - an array of 2000 buckets covers every possible value.\n\nWorker 0 to bike 0: `|0 − 1| + |0 − 2| = 3`, so `buckets[3].append((0, 0))`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "distance[worker][bike]",
              rows: [
                [3, 6],
                [2, 3],
              ],
              states: { "0,0": "active" },
            },
            { kind: "calc", label: "worker 0 → bike 0", left: "|0 − 1|", op: "+", right: "|0 − 2|", result: "3" },
            {
              kind: "hash",
              label: "buckets",
              entries: [{ key: "3", value: "(0, 0)", state: "new" }],
            },
          ],
        },
        {
          title: "All four pairs bucketed",
          body:
            "The full buckets: distance 2 → `(1, 0)`, distance 3 → `(0, 0), (1, 1)`, distance 6 → `(0, 1)`.\n\nPairs are appended in worker-major order, so inside a bucket they are already ordered by worker, then bike - the tie-break rule for free. Scanning `d = 0, 1, 2, ...` reproduces the sorted pair order without ever sorting.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "distance[worker][bike]",
              rows: [
                [3, 6],
                [2, 3],
              ],
              caption: "row = worker · column = bike",
            },
            {
              kind: "hash",
              label: "buckets",
              entries: [
                { key: "2", value: "(1, 0)" },
                { key: "3", value: "(0, 0), (1, 1)" },
                { key: "6", value: "(0, 1)" },
              ],
            },
          ],
        },
        {
          title: "d = 2: worker 1 → bike 0",
          body:
            "The first non-empty bucket is 2. Its only pair is worker 1, bike 0 - both free, so assign: `result[1] = 0`, `taken[0] = True`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "buckets", entries: [{ key: "2", value: "(1, 0)", state: "active" }] },
            {
              kind: "matrix",
              label: "distance[worker][bike]",
              rows: [
                [3, 6],
                [2, 3],
              ],
              states: { "1,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[-1, 0]", state: "new" },
                { name: "taken", value: "{0}" },
              ],
            },
          ],
        },
        {
          title: "d = 3: (0, 0) - bike 0 taken → skip",
          body:
            "Bucket 3 holds `(0, 0)` first. Worker 0 is free, but `taken[0]` is true, so the pair is skipped.\n\nThe bucket order is why `(0, 0)` is tried before `(1, 1)`.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "buckets", entries: [{ key: "3", value: "(0, 0), (1, 1)", state: "active" }] },
            {
              kind: "matrix",
              label: "distance[worker][bike]",
              rows: [
                [3, 6],
                [2, 3],
              ],
              states: { "1,0": "found", "0,0": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "pair", value: "(0, 0)" },
                { name: "bike 0 taken", value: "yes", state: "muted" },
                { name: "action", value: "skip" },
              ],
            },
          ],
        },
        {
          title: "d = 3: (1, 1) - worker 1 busy → skip",
          body:
            "The second pair of bucket 3 is `(1, 1)`. Bike 1 is free, but worker 1 already has bike 0 - `result[1] == -1` is false, so skip.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "buckets", entries: [{ key: "3", value: "(0, 0), (1, 1)", state: "active" }] },
            {
              kind: "matrix",
              label: "distance[worker][bike]",
              rows: [
                [3, 6],
                [2, 3],
              ],
              states: { "1,0": "found", "1,1": "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "pair", value: "(1, 1)" },
                { name: "worker 1 assigned", value: "yes", state: "muted" },
                { name: "action", value: "skip" },
              ],
            },
          ],
        },
        {
          title: "d = 6: worker 0 → bike 1",
          body:
            "Bucket 6 contains `(0, 1)`. Worker 0 has no bike and bike 1 is free, so `result[0] = 1`.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "buckets", entries: [{ key: "6", value: "(0, 1)", state: "active" }] },
            {
              kind: "matrix",
              label: "distance[worker][bike]",
              rows: [
                [3, 6],
                [2, 3],
              ],
              states: { "0,1": "found", "1,0": "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[1, 0]", state: "found" },
                { name: "taken", value: "{0, 1}" },
              ],
            },
          ],
        },
        {
          title: "Return [1, 0]",
          body:
            "All workers are assigned and the remaining buckets are scanned without effect. `result` is returned.\n\nNo comparison sort: `w · b` insertions plus a linear sweep over at most 2000 buckets.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "[1, 0]", sub: "O(w · b + D) time · no sorting" }],
        },
      ],
    },
  ],
};
