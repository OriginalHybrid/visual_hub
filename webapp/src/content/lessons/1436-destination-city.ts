import type { Lesson } from "../../lib/types";

export const destinationCity: Lesson = {
  question: 1436,
  statement:
    "You are given the array `paths`, where `paths[i] = [cityAi, cityBi]` means there is a direct path from `cityAi` to `cityBi`. Return the destination city - the city that no path leaves. The paths form a line without loops, so exactly one destination city exists.",
  example: {
    input: 'paths = [["London","New York"],["New York","Lima"],["Lima","Sao Paulo"]]',
    output: '"Sao Paulo"',
    explanation: "Following the line London → New York → Lima → Sao Paulo, nothing leaves Sao Paulo.",
  },
  tags: ["Array", "Hash Table", "String"],
  approaches: [
    {
      id: "brute",
      name: "Brute force",
      tagline: "For each destination, scan every path to see whether anything leaves it.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "for i in range(len(paths)):",
        "    city = paths[i][1]          # candidate destination",
        "    has_outgoing = False",
        "    for start, _ in paths:",
        "        if start == city:",
        "            has_outgoing = True",
        "            break",
        "    if not has_outgoing:",
        "        return city",
        'return ""',
      ],
      code: `def dest_city(paths):
    for i in range(len(paths)):
        city = paths[i][1]
        has_outgoing = False
        for start, _ in paths:
            if start == city:
                has_outgoing = True
                break
        if not has_outgoing:
            return city
    return ""`,
      steps: [
        {
          title: "Candidate 1: New York",
          body:
            "The destination must be some `paths[i][1]`, so take the first one: `city = \"New York\"`.\n\nAssume it has no outgoing path until proven otherwise: `has_outgoing = False`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "paths",
              rows: [
                ["London", "New York"],
                ["New York", "Lima"],
                ["Lima", "Sao Paulo"],
              ],
              states: { "0,1": "active" },
              caption: "row = one path · column 0 = from · column 1 = to",
            },
            {
              kind: "vars",
              items: [
                { name: "city", value: '"New York"' },
                { name: "has_outgoing", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Scan column 0 for New York",
          body:
            "Compare `city` with every start city, row by row: London - no; New York - yes.\n\nSo `has_outgoing = True` and the inner loop breaks. New York cannot be the destination.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "paths",
              rows: [
                ["London", "New York"],
                ["New York", "Lima"],
                ["Lima", "Sao Paulo"],
              ],
              states: { "0,1": "active", "0,0": "compare", "1,0": "found" },
              caption: "New York appears in column 0 - it has an outgoing path",
            },
            {
              kind: "vars",
              items: [
                { name: "city", value: '"New York"' },
                { name: "has_outgoing", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Candidate 2: Lima",
          body:
            "The outer loop moves on: `city = paths[1][1] = \"Lima\"`, and `has_outgoing` resets to `False`.\n\nNew York is already ruled out, so its row fades.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "paths",
              rows: [
                ["London", "New York"],
                ["New York", "Lima"],
                ["Lima", "Sao Paulo"],
              ],
              states: { "0,0": "muted", "0,1": "muted", "1,1": "active" },
              caption: "candidate destination: Lima",
            },
            {
              kind: "vars",
              items: [
                { name: "city", value: '"Lima"' },
                { name: "has_outgoing", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Lima is a start too",
          body:
            "Scan again: London - no; New York - no; Lima - yes. `has_outgoing` becomes `True`, so Lima is skipped as well.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "paths",
              rows: [
                ["London", "New York"],
                ["New York", "Lima"],
                ["Lima", "Sao Paulo"],
              ],
              states: { "1,1": "active", "0,0": "muted", "1,0": "muted", "2,0": "found" },
              caption: "Lima appears in column 0 at row 2",
            },
            {
              kind: "vars",
              items: [
                { name: "city", value: '"Lima"' },
                { name: "has_outgoing", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Candidate 3: Sao Paulo",
          body:
            "Third destination: `city = \"Sao Paulo\"`, and the flag resets one more time.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "paths",
              rows: [
                ["London", "New York"],
                ["New York", "Lima"],
                ["Lima", "Sao Paulo"],
              ],
              states: { "2,1": "active", "0,1": "muted", "1,1": "muted" },
              caption: "candidate destination: Sao Paulo",
            },
            {
              kind: "vars",
              items: [
                { name: "city", value: '"Sao Paulo"' },
                { name: "has_outgoing", value: "False" },
              ],
            },
          ],
        },
        {
          title: "No start equals Sao Paulo",
          body:
            "Compare with all three starts: London - no; New York - no; Lima - no.\n\nThe flag stays `False` - nothing leaves Sao Paulo.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "paths",
              rows: [
                ["London", "New York"],
                ["New York", "Lima"],
                ["Lima", "Sao Paulo"],
              ],
              states: { "2,1": "active", "0,0": "muted", "1,0": "muted", "2,0": "muted" },
              caption: "every start checked - none is Sao Paulo",
            },
            {
              kind: "vars",
              items: [
                { name: "city", value: '"Sao Paulo"' },
                { name: "has_outgoing", value: "False" },
              ],
            },
          ],
        },
        {
          title: "Return Sao Paulo",
          body:
            "`has_outgoing` is `False`, so the `return` fires: `\"Sao Paulo\"` is the destination city.\n\nWorst case this compares every destination with every path - about `n × n` checks.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "paths",
              rows: [
                ["London", "New York"],
                ["New York", "Lima"],
                ["Lima", "Sao Paulo"],
              ],
              states: { "2,1": "found", "0,0": "muted", "1,0": "muted", "2,0": "muted" },
              caption: "Sao Paulo never appears in column 0",
            },
            { kind: "answer", label: "return", value: '"Sao Paulo"', sub: "no path leaves it" },
          ],
        },
      ],
    },
    {
      id: "follow-chain",
      name: "Follow the chain",
      tagline: "Map each city to the city it leads to, then walk forward until the map runs out.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "next_city = {}                  # city -> city it leads to",
        "for start, end in paths:",
        "    next_city[start] = end",
        "city = paths[0][0]",
        "while city in next_city:",
        "    city = next_city[city]",
        "return city",
      ],
      code: `def dest_city(paths):
    next_city = {}
    for start, end in paths:
        next_city[start] = end
    city = paths[0][0]
    while city in next_city:
        city = next_city[city]
    return city`,
      steps: [
        {
          title: "An empty map",
          body:
            "The paths form a line, so each city leads to at most one other city. Record that in a dictionary: `next_city[start] = end`.\n\nStart with an empty map and fill it path by path.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "hash", label: "next_city", entries: [], emptyHint: "nothing stored yet" },
          ],
        },
        {
          title: "London → New York",
          body: "First path: `next_city[\"London\"] = \"New York\"`. The new row appears in the map.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "hash", label: "next_city", entries: [{ key: "London", value: "New York", state: "new" }] },
          ],
        },
        {
          title: "New York → Lima",
          body: "Second path: `next_city[\"New York\"] = \"Lima\"`. London's row is old news now, so it dims.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "next_city",
              entries: [
                { key: "London", value: "New York", state: "muted" },
                { key: "New York", value: "Lima", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Lima → Sao Paulo",
          body:
            "Third path: `next_city[\"Lima\"] = \"Sao Paulo\"`.\n\nNotice what the map tells us: every city except Sao Paulo appears as a **key**. A city that is never a key has nowhere to go.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "next_city",
              entries: [
                { key: "London", value: "New York", state: "muted" },
                { key: "New York", value: "Lima", state: "muted" },
                { key: "Lima", value: "Sao Paulo", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Start at London",
          body:
            "Pick any starting city - `city = paths[0][0]` is London. From here we simply walk forward along the line.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "list",
              label: "city chain",
              nodes: ["London", "New York", "Lima", "Sao Paulo"],
              pointers: [{ name: "city", index: 0 }],
            },
            {
              kind: "hash",
              label: "next_city",
              entries: [
                { key: "London", value: "New York" },
                { key: "New York", value: "Lima" },
                { key: "Lima", value: "Sao Paulo" },
              ],
            },
          ],
        },
        {
          title: "London is a key → New York",
          body:
            "The `while` condition asks: is `city` in `next_city`? London is - so look it up: `next_city[\"London\"] = \"New York\"`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "list",
              label: "city chain",
              nodes: ["London", "New York", "Lima", "Sao Paulo"],
              pointers: [{ name: "city", index: 0 }],
            },
            {
              kind: "hash",
              label: "next_city",
              entries: [
                { key: "London", value: "New York", state: "active" },
                { key: "New York", value: "Lima", state: "muted" },
                { key: "Lima", value: "Sao Paulo", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "lookup", value: '"London" → "New York"', state: "found" }] },
          ],
        },
        {
          title: "Move to New York",
          body: "Assign `city = \"New York\"`. One hop done, and London is left behind.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "city chain",
              nodes: ["London", "New York", "Lima", "Sao Paulo"],
              states: { 0: "visited" },
              pointers: [{ name: "city", index: 1 }],
            },
            {
              kind: "hash",
              label: "next_city",
              entries: [
                { key: "London", value: "New York", state: "muted" },
                { key: "New York", value: "Lima", state: "active" },
                { key: "Lima", value: "Sao Paulo", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "New York is a key → Lima",
          body: "New York is in the map too, so `city = next_city[\"New York\"] = \"Lima\"`. Two hops done.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "city chain",
              nodes: ["London", "New York", "Lima", "Sao Paulo"],
              states: { 0: "visited", 1: "visited" },
              pointers: [{ name: "city", index: 2 }],
            },
            {
              kind: "hash",
              label: "next_city",
              entries: [
                { key: "London", value: "New York", state: "muted" },
                { key: "New York", value: "Lima", state: "muted" },
                { key: "Lima", value: "Sao Paulo", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Lima is a key → Sao Paulo",
          body: "Same again: `city = next_city[\"Lima\"] = \"Sao Paulo\"`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "list",
              label: "city chain",
              nodes: ["London", "New York", "Lima", "Sao Paulo"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
              pointers: [{ name: "city", index: 3 }],
            },
            {
              kind: "hash",
              label: "next_city",
              entries: [
                { key: "London", value: "New York", state: "muted" },
                { key: "New York", value: "Lima", state: "muted" },
                { key: "Lima", value: "Sao Paulo", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Sao Paulo is not a key",
          body:
            "Now `city = \"Sao Paulo\"` and the `while` check fails - nothing leaves it. Exit the loop and `return city`.\n\nBuilding the map costs one pass, walking it costs at most `n` hops.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "list",
              label: "city chain",
              nodes: ["London", "New York", "Lima", "Sao Paulo"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
              pointers: [{ name: "city", index: 3, tone: "mint" }],
            },
            { kind: "answer", label: "return", value: '"Sao Paulo"', sub: "the end of the line" },
          ],
        },
      ],
    },
    {
      id: "set-difference",
      name: "Set difference",
      tagline: "The destination is the only city that appears as an end but never as a start.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "starts = set of every cityAi",
        "ends = set of every cityBi",
        "destination = ends - starts",
        "return the only city in destination",
      ],
      code: `def dest_city(paths):
    starts = {start for start, _ in paths}
    ends = {end for _, end in paths}
    destination = ends - starts
    return destination.pop()`,
      steps: [
        {
          title: "Collect the starts",
          body:
            "A city with an outgoing path appears in **column 0**. Gather all of those in a set: `starts = {\"London\"}` after the first path.\n\nSets drop duplicates automatically.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "paths",
              rows: [
                ["London", "New York"],
                ["New York", "Lima"],
                ["Lima", "Sao Paulo"],
              ],
              states: { "0,0": "active" },
              caption: "column 0 holds every start city",
            },
            { kind: "hash", label: "starts", entries: [{ key: "London", value: "start", state: "new" }] },
          ],
        },
        {
          title: "All starts: three cities",
          body:
            "Add the rest of column 0: New York and Lima. `starts = {\"London\", \"New York\", \"Lima\"}`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "paths",
              rows: [
                ["London", "New York"],
                ["New York", "Lima"],
                ["Lima", "Sao Paulo"],
              ],
              states: { "0,0": "found", "1,0": "found", "2,0": "found" },
              caption: "every city that has an outgoing path",
            },
            {
              kind: "hash",
              label: "starts",
              entries: [
                { key: "London", value: "start" },
                { key: "New York", value: "start", state: "new" },
                { key: "Lima", value: "start", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Collect the ends",
          body:
            "Now do the same with **column 1**: `ends = {\"New York\"}` after the first path. These are all the cities that are arrived at.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "paths",
              rows: [
                ["London", "New York"],
                ["New York", "Lima"],
                ["Lima", "Sao Paulo"],
              ],
              states: { "0,1": "active" },
              caption: "column 1 holds every end city",
            },
            { kind: "hash", label: "ends", entries: [{ key: "New York", value: "end", state: "new" }] },
          ],
        },
        {
          title: "All ends: three cities",
          body:
            "Add Lima and Sao Paulo. `ends = {\"New York\", \"Lima\", \"Sao Paulo\"}`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "paths",
              rows: [
                ["London", "New York"],
                ["New York", "Lima"],
                ["Lima", "Sao Paulo"],
              ],
              states: { "0,1": "found", "1,1": "found", "2,1": "found" },
              caption: "every city that is arrived at",
            },
            {
              kind: "hash",
              label: "ends",
              entries: [
                { key: "New York", value: "end" },
                { key: "Lima", value: "end", state: "new" },
                { key: "Sao Paulo", value: "end", state: "new" },
              ],
            },
          ],
        },
        {
          title: "ends − starts = Sao Paulo",
          body:
            "Subtract the starts from the ends.\n\nNew York and Lima are in **both** sets - something leaves them - so they cancel. London is only a start and is not in `ends` at all. The single survivor is `\"Sao Paulo\"`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "every city",
              entries: [
                { key: "London", value: "in starts only", state: "muted" },
                { key: "New York", value: "in both", state: "muted" },
                { key: "Lima", value: "in both", state: "muted" },
                { key: "Sao Paulo", value: "in ends only", state: "found" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "ends - starts", value: '{"Sao Paulo"}', state: "found" }],
            },
          ],
        },
        {
          title: "Pop the only element",
          body:
            "`destination` holds exactly one city, so `pop()` hands it back: `\"Sao Paulo\"`.\n\nOne pass to build each set - `O(n)` time, `O(n)` space.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "answer", label: "return", value: '"Sao Paulo"', sub: "the only city that is never a start" },
          ],
        },
      ],
    },
  ],
};
