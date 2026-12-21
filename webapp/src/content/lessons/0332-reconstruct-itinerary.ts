import type { Lesson } from "../../lib/types";

export const reconstructItinerary: Lesson = {
  question: 332,
  statement:
    "You are given a list of airline tickets, each a pair `[from, to]`. Reconstruct the itinerary that starts at `\"JFK\"` and uses every ticket exactly once. If several itineraries are possible, return the one with the smallest lexical order.",
  example: {
    input: 'tickets = [["MUC","LHR"],["JFK","MUC"],["SFO","SJC"],["LHR","SFO"]]',
    output: '["JFK","MUC","LHR","SFO","SJC"]',
    explanation: "The tickets chain JFK → MUC → LHR → SFO → SJC, using all four exactly once.",
  },
  tags: ["Graph", "Depth-First Search", "Eulerian Path"],
  approaches: [
    {
      id: "backtracking",
      name: "Backtracking (try every route)",
      tagline: "Walk forward through sorted tickets; when a choice dead-ends, undo it and try the next one.",
      time: "O(t!) worst case",
      space: "O(t)",
      pseudocode: [
        "graph = {}                       # city → [destination, used] tickets",
        "for frm, to in tickets:",
        "    graph[frm].append([to, False])",
        "sort every destination list      # smallest ticket first",
        "route = [\"JFK\"]",
        "def dfs(city, used):",
        "    if used == len(tickets): return True",
        "    for entry in graph[city]:",
        "        if entry.used: continue",
        "        entry.used = True; route.append(entry.to)",
        "        if dfs(entry.to, used + 1): return True",
        "        route.pop(); entry.used = False     # dead end: undo",
        "    return False",
        "dfs(\"JFK\", 0)",
        "return route",
      ],
      code: `def find_itinerary(tickets):
    graph = {}
    for frm, to in tickets:
        graph.setdefault(frm, []).append([to, False])
    for dests in graph.values():
        dests.sort()
    route = ["JFK"]
    def dfs(city, used):
        if used == len(tickets):
            return True
        for entry in graph.get(city, []):
            if entry[1]:
                continue
            entry[1] = True
            route.append(entry[0])
            if dfs(entry[0], used + 1):
                return True
            route.pop()
            entry[1] = False
        return False
    dfs("JFK", 0)
    return route`,
      steps: [
        {
          title: "Tickets become a sorted graph",
          body:
            "Each ticket is a directed edge `from → to`. Group them by departure city and sort every group, so the first unused ticket is always the smallest destination - that is what guarantees the lexicographically smallest itinerary.\n\nSJC never appears as a departure: it has no outgoing ticket at all.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "tickets",
              rows: [
                ["from", "to", "used"],
                ["JFK", "MUC", "no"],
                ["LHR", "SFO", "no"],
                ["MUC", "LHR", "no"],
                ["SFO", "SJC", "no"],
              ],
              caption: "each row is one ticket, sorted by departure city",
            },
            { kind: "array", label: "route", values: ["JFK"], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "used", value: "0 / 4" }] },
          ],
        },
        {
          title: "JFK reads its first ticket",
          body:
            "At JFK the sorted list holds a single ticket, to MUC. We read the destination **before** using it - the next step acts on exactly this ticket.\n\n`used` is still 0, so `dfs(\"JFK\", 0)` may take any ticket.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "tickets",
              rows: [
                ["from", "to", "used"],
                ["JFK", "MUC", "no"],
                ["LHR", "SFO", "no"],
                ["MUC", "LHR", "no"],
                ["SFO", "SJC", "no"],
              ],
              states: { "1,0": "active", "1,1": "active" },
            },
            { kind: "array", label: "route", values: ["JFK"], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "city", value: "JFK" },
                { name: "next", value: "MUC", state: "active" },
                { name: "used", value: "0 / 4" },
              ],
            },
          ],
        },
        {
          title: "Use JFK → MUC",
          body:
            "Mark the ticket used and append MUC: `route = [\"JFK\", \"MUC\"]`, `used = 1`. Then recurse into `dfs(\"MUC\", 1)`.\n\nIf this branch ever dead-ends, lines 18-19 undo exactly these two changes.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "tickets",
              rows: [
                ["from", "to", "used"],
                ["JFK", "MUC", "yes"],
                ["LHR", "SFO", "no"],
                ["MUC", "LHR", "no"],
                ["SFO", "SJC", "no"],
              ],
              states: { "1,2": "found" },
            },
            { kind: "array", label: "route", values: ["JFK", "MUC"], states: { 0: "visited", 1: "active" } },
            { kind: "vars", items: [{ name: "used", value: "1 / 4", state: "active" }] },
          ],
        },
        {
          title: "MUC reads LHR",
          body:
            "Inside `dfs(\"MUC\", 1)` the only ticket goes to LHR - read it first, then take it.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "tickets",
              rows: [
                ["from", "to", "used"],
                ["JFK", "MUC", "yes"],
                ["LHR", "SFO", "no"],
                ["MUC", "LHR", "no"],
                ["SFO", "SJC", "no"],
              ],
              states: { "1,2": "found", "3,0": "active", "3,1": "active" },
            },
            { kind: "array", label: "route", values: ["JFK", "MUC"], states: { 0: "visited", 1: "active" } },
            {
              kind: "vars",
              items: [
                { name: "city", value: "MUC" },
                { name: "next", value: "LHR", state: "active" },
                { name: "used", value: "1 / 4" },
              ],
            },
          ],
        },
        {
          title: "Use MUC → LHR",
          body:
            "Same two operations: mark used, append. `route` grows to three cities and `used = 2`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "tickets",
              rows: [
                ["from", "to", "used"],
                ["JFK", "MUC", "yes"],
                ["LHR", "SFO", "no"],
                ["MUC", "LHR", "yes"],
                ["SFO", "SJC", "no"],
              ],
              states: { "1,2": "found", "3,2": "found" },
            },
            {
              kind: "array",
              label: "route",
              values: ["JFK", "MUC", "LHR"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "vars", items: [{ name: "used", value: "2 / 4", state: "active" }] },
          ],
        },
        {
          title: "LHR and SFO read their tickets",
          body:
            "LHR's ticket goes to SFO and SFO's goes to SJC. Both lists are highlighted, because both will be consumed before any decision can fail.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "tickets",
              rows: [
                ["from", "to", "used"],
                ["JFK", "MUC", "yes"],
                ["LHR", "SFO", "no"],
                ["MUC", "LHR", "yes"],
                ["SFO", "SJC", "no"],
              ],
              states: { "1,2": "found", "3,2": "found", "2,0": "active", "2,1": "active", "4,0": "active", "4,1": "active" },
            },
            {
              kind: "array",
              label: "route",
              values: ["JFK", "MUC", "LHR"],
              states: { 0: "visited", 1: "visited", 2: "active" },
            },
            { kind: "vars", items: [{ name: "next", value: "SFO, then SJC", state: "active" }] },
          ],
        },
        {
          title: "Use both: route reaches SJC",
          body:
            "Take LHR → SFO and SFO → SJC. Now `used = 4` equals `len(tickets)`, and `route = [\"JFK\",\"MUC\",\"LHR\",\"SFO\",\"SJC\"]`.",
          pseudoLine: 10,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "tickets",
              rows: [
                ["from", "to", "used"],
                ["JFK", "MUC", "yes"],
                ["LHR", "SFO", "yes"],
                ["MUC", "LHR", "yes"],
                ["SFO", "SJC", "yes"],
              ],
              states: { "1,2": "found", "2,2": "found", "3,2": "found", "4,2": "found" },
            },
            {
              kind: "array",
              label: "route",
              values: ["JFK", "MUC", "LHR", "SFO", "SJC"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
            },
            { kind: "vars", items: [{ name: "used", value: "4 / 4", state: "found" }] },
          ],
        },
        {
          title: "Base case: every ticket used → True",
          body:
            "`dfs(\"SJC\", 4)` immediately sees `used == len(tickets)` and returns True. Each waiting call receives True and returns it too, so nothing is popped.\n\nThe first complete route found is also the lexicographically smallest, because tickets were tried in sorted order.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "dfs(SJC, 4)", args: "used = 4 = len(tickets) → True", state: "returning" },
                { name: "dfs(SFO, 3)", args: "waiting on the call", state: "waiting" },
                { name: "dfs(LHR, 2)", args: "waiting on the call", state: "waiting" },
                { name: "dfs(MUC, 1)", args: "waiting on the call", state: "waiting" },
                { name: "dfs(JFK, 0)", args: "waiting on the call", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "route",
              values: ["JFK", "MUC", "LHR", "SFO", "SJC"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
          ],
        },
        {
          title: "The catch: a wrong first choice",
          body:
            "Take a different case: [JFK→KUL, JFK→NRT, NRT→JFK]. Sorted JFK tries KUL first, but KUL has nothing left to fly, so `dfs(\"KUL\", 1)` returns False. The call pops KUL and reopens the ticket (lines 18-19), then tries NRT and finds JFK → NRT → JFK → KUL.\n\nThat undo-and-retry is the whole cost of brute force: on unfriendly inputs it explores many dead routes before the right one.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "matrix",
              label: "tickets · second example",
              rows: [
                ["from", "to", "used"],
                ["JFK", "KUL", "no (undone)"],
                ["JFK", "NRT", "no"],
                ["NRT", "JFK", "no"],
              ],
              states: { "1,2": "muted" },
              caption: "KUL was taken first, then restored after the dead end",
            },
            { kind: "array", label: "route after undo", values: ["JFK"], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "tried", value: "KUL", state: "muted" },
                { name: "restored", value: "JFK → KUL", state: "found" },
                { name: "next", value: "NRT", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return the itinerary",
          body:
            "All four tickets were used exactly once and the route starts at JFK - that is the answer. In general t tickets produce a route of t + 1 cities.",
          pseudoLine: 15,
          codeLine: 22,
          visual: [
            {
              kind: "array",
              label: "route",
              values: ["JFK", "MUC", "LHR", "SFO", "SJC"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '["JFK","MUC","LHR","SFO","SJC"]',
              sub: "5 cities from 4 tickets",
            },
          ],
        },
      ],
    },
    {
      id: "hierholzer-recursive",
      name: "Hierholzer (recursive)",
      tagline: "Follow tickets until stuck; a stuck city must end the route, so append it and unwind.",
      time: "O(E log E)",
      space: "O(E)",
      pseudocode: [
        "graph = {}                       # city → destinations",
        "for frm, to in tickets:",
        "    graph[frm].append(to)",
        "sort every list in reverse      # pop() takes the smallest",
        "route = []",
        "def visit(city):",
        "    while graph[city] is not empty:",
        "        nxt = graph[city].pop()  # smallest destination",
        "        visit(nxt)",
        "    route.append(city)           # dead end: append on the way out",
        "visit(\"JFK\")",
        "return reversed(route)",
      ],
      code: `def find_itinerary(tickets):
    graph = {}
    for frm, to in tickets:
        graph.setdefault(frm, []).append(to)
    for dests in graph.values():
        dests.sort(reverse=True)
    route = []
    def visit(city):
        while graph.get(city):
            nxt = graph[city].pop()
            visit(nxt)
        route.append(city)
    visit("JFK")
    return route[::-1]`,
      steps: [
        {
          title: "Sorted destinations, smallest on top",
          body:
            "Sorting in reverse looks odd - but `pop()` removes from the **end**, so the last item is the smallest destination. Each pop is therefore a greedy move to the smallest city still reachable.\n\nStart `visit(\"JFK\")` with `route = []`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "graph (pop from the end)",
              entries: [
                { key: "JFK", value: "[MUC]" },
                { key: "MUC", value: "[LHR]" },
                { key: "LHR", value: "[SFO]" },
                { key: "SFO", value: "[SJC]" },
              ],
            },
            { kind: "array", label: "route", values: [], caption: "filled backwards, from dead ends" },
            { kind: "frames", label: "call stack", frames: [{ name: "visit(JFK)", args: "city = JFK", state: "active" }] },
          ],
        },
        {
          title: "JFK peeks: next is MUC",
          body:
            "Before anything is removed, look at the top of JFK's list: MUC. This is the destination we are about to fly to.\n\nComputing it first matters - the next step pops exactly this value.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "JFK", value: "MUC ← next", state: "active" },
                { key: "MUC", value: "[LHR]" },
                { key: "LHR", value: "[SFO]" },
                { key: "SFO", value: "[SJC]" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "city", value: "JFK" },
                { name: "nxt", value: "MUC", state: "active" },
              ],
            },
            { kind: "frames", label: "call stack", frames: [{ name: "visit(JFK)", args: "city = JFK", state: "active" }] },
          ],
        },
        {
          title: "Pop MUC, recurse into MUC",
          body:
            "`graph[city].pop()` removes MUC from JFK's list, and `visit(\"MUC\")` starts. JFK waits until MUC's whole tangle of tickets is finished.\n\nThis is a depth-first walk: go as deep as the tickets allow.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "JFK", value: "[]", state: "muted" },
                { key: "MUC", value: "[LHR]", state: "active" },
                { key: "LHR", value: "[SFO]" },
                { key: "SFO", value: "[SJC]" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit(MUC)", args: "city = MUC", state: "active" },
                { name: "visit(JFK)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "MUC → LHR",
          body:
            "MUC's list holds LHR: pop it and recurse. The same two lines repeat at every city.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "JFK", value: "[]", state: "muted" },
                { key: "MUC", value: "[]", state: "muted" },
                { key: "LHR", value: "[SFO]", state: "active" },
                { key: "SFO", value: "[SJC]" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit(LHR)", args: "city = LHR", state: "active" },
                { name: "visit(MUC)", args: "waiting", state: "waiting" },
                { name: "visit(JFK)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "The walk runs to SJC",
          body:
            "LHR pops SFO and SFO pops SJC. SJC is not a departure city, so `graph.get(\"SJC\")` is empty and the `while` loop stops for the first time.\n\nFive frames are stacked, each waiting on the one above it.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "JFK", value: "[]", state: "muted" },
                { key: "MUC", value: "[]", state: "muted" },
                { key: "LHR", value: "[]", state: "muted" },
                { key: "SFO", value: "[]", state: "muted" },
              ],
              emptyHint: "every ticket has been popped",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit(SJC)", args: "no outgoing tickets", state: "active" },
                { name: "visit(SFO)", args: "waiting", state: "waiting" },
                { name: "visit(LHR)", args: "waiting", state: "waiting" },
                { name: "visit(MUC)", args: "waiting", state: "waiting" },
                { name: "visit(JFK)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Stuck at SJC → append it",
          body:
            "A city with no tickets left cannot sit in the middle of the itinerary - a city in the middle needs an outgoing ticket. So SJC must be the **end** of the route: append it now and return.\n\nThat is why the result is built backwards.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "array", label: "route", values: ["SJC"], states: { 0: "found" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "visit(SJC)", args: "appended SJC", state: "returning" },
                { name: "visit(SFO)", args: "resumes after the return", state: "waiting" },
                { name: "visit(LHR)", args: "waiting", state: "waiting" },
                { name: "visit(MUC)", args: "waiting", state: "waiting" },
                { name: "visit(JFK)", args: "waiting", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Unwind: every caller appends",
          body:
            "Back in `visit(\"SFO\")` the while loop finds nothing left, so SFO is appended - then LHR, MUC and finally JFK. `route = [\"SJC\",\"SFO\",\"LHR\",\"MUC\",\"JFK\"]`: the itinerary in reverse.\n\nEach city is appended exactly when it has no unused tickets left.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "route (reverse order)",
              values: ["SJC", "SFO", "LHR", "MUC", "JFK"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
            },
            { kind: "vars", items: [{ name: "appended", value: "5 cities" }, { name: "call depth", value: "0" }] },
          ],
        },
        {
          title: "Reverse → answer",
          body:
            "`route[::-1]` turns the dead-end order into the itinerary. Every ticket was popped exactly once, so every edge was traversed exactly once - an Eulerian path.\n\nThe same walk on [JFK→KUL, JFK→NRT, NRT→JFK]: KUL is popped first and appended as a dead end, then JFK, NRT, JFK - reversed, that is JFK → NRT → JFK → KUL, the correct route.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "route reversed",
              values: ["JFK", "MUC", "LHR", "SFO", "SJC"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '["JFK","MUC","LHR","SFO","SJC"]',
              sub: "O(E log E) time · O(E) space",
            },
          ],
        },
      ],
    },
    {
      id: "hierholzer-iterative",
      name: "Hierholzer with a stack",
      tagline: "The same Eulerian walk, but the recursion becomes an explicit stack of cities.",
      time: "O(E log E)",
      space: "O(E)",
      pseudocode: [
        "graph = {}                       # city → destinations",
        "for frm, to in tickets:",
        "    graph[frm].append(to)",
        "sort every list in reverse      # pop() takes the smallest",
        "stack = [\"JFK\"]                  # the walk so far",
        "route = []                       # finished cities, reversed",
        "while stack:",
        "    city = stack[-1]             # peek, do not pop",
        "    if graph[city] is not empty:",
        "        stack.append(graph[city].pop())",
        "    else:",
        "        route.append(stack.pop())   # stuck: city ends the walk",
        "return reversed(route)",
      ],
      code: `def find_itinerary(tickets):
    graph = {}
    for frm, to in tickets:
        graph.setdefault(frm, []).append(to)
    for dests in graph.values():
        dests.sort(reverse=True)
    stack = ["JFK"]
    route = []
    while stack:
        city = stack[-1]
        if graph.get(city):
            stack.append(graph[city].pop())
        else:
            route.append(stack.pop())
    return route[::-1]`,
      steps: [
        {
          title: "A stack instead of recursion",
          body:
            "The recursive walk and this loop are the same algorithm. `stack` holds the current walk (bottom → top), `route` collects finished cities in reverse order.\n\nStart with `stack = [\"JFK\"]` and an empty route.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "JFK", state: "active" }], topLabel: "top" },
            { kind: "array", label: "route", values: [] },
            {
              kind: "hash",
              label: "graph (pop from the end)",
              entries: [
                { key: "JFK", value: "[MUC]" },
                { key: "MUC", value: "[LHR]" },
                { key: "LHR", value: "[SFO]" },
                { key: "SFO", value: "[SJC]" },
              ],
            },
          ],
        },
        {
          title: "Peek the top: JFK → MUC",
          body:
            "The loop never pops blindly: it first looks at the top city (`stack[-1]`) and at its smallest remaining destination. Only then does it move.\n\nTop is JFK, next ticket is MUC.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "JFK", state: "active" }], topLabel: "top" },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "JFK", value: "MUC ← next", state: "active" },
                { key: "MUC", value: "[LHR]" },
                { key: "LHR", value: "[SFO]" },
                { key: "SFO", value: "[SJC]" },
              ],
            },
            { kind: "vars", items: [{ name: "city", value: "JFK" }, { name: "next", value: "MUC", state: "active" }] },
          ],
        },
        {
          title: "Push MUC",
          body:
            "Because JFK still has a ticket, MUC is pushed on top. JFK's list is now empty, so when we come back to it there will be nothing left to do.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "JFK" }, { value: "MUC", state: "active" }], topLabel: "top" },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "JFK", value: "[]", state: "muted" },
                { key: "MUC", value: "[LHR]", state: "active" },
                { key: "LHR", value: "[SFO]" },
                { key: "SFO", value: "[SJC]" },
              ],
            },
          ],
        },
        {
          title: "Top MUC → push LHR",
          body: "Same check at the new top: MUC's last destination is LHR, so push it.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "JFK" }, { value: "MUC" }, { value: "LHR", state: "active" }], topLabel: "top" },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "JFK", value: "[]", state: "muted" },
                { key: "MUC", value: "[]", state: "muted" },
                { key: "LHR", value: "[SFO]", state: "active" },
                { key: "SFO", value: "[SJC]" },
              ],
            },
          ],
        },
        {
          title: "Keep walking: SFO, then SJC",
          body:
            "LHR pushes SFO and SFO pushes SJC. The stack now holds the whole walk - nothing has been popped yet.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "stack",
              label: "stack",
              items: [{ value: "JFK" }, { value: "MUC" }, { value: "LHR" }, { value: "SFO" }, { value: "SJC", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "graph",
              entries: [
                { key: "LHR", value: "[]", state: "muted" },
                { key: "SFO", value: "[]", state: "muted" },
              ],
              emptyHint: "all tickets popped",
            },
            { kind: "array", label: "route", values: [] },
          ],
        },
        {
          title: "SJC is stuck → pop to route",
          body:
            "This is the else branch: SJC cannot continue the walk, so it must be the end of the remaining route. Pop it and append it to `route`.\n\nThe top of the stack is SFO again.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "JFK" }, { value: "MUC" }, { value: "LHR" }, { value: "SFO", state: "active" }], topLabel: "top" },
            { kind: "array", label: "route", values: ["SJC"], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "popped", value: "SJC", state: "found" }] },
          ],
        },
        {
          title: "SFO and LHR are done too → pop",
          body:
            "Both have empty lists now, so the else branch runs twice more: `route` becomes [SJC, SFO, LHR] and the stack shrinks to [JFK, MUC].",
          pseudoLine: 12,
          codeLine: 14,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "JFK" }, { value: "MUC", state: "active" }], topLabel: "top" },
            {
              kind: "array",
              label: "route",
              values: ["SJC", "SFO", "LHR"],
              states: { 0: "visited", 1: "visited", 2: "found" },
            },
          ],
        },
        {
          title: "Pop MUC and JFK: stack empty",
          body:
            "MUC and JFK finish last, so they land at the end of `route` - which is exactly the reverse of the itinerary. When the stack is empty the walk is complete.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "array",
              label: "route",
              values: ["SJC", "SFO", "LHR", "MUC", "JFK"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found" },
            },
            { kind: "vars", items: [{ name: "stack", value: "empty", state: "muted" }] },
          ],
        },
        {
          title: "Reverse → answer",
          body:
            "`route[::-1]` gives the itinerary from JFK. Every ticket was popped from a list exactly once, so every edge is used exactly once - an Eulerian path found greedily, with the sorting as the only log factor.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "route reversed",
              values: ["JFK", "MUC", "LHR", "SFO", "SJC"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '["JFK","MUC","LHR","SFO","SJC"]',
              sub: "O(E log E) time · O(E) space",
            },
          ],
        },
      ],
    },
  ],
};
