import type { Lesson } from "../../lib/types";

export const analyzeUserWebsiteVisitPattern: Lesson = {
  question: 1152,
  statement:
    "Given three parallel arrays - `username`, `timestamp` and `website`, where `username[i]` visited `website[i]` at time `timestamp[i]` - find the most visited 3-sequence: an ordered triple of websites visited by the same user in time order. Each user counts a given triple at most once, and ties go to the lexicographically smallest triple.",
  example: {
    input:
      'username = ["joe","joe","joe","james","james","james","james","mary","mary","mary"], timestamp = [1,2,3,4,5,6,7,8,9,10], website = ["home","about","career","home","cart","maps","home","home","about","career"]',
    output: '["home","about","career"]',
    explanation:
      "joe and mary both visited home → about → career in that order; every other triple was visited by a single user.",
  },
  tags: ["Array", "Hash Table", "Sorting", "Premium"],
  approaches: [
    {
      id: "all-triples",
      name: "Every triple of events",
      tagline: "The most literal solution: inspect all C(n,3) combinations of visits and keep the same-user ones.",
      time: "O(n³)",
      space: "O(n³)",
      pseudocode: [
        "events = sort (time, user, site)",
        "seen, count = set(), {}",
        "for i < j < k over events:",
        "    if the 3 users differ: skip",
        "    triple = (site[i], site[j], site[k])",
        "    if (user, triple) in seen: skip",
        "    seen.add(...); count[triple] += 1",
        "return min(count, key=(-count, triple))",
      ],
      code: `def most_visited_pattern(username, timestamp, website):
    events = sorted(zip(timestamp, username, website))
    seen = set()
    count = {}
    for i in range(len(events)):
        for j in range(i + 1, len(events)):
            for k in range(j + 1, len(events)):
                users = (events[i][1], events[j][1], events[k][1])
                if users[0] != users[1] or users[1] != users[2]:
                    continue
                user = users[0]
                triple = (events[i][2], events[j][2], events[k][2])
                if (user, triple) in seen:
                    continue
                seen.add((user, triple))
                count[triple] = count.get(triple, 0) + 1
    return list(min(count, key=lambda p: (-count[p], p)))`,
      steps: [
        {
          title: "Sort the visits by time",
          body:
            "A 3-sequence is ordered, so first line every visit up chronologically: `events` holds `(time, user, site)` tuples sorted by timestamp.\n\nThe canonical input is already in order, so event index i matches the i-th entry of each input array.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "timestamp",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
            },
            {
              kind: "array",
              label: "website",
              values: ["home", "about", "career", "home", "cart", "maps", "home", "home", "about", "career"],
              indexLabels: ["joe", "joe", "joe", "james", "james", "james", "james", "mary", "mary", "mary"],
              caption: "the small label under each website is its user · index = time order",
            },
          ],
        },
        {
          title: "How many triples?",
          body:
            "The three nested loops try every choice of three event indexes `i < j < k`. For n = 10 events that is **C(10,3)** candidates.\n\nCompute it before doing anything: `10·9·8 / 6 = 120` triples will be inspected.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "calc", label: "C(n, 3)", left: "10 × 9 × 8", op: "÷", right: "6", result: "120" },
            {
              kind: "vars",
              items: [
                { name: "n", value: "10" },
                { name: "triples", value: "120" },
              ],
            },
          ],
        },
        {
          title: "i=0, j=1, k=2: read the users",
          body:
            "The very first triple is events 0, 1 and 2. Before deciding anything, read who they belong to: joe, joe, joe.\n\nTheir sites, in time order, are home → about → career.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "website",
              values: ["home", "about", "career", "home", "cart", "maps", "home", "home", "about", "career"],
              states: { 0: "active", 1: "active", 2: "active" },
              connectors: [
                { from: 0, to: 1, tone: "amber" },
                { from: 1, to: 2, tone: "amber" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "user[i]", value: "joe" },
                { name: "user[j]", value: "joe" },
                { name: "user[k]", value: "joe" },
              ],
            },
          ],
        },
        {
          title: "All joe → record the triple",
          body:
            "The three users are equal, so this is a valid pattern. `(home, about, career)` is not in `seen` yet: add `(joe, triple)` to `seen` and raise its count from 0 to 1.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "seen",
              entries: [{ key: "joe · home → about → career", value: "counted", state: "new" }],
            },
            { kind: "hash", label: "count", entries: [{ key: "home → about → career", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i=0, j=1, k=3: users differ → skip",
          body:
            "The loops advance k to 3. Read the users again: joe, joe, james.\n\nThey are not all the same, so `continue` throws this triple away - no triple is formed and nothing is counted.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "website",
              values: ["home", "about", "career", "home", "cart", "maps", "home", "home", "about", "career"],
              states: { 0: "muted", 1: "muted", 3: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: "user[i]", value: "joe" },
                { name: "user[j]", value: "joe" },
                { name: "user[k]", value: "james", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "After all 120 triples",
          body:
            "Only 6 triples survive the same-user filter: 1 from joe, 1 from mary, and 4 from james - his 4 visits give `C(4,3) = 4` triples.\n\nmary's triple is home → about → career too, but `seen` is keyed by `(user, triple)`, so she adds a second vote: that count becomes 2. Every james triple has count 1.",
          pseudoLine: 7,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "james's triples", left: "4 × 3 × 2", op: "÷", right: "6", result: "4" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "home → about → career", value: "2", state: "found" },
                { key: "home → cart → maps", value: "1" },
                { key: "home → cart → home", value: "1" },
                { key: "home → maps → home", value: "1" },
                { key: "cart → maps → home", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pick the winner",
          body:
            "The key `(-count[p], p)` orders by count descending, then by pattern ascending. Reading the counts: 2 beats every 1, so home → about → career wins outright - the lexicographic tie-break is only a safety net.\n\nReturn it as a list.",
          pseudoLine: 8,
          codeLine: 17,
          note: {
            kind: "tip",
            title: "Why -count?",
            text: "min picks the smallest key, so negating the count makes the biggest count come first; equal counts fall back to comparing the triples themselves.",
          },
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "home → about → career", value: "2", state: "found" },
                { key: "home → cart → maps", value: "1", state: "muted" },
                { key: "home → cart → home", value: "1", state: "muted" },
                { key: "home → maps → home", value: "1", state: "muted" },
                { key: "cart → maps → home", value: "1", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: '["home", "about", "career"]', sub: "2 users · the maximum" },
          ],
        },
      ],
    },
    {
      id: "group-by-user",
      name: "Group by user, then triples",
      tagline: "Sort once, bucket each user's visits, then only combine visits that belong together.",
      time: "O(n³)",
      space: "O(n³)",
      pseudocode: [
        "events = sort (time, user, site)",
        "for each event: visits[user].append(site)",
        "count = {}",
        "for user, sites in visits:",
        "    seen = all i<j<k triples of sites",
        "    for triple in seen: count[triple] += 1",
        "return min(count, key=(-count, triple))",
      ],
      code: `def most_visited_pattern(username, timestamp, website):
    events = sorted(zip(timestamp, username, website))
    visits = {}
    for _, user, site in events:
        visits.setdefault(user, []).append(site)
    count = {}
    for user, sites in visits.items():
        seen = set()
        for i in range(len(sites)):
            for j in range(i + 1, len(sites)):
                for k in range(j + 1, len(sites)):
                    seen.add((sites[i], sites[j], sites[k]))
        for triple in seen:
            count[triple] = count.get(triple, 0) + 1
    return list(min(count, key=lambda p: (-count[p], p)))`,
      steps: [
        {
          title: "Sort the events",
          body:
            "Same first move: sort `(time, user, site)` so each user's visits can be read in chronological order.\n\nEverything after this works one user at a time.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "website (sorted by time)",
              values: ["home", "about", "career", "home", "cart", "maps", "home", "home", "about", "career"],
              indexLabels: ["joe", "joe", "joe", "james", "james", "james", "james", "mary", "mary", "mary"],
            },
          ],
        },
        {
          title: "Bucket the visits per user",
          body:
            "Walk the sorted events once and append each site to its user's list. Now joe's visits sit next to each other instead of being mixed with everyone else's.\n\njames visited home twice - both copies stay in his list, in order.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "visits",
              entries: [
                { key: "joe", value: "home, about, career", state: "new" },
                { key: "james", value: "home, cart, maps, home", state: "new" },
                { key: "mary", value: "home, about, career", state: "new" },
              ],
            },
          ],
        },
        {
          title: "joe: 3 visits → 1 triple",
          body:
            "For each user, the three loops now only combine that user's own visits. joe has 3 visits, so there is `C(3,3) = 1` triple: home → about → career.\n\nIt goes into a per-user `seen` set first - a user who repeats a triple must count it once.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "joe's triples", left: "3 × 2 × 1", op: "÷", right: "6", result: "1" },
            { kind: "hash", label: "seen (joe)", entries: [{ key: "home → about → career", value: "✓", state: "new" }] },
          ],
        },
        {
          title: "joe's vote lands in count",
          body:
            "After joe's set is built, each triple in it gets one vote: `count[home → about → career] = 1`.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [{ kind: "hash", label: "count", entries: [{ key: "home → about → career", value: "1", state: "new" }] }],
        },
        {
          title: "james: 4 visits → 4 triples",
          body:
            "james has 4 visits, so `C(4,3) = 4` triples. Notice how much smaller this is than the global scan: the loops never even look at another user's events.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            { kind: "calc", label: "james's triples", left: "4 × 3 × 2", op: "÷", right: "6", result: "4" },
            {
              kind: "hash",
              label: "seen (james)",
              entries: [
                { key: "home → cart → maps", value: "✓" },
                { key: "home → cart → home", value: "✓" },
                { key: "home → maps → home", value: "✓" },
                { key: "cart → maps → home", value: "✓" },
              ],
            },
          ],
        },
        {
          title: "mary votes again → count 2",
          body:
            "mary's list is home → about → career, the same triple joe had. Counts are global, so her vote adds on top of joe's: `1 + 1 = 2`.\n\nThe four james triples each stay at 1.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "home → about → career", value: "2", state: "found" },
                { key: "home → cart → maps", value: "1" },
                { key: "home → cart → home", value: "1" },
                { key: "home → maps → home", value: "1" },
                { key: "cart → maps → home", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Return the best triple",
          body:
            "The winner is the triple with the highest count, breaking ties lexicographically: `min(count, key=(-count[p], p))`.\n\nhome → about → career has 2, everything else 1 - no tie to break.",
          pseudoLine: 7,
          codeLine: 15,
          visual: [
            { kind: "answer", label: "return", value: '["home", "about", "career"]', sub: "O(n³) time · O(n³) space" },
          ],
        },
      ],
    },
    {
      id: "combinations-counter",
      name: "Combinations + Counter",
      tagline: "One line per user: dedupe the triples with a set, merge counters, then pick the best key.",
      time: "O(n³)",
      space: "O(n³)",
      pseudocode: [
        "visits = sites per user, in time order",
        "count = Counter()",
        "for sites in visits.values():",
        "    count += Counter(set(combinations(sites, 3)))",
        "return list(min(count, key=lambda p: (-count[p], p)))",
      ],
      code: `from itertools import combinations
from collections import Counter

def most_visited_pattern(username, timestamp, website):
    visits = {}
    for t, user, site in sorted(zip(timestamp, username, website)):
        visits.setdefault(user, []).append(site)
    count = Counter()
    for sites in visits.values():
        count += Counter(set(combinations(sites, 3)))
    return list(min(count, key=lambda p: (-count[p], p)))`,
      steps: [
        {
          title: "Group the visits",
          body:
            "`sorted(zip(...))` sorts the events by timestamp and the loop buckets each site under its user - the same grouping as before, in three lines.\n\n`visits` is now user → ordered list of sites.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "visits",
              entries: [
                { key: "joe", value: "home, about, career" },
                { key: "james", value: "home, cart, maps, home" },
                { key: "mary", value: "home, about, career" },
              ],
            },
          ],
        },
        {
          title: "joe: 3 choose 3 = 1",
          body:
            "`combinations(sites, 3)` yields every ordered triple of indexes - for 3 visits that is `3·2·1 / 6 = 1` triple.\n\n`set(...)` removes duplicates within the user, and `Counter` turns the set into {triple: 1}, which is added to the running total.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "C(3,3)", left: "3 × 2 × 1", op: "÷", right: "6", result: "1" },
            {
              kind: "hash",
              label: "count after joe",
              entries: [{ key: "home → about → career", value: "1", state: "new" }],
            },
          ],
        },
        {
          title: "james: 4 choose 3 = 4",
          body:
            "For 4 visits, `C(4,3) = 4` triples come out of the combinations. They are all distinct, so `set` keeps all four.\n\nEach will contribute 1 to the global counter.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "C(4,3)", left: "4 × 3 × 2", op: "÷", right: "6", result: "4" },
            {
              kind: "hash",
              label: "james's triples",
              entries: [
                { key: "home → cart → maps", value: "1" },
                { key: "home → cart → home", value: "1" },
                { key: "home → maps → home", value: "1" },
                { key: "cart → maps → home", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Merge the counters",
          body:
            "`count += Counter(...)` adds matching keys and keeps the rest. After joe and james, `count` has 5 patterns - one at 1 from joe, four at 1 from james.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "home → about → career", value: "1" },
                { key: "home → cart → maps", value: "1" },
                { key: "home → cart → home", value: "1" },
                { key: "home → maps → home", value: "1" },
                { key: "cart → maps → home", value: "1" },
              ],
            },
          ],
        },
        {
          title: "mary adds one more vote",
          body:
            "mary's single triple matches joe's, and Counter addition does exactly what a hand-written `count[t] += 1` would: `1 + 1 = 2`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            { kind: "calc", left: "1", op: "+", right: "1", result: "2" },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "home → about → career", value: "2", state: "found" },
                { key: "home → cart → maps", value: "1" },
                { key: "home → cart → home", value: "1" },
                { key: "home → maps → home", value: "1" },
                { key: "cart → maps → home", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pick min by (-count, pattern)",
          body:
            "Comparing the keys as tuples: the maximum count is 2, so `(-2, triple)` is smaller than every `(-1, triple)` - the winner is decided by count alone.\n\nIf two patterns tied, Python would compare the triples element by element and keep the lexicographically smallest.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "home → about → career", value: "2", state: "found" },
                { key: "home → cart → maps", value: "1", state: "muted" },
                { key: "home → cart → home", value: "1", state: "muted" },
                { key: "home → maps → home", value: "1", state: "muted" },
                { key: "cart → maps → home", value: "1", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: '["home", "about", "career"]', sub: "O(n³) time · O(n³) space" },
          ],
        },
      ],
    },
  ],
};
