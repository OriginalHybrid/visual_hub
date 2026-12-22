import type { Lesson } from "../../lib/types";

export const busRoutes: Lesson = {
  question: 815,
  statement:
    "You are given `routes`, where `routes[i]` lists the stops of the i-th bus, which loops through them forever (1 → 2 → 7 → 1 → ...). You start at bus stop `source` on no bus and want to reach `target`, traveling only by buses. Return the minimum number of buses you must ride, or -1 if the target is unreachable.",
  example: {
    input: "routes = [[1,2,7],[3,6,7]], source = 1, target = 6",
    output: "2",
    explanation: "Ride bus 0 from stop 1 to stop 7, then transfer to bus 1 and ride it to stop 6.",
  },
  tags: ["Breadth-First Search", "Graph", "Hash Table"],
  approaches: [
    {
      id: "bfs-stops",
      name: "BFS over stops",
      tagline: "From every reachable stop, ride each bus serving it and enqueue the stops you have not seen yet.",
      time: "O(Σ|route|²) worst case",
      space: "O(V + E)",
      pseudocode: [
        "stop_to_routes = {stop: [buses serving it]}",
        "queue = [(source, 0)];  visited = {source}",
        "while queue:",
        "    stop, buses = queue.pop(0)",
        "    for i in stop_to_routes[stop]:",
        "        for nxt in routes[i]:",
        "            if nxt in visited: skip",
        "            if nxt == target: return buses + 1",
        "            visited.add(nxt); queue.append((nxt, buses + 1))",
        "return -1",
      ],
      code: `def num_buses(routes, source, target):
    if source == target:
        return 0
    stop_to_routes = {}
    for i, route in enumerate(routes):
        for stop in route:
            stop_to_routes.setdefault(stop, []).append(i)
    queue = [(source, 0)]            # (stop, buses taken)
    visited = {source}
    while queue:
        stop, buses = queue.pop(0)
        for i in stop_to_routes.get(stop, []):
            for nxt in routes[i]:
                if nxt in visited:
                    continue
                if nxt == target:
                    return buses + 1
                visited.add(nxt)
                queue.append((nxt, buses + 1))
    return -1`,
      steps: [
        {
          title: "Two looping buses",
          body:
            "`routes[0] = [1, 2, 7]` means bus 0 cycles 1 → 2 → 7 → 1 → ... forever, and bus 1 cycles 3 → 6 → 7 → 3 → ... Stop 7 is the only stop served by both buses, so it is the only transfer point here.\n\nFirst flip the table around: for every stop, which buses serve it?",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "routes (bus → stops)",
              rows: [
                [1, 2, 7],
                [3, 6, 7],
              ],
              states: { "0,2": "found", "1,2": "found" },
              caption: "row 0 = bus 0 · row 1 = bus 1 · stop 7 is shared",
            },
            {
              kind: "hash",
              label: "stop_to_routes",
              entries: [
                { key: "1", value: "bus 0" },
                { key: "2", value: "bus 0" },
                { key: "7", value: "bus 0, 1", state: "found" },
                { key: "3", value: "bus 1" },
                { key: "6", value: "bus 1" },
              ],
            },
          ],
        },
        {
          title: "Start at stop 1, 0 buses",
          body:
            "The queue stores `(stop, buses taken)`. We start on foot at the source, so the first entry is `(1, 0)` and stop 1 is already visited.\n\nThe ride count only grows when we actually board a bus.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "source", value: "1" },
                { name: "target", value: "6" },
                { name: "queue", value: "(1, 0)" },
              ],
            },
            { kind: "hash", label: "visited", entries: [{ key: "1", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "Pop (1, 0)",
          body:
            "Take the front of the queue: `stop = 1`, `buses = 0`.\n\nEverything now is measured against this stop: which buses can we board, and where do they go?",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            { kind: "hash", label: "stop_to_routes[1]", entries: [{ key: "1", value: "bus 0", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "stop", value: "1" },
                { name: "buses", value: "0" },
                { name: "queue", value: "empty" },
              ],
            },
          ],
        },
        {
          title: "Bus 0 serves 1, 2, 7",
          body:
            "Stop 1 has exactly one bus. Bus 0 runs 1 → 2 → 7 → 1 → ..., so every stop on that loop is reachable with one more ride.\n\nWe look at them one by one and ask: have we been here before?",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            { kind: "array", label: "routes[0]", values: [1, 2, 7] },
            { kind: "hash", label: "visited", entries: [{ key: "1", value: "yes", state: "found" }] },
          ],
        },
        {
          title: "Check 1, 2, 7 against visited",
          body:
            "The lookup is the whole decision: `1 in visited` → yes, drop it. `2 in visited` → no. `7 in visited` → no.\n\nOnly stops that answer no can move forward.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "routes[0]",
              values: [1, 2, 7],
              states: { 0: "muted", 1: "compare", 2: "compare" },
            },
            {
              kind: "hash",
              label: "visited lookups",
              entries: [
                { key: "1", value: "hit → skip", state: "found" },
                { key: "2", value: "miss", state: "new" },
                { key: "7", value: "miss", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Enqueue (2, 1) and (7, 1)",
          body:
            "For each new stop: mark it visited and push `(nxt, buses + 1)`. Both 2 and 7 need exactly one bus ride.\n\nThe queue becomes `[(2, 1), (7, 1)]`.",
          pseudoLine: 9,
          codeLine: 19,
          visual: [
            { kind: "array", label: "queue", values: ["(2, 1)", "(7, 1)"] },
            {
              kind: "hash",
              label: "visited",
              entries: [
                { key: "1", value: "yes" },
                { key: "2", value: "yes", state: "new" },
                { key: "7", value: "yes", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop 2: bus 0 is walked again",
          body:
            "Stop 2 is also served by bus 0 - the same route we just scanned from stop 1. Its stops 1, 2, 7 are all visited, so nothing is enqueued.\n\nNothing marks a bus as done in this version, so a route of length L can be re-walked from each of its L stops.",
          pseudoLine: 5,
          codeLine: 12,
          note: {
            kind: "warn",
            title: "The waste",
            text: "Re-scanning routes is what makes this version slower than needed: total work is Σ|route|² instead of O(V + E).",
          },
          visual: [
            {
              kind: "array",
              label: "routes[0]",
              values: [1, 2, 7],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            {
              kind: "hash",
              label: "visited",
              entries: [
                { key: "1", value: "yes" },
                { key: "2", value: "yes" },
                { key: "7", value: "yes" },
              ],
            },
          ],
        },
        {
          title: "Pop 7: bus 0 and bus 1",
          body:
            "Stop 7 is the shared stop, so its list has two buses. Bus 0 is exhausted, but bus 1 is new: it runs 3 → 6 → 7 → 3 → ...\n\nIts stops are 3, 6 and 7 - and 6 is exactly the target.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "stop_to_routes[7]",
              entries: [{ key: "7", value: "bus 0, bus 1", state: "found" }],
            },
            { kind: "array", label: "routes[1]", values: [3, 6, 7], states: { 1: "active", 2: "visited" } },
          ],
        },
        {
          title: "6 is the target → return 2",
          body:
            "Check 3: not visited → it would be enqueued. Check 6: not visited and `6 == target` → return `buses + 1 = 1 + 1 = 2` immediately.\n\nBFS explores by increasing ride count, so the first time the target appears is the minimum.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "routes[1]",
              values: [3, 6, 7],
              states: { 0: "active", 1: "found", 2: "visited" },
            },
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "buses + 1 → 2 buses",
            },
            { kind: "answer", label: "return", value: "2", sub: "bus 0: 1 → 7, bus 1: 7 → 6" },
          ],
        },
      ],
    },
    {
      id: "bfs-stops-retire",
      name: "BFS over stops, retiring buses",
      tagline: "Same stop BFS, but each bus is expanded only once - a bus can never teach us anything twice.",
      time: "O(V + E)",
      space: "O(V + E)",
      pseudocode: [
        "stop_to_routes = {stop: {buses serving it}}",
        "visited, used = {source}, set()",
        "queue, buses = [source], 0",
        "while queue:",
        "    buses += 1;  nxt_queue = []",
        "    for stop in queue:",
        "        for i in stop_to_routes[stop]:",
        "            if i in used: skip",
        "            used.add(i)",
        "            for nxt in routes[i]:",
        "                if nxt in visited: skip",
        "                if nxt == target: return buses",
        "                visited.add(nxt); nxt_queue.append(nxt)",
        "    queue = nxt_queue",
        "return -1",
      ],
      code: `def num_buses(routes, source, target):
    if source == target: return 0
    stop_to_routes = {}
    for i, route in enumerate(routes):
        for stop in route:
            stop_to_routes.setdefault(stop, set()).add(i)
    visited, used = {source}, set()
    queue, buses = [source], 0
    while queue:
        buses += 1
        nxt_queue = []
        for stop in queue:
            for i in stop_to_routes.get(stop, ()):
                if i in used: continue
                used.add(i)
                for nxt in routes[i]:
                    if nxt in visited: continue
                    if nxt == target: return buses
                    visited.add(nxt)
                    nxt_queue.append(nxt)
        queue = nxt_queue
    return -1`,
      steps: [
        {
          title: "Retire each bus after one ride",
          body:
            "Same stop index - but as sets, plus a `used` set of buses. A bus only needs to be expanded once: the first time we ride it, all of its stops are enqueued.\n\nThe queue holds the stops of the current level, and every stop in it needs exactly `buses` rides.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "stop_to_routes",
              entries: [
                { key: "1", value: "{0}" },
                { key: "2", value: "{0}" },
                { key: "7", value: "{0, 1}", state: "found" },
                { key: "3", value: "{1}" },
                { key: "6", value: "{1}" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "visited", value: "{1}" },
                { name: "used", value: "{}" },
              ],
            },
          ],
        },
        {
          title: "Level 1 starts: buses = 1",
          body:
            "`buses` is incremented before the level is processed, so anything in the queue right now is one ride away. Initially `queue = [1]`, so `buses = 1`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[1]" },
                { name: "buses", value: "1", state: "new" },
                { name: "nxt_queue", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Stop 1 → check 0 in used",
          body:
            "Stop 1's only bus is 0. The check `0 in used` answers no - we have never ridden it - so we may expand it now.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "hash", label: "used", entries: [], emptyHint: "used = ∅" },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "0 in used", value: "no", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Mark bus 0 used, walk its stops",
          body:
            "`used.add(0)` - this bus will never be expanded again. Then walk its route: 1, 2, 7.\n\nStop 1 is already visited; 2 and 7 are not.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "routes[0]",
              values: [1, 2, 7],
              states: { 0: "visited", 1: "active", 2: "active" },
            },
            { kind: "vars", items: [{ name: "used", value: "{0}", state: "new" }] },
          ],
        },
        {
          title: "Look each stop up in visited",
          body:
            "`1 in visited` → yes → skip. `2 in visited` → no. `7 in visited` → no.\n\nNote that 6 is not on this bus at all - the target check below only fires when it appears.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "routes[0]",
              values: [1, 2, 7],
              states: { 0: "muted", 1: "compare", 2: "compare" },
            },
            {
              kind: "hash",
              label: "visited lookups",
              entries: [
                { key: "1", value: "hit → skip", state: "found" },
                { key: "2", value: "miss", state: "new" },
                { key: "7", value: "miss", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Add 2 and 7 to the next level",
          body:
            "Both are marked visited and appended to `nxt_queue`. When the level ends, `queue = [2, 7]` and `buses` becomes 2.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            { kind: "array", label: "nxt_queue", values: ["2", "7"] },
            {
              kind: "hash",
              label: "visited",
              entries: [
                { key: "1", value: "yes" },
                { key: "2", value: "yes", state: "new" },
                { key: "7", value: "yes", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Level 2, stop 2: bus 0 is used",
          body:
            "Now `buses = 2` and we pop stop 2. Its only bus is 0 - and `0 in used` is yes this time, so we `continue` without touching the route.\n\nThis is exactly the re-scan the previous approach paid for.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            { kind: "hash", label: "used", entries: [{ key: "bus 0", value: "used", state: "muted" }] },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "0 in used", value: "yes", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Stop 7 → bus 1 is unused",
          body:
            "Stop 7 lists buses 0 and 1. Bus 0 is used, but bus 1 is not, so it gets expanded: `used = {0, 1}`.\n\nBus 1 visits 3, 6, 7.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "bus 0", value: "used", state: "muted" },
                { key: "bus 1", value: "unused", state: "new" },
              ],
            },
            { kind: "array", label: "routes[1]", values: [3, 6, 7], states: { 0: "active", 1: "active", 2: "visited" } },
          ],
        },
        {
          title: "6 == target → return 2",
          body:
            "Walking bus 1: 3 is new; 6 is new and equals the target → return `buses = 2`.\n\nBecause every level costs exactly one more bus, this count is the minimum.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "routes[1]",
              values: [3, 6, 7],
              states: { 0: "active", 1: "found", 2: "visited" },
            },
            { kind: "answer", label: "return", value: "2", sub: "O(V + E) time · O(V + E) space" },
          ],
        },
      ],
    },
    {
      id: "bfs-routes",
      name: "BFS over buses",
      tagline: "Treat each bus as a node: neighbours share a stop, and the BFS depth is the number of buses.",
      time: "O(V + E)",
      space: "O(V + E)",
      pseudocode: [
        "stop_to_routes = {stop: [buses serving it]}",
        "visited = buses at source;  queue = list(visited);  buses = 1",
        "while queue:",
        "    nxt = []",
        "    for i in queue:",
        "        if target in routes[i]: return buses",
        "        for stop in routes[i]:",
        "            for j in stop_to_routes.pop(stop, []):",
        "                if j not in visited: mark j, add to nxt",
        "    queue, buses = nxt, buses + 1",
        "return -1",
      ],
      code: `def num_buses(routes, source, target):
    if source == target: return 0
    stop_to_routes = {}
    for i, route in enumerate(routes):
        for stop in route:
            stop_to_routes.setdefault(stop, []).append(i)
    visited = set(stop_to_routes.get(source, []))
    queue, buses = list(visited), 1
    while queue:
        nxt = []
        for i in queue:
            if target in routes[i]:
                return buses
            for stop in routes[i]:
                for j in stop_to_routes.pop(stop, []):
                    if j not in visited:
                        visited.add(j)
                        nxt.append(j)
        queue, buses = nxt, buses + 1
    return -1`,
      steps: [
        {
          title: "Buses are the graph nodes",
          body:
            "Two buses are neighbours when they share a stop. Then the minimum number of buses is just the BFS depth starting from any bus that serves the source: level 1 is one bus, level 2 is two, and so on.\n\nBuild the stop index once - stop 7 points at both buses.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "routes",
              rows: [
                [1, 2, 7],
                [3, 6, 7],
              ],
              states: { "0,2": "found", "1,2": "found" },
              caption: "bus 0 and bus 1 meet at stop 7",
            },
            {
              kind: "hash",
              label: "stop_to_routes",
              entries: [
                { key: "1", value: "0" },
                { key: "2", value: "0" },
                { key: "7", value: "0, 1", state: "found" },
                { key: "3", value: "1" },
                { key: "6", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Seed the queue from source",
          body:
            "Stop 1 is served only by bus 0, so `visited = {0}` and `queue = [0]`. One bus gets us onto the network - that is level 1.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            { kind: "array", label: "queue", values: ["bus 0"] },
            {
              kind: "vars",
              items: [
                { name: "buses", value: "1" },
                { name: "source", value: "1" },
                { name: "target", value: "6" },
              ],
            },
          ],
        },
        {
          title: "Pop bus 0: is 6 on it?",
          body:
            "Check the target before expanding anything: bus 0 visits 1, 2, 7 - and 6 is not among them.\n\nSo this bus cannot be the answer by itself.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            { kind: "array", label: "routes[0]", values: [1, 2, 7], states: { 1: "muted", 2: "muted" } },
            {
              kind: "vars",
              items: [
                { name: "target", value: "6" },
                { name: "6 in route", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Stops 1 and 2 only lead back to bus 0",
          body:
            "For each stop on the bus, `stop_to_routes.pop(stop)` returns the buses there and removes the entry - every stop is looked at exactly once overall.\n\nStop 1 → [0] and stop 2 → [0]: bus 0 is already visited, so nothing new is found.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "stop_to_routes",
              entries: [
                { key: "1", value: "popped → [0]", state: "muted" },
                { key: "2", value: "popped → [0]", state: "muted" },
                { key: "7", value: "0, 1", state: "found" },
                { key: "3", value: "1" },
                { key: "6", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "nxt", value: "[]" }] },
          ],
        },
        {
          title: "Stop 7 → bus 1 is new",
          body:
            "Stop 7 points at buses 0 and 1. Bus 0 is visited, bus 1 is not - so mark 1 and add it to `nxt`.\n\nThe next level now has one bus in it.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "hash",
              label: "stop_to_routes",
              entries: [
                { key: "7", value: "popped → [0, 1]", state: "found" },
                { key: "1", value: "gone", state: "muted" },
                { key: "2", value: "gone", state: "muted" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "visited", value: "{0, 1}", state: "new" },
                { name: "nxt", value: "[1]" },
              ],
            },
          ],
        },
        {
          title: "Next level: queue [1], buses 2",
          body:
            "Swap the levels: `queue = [1]`, `buses = 2`. Everything reachable in two rides is exactly what bus 1 can touch.\n\n`pop` also means the map slowly empties - each stop is expanded once.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "queue", value: "[1]", state: "new" },
                { name: "buses", value: "2", state: "new" },
                { name: "visited", value: "{0, 1}" },
              ],
            },
          ],
        },
        {
          title: "Pop bus 1: 6 is on it → return 2",
          body:
            "Bus 1 visits 3, 6, 7 - and 6 is the target. BFS guarantees no shorter ride exists, so return `buses = 2`.\n\nIf the queue ever empties first, the target is unreachable and we return -1.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "routes[1]",
              values: [3, 6, 7],
              states: { 0: "muted", 1: "found", 2: "muted" },
            },
            { kind: "answer", label: "return", value: "2", sub: "two BFS levels = two buses" },
          ],
        },
      ],
    },
  ],
};
