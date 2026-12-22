import type { Lesson } from "../../lib/types";

export const designMovieRentalSystem: Lesson = {
  question: 1912,
  statement:
    "Design a movie rental system with `n` shops numbered `0..n-1`. Each entry `[shop, movie, price]` means that shop stocks that movie at that price. Implement `search(movie)` - up to 5 shops where the movie is currently unrented, cheapest first, ties by shop; `rent(shop, movie)`; `drop(shop, movie)`; and `report()` - up to 5 rented `[shop, movie]` pairs, cheapest first, ties by shop, then movie.",
  example: {
    input:
      '["MovieRentingSystem","search","rent","rent","report","drop","search"] [[3,[[0,1,5],[0,2,6],[0,3,7],[1,1,4],[1,2,7],[2,1,5]]],[1],[0,1],[1,2],[],[1,2],[2]]',
    output: "[null,[1,0,2],null,null,[[0,1],[1,2]],null,[0,1]]",
    explanation:
      "Movie 1 is stocked at shops 1 (price 4), 0 (5) and 2 (5), so search(1) = [1, 0, 2]. After renting (0, 1) and (1, 2), report() = [[0, 1], [1, 2]]. Dropping (1, 2) puts movie 2 back at shop 1, so search(2) = [0, 1] - price 6 before 7.",
  },
  tags: ["Design", "Hash Table", "Heap (Priority Queue)", "Ordered Set"],
  approaches: [
    {
      id: "lists-linear-scans",
      name: "Dict + linear scans",
      tagline: "Keep offers in plain lists and sort or scan them on every call.",
      time: "search O(k log k) · report O(r log r) · rent/drop O(k + r)",
      space: "O(e)",
      pseudocode: [
        "price = {}                    # (shop, movie) -> price",
        "available = {}                # movie -> [(price, shop)]",
        "rented = []                   # [(price, shop, movie)]",
        "for shop, movie, p in entries:",
        "    price[shop, movie] = p",
        "    available.setdefault(movie, []).append((p, shop))",
        "search(movie):",
        "    return [shop for price, shop in sorted(available[movie])[:5]]",
        "rent(shop, movie):",
        "    p = price[shop, movie]",
        "    available[movie].remove((p, shop))",
        "    rented.append((p, shop, movie))",
        "drop(shop, movie):",
        "    p = price[shop, movie]",
        "    available[movie].append((p, shop))",
        "    rented.remove((p, shop, movie))",
        "report():",
        "    return [[shop, movie] for price, shop, movie in sorted(rented)[:5]]",
      ],
      code: `class MovieRentingSystem:
    def __init__(self, n, entries):
        self.price = {(s, m): p for s, m, p in entries}
        self.available = {}
        self.rented = []
        for s, m, p in entries:
            self.available.setdefault(m, []).append((p, s))

    def search(self, movie):
        return [s for _, s in sorted(self.available.get(movie, []))[:5]]

    def rent(self, shop, movie):
        p = self.price[shop, movie]
        self.available[movie].remove((p, shop))
        self.rented.append((p, shop, movie))

    def drop(self, shop, movie):
        p = self.price[shop, movie]
        self.available[movie].append((p, shop))
        self.rented.remove((p, shop, movie))

    def report(self):
        return [[s, m] for _, s, m in sorted(self.rented)[:5]]`,
      steps: [
        {
          title: "Three plain containers",
          body:
            "`available` groups offers by movie as `(price, shop)`, `rented` starts empty, and `price` answers what a given shop charges for a movie in O(1).\n\nEverything is appended in input order - nothing is kept sorted yet. The shop count `n` is never needed because every structure is keyed by `(shop, movie)`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "entries",
              rows: [
                [0, 1, 5],
                [0, 2, 6],
                [0, 3, 7],
                [1, 1, 4],
                [1, 2, 7],
                [2, 1, 5],
              ],
              caption: "each row is [shop, movie, price]",
            },
            {
              kind: "hash",
              label: "available · movie → offers (price, shop)",
              entries: [
                { key: "movie 1", value: "(5, 0) (4, 1) (5, 2)" },
                { key: "movie 2", value: "(6, 0) (7, 1)" },
                { key: "movie 3", value: "(7, 0)" },
              ],
            },
          ],
        },
        {
          title: "search(1): sort the offers",
          body:
            "`available[1]` holds `(5, 0), (4, 1), (5, 2)` in input order.\n\n`search` sorts them. Because each offer is `(price, shop)`, tuple order puts the cheapest first and breaks price ties by the smaller shop.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "available[1] · (price, shop)",
              values: ["(5, 0)", "(4, 1)", "(5, 2)"],
              states: { 0: "active", 1: "active", 2: "active" },
              caption: "stored order",
            },
          ],
        },
        {
          title: "Cheapest first → [1, 0, 2]",
          body:
            "Sorted: `(4, 1), (5, 0), (5, 2)`, so the shops are `[1, 0, 2]`.\n\nShop 1 leads at price 4; shops 0 and 2 tie at 5, and 0 wins the tie. The slice `[:5]` keeps at most five shops.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "sorted offers",
              values: ["(4, 1)", "(5, 0)", "(5, 2)"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "vars", items: [{ name: "returned", value: "[1, 0, 2]", state: "found" }] },
          ],
        },
        {
          title: "rent(0, 1): look up the price",
          body:
            "The key `(shop, movie) = (0, 1)` maps to price 5 in the `price` dict.\n\nOne hash lookup replaces a scan through `entries`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "price · (shop, movie) → price",
              entries: [
                { key: "(0, 1)", value: "5", state: "found" },
                { key: "(0, 2)", value: "6" },
                { key: "(0, 3)", value: "7" },
                { key: "(1, 1)", value: "4" },
                { key: "(1, 2)", value: "7" },
                { key: "(2, 1)", value: "5" },
              ],
            },
            { kind: "vars", items: [{ name: "p", value: "5", state: "found" }] },
          ],
        },
        {
          title: "Remove (5, 0) from movie 1",
          body:
            "The offer `(price, shop) = (5, 0)` is deleted from `available[1]`.\n\nMovie 1 now offers only `(4, 1)` and `(5, 2)` - the list shrinks but keeps its input order.",
          pseudoLine: 11,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "available · movie → offers",
              entries: [
                { key: "movie 1", value: "(4, 1) (5, 2)", state: "active" },
                { key: "movie 2", value: "(6, 0) (7, 1)" },
                { key: "movie 3", value: "(7, 0)" },
              ],
            },
            { kind: "vars", items: [{ name: "removed", value: "(5, 0)", state: "muted" }] },
          ],
        },
        {
          title: "Append (5, 0, 1) to rented",
          body:
            "`rented` stores full triples `(price, shop, movie)` so `report` can sort by price first.\n\nAppending is O(1), but the list is unordered - `report` will have to sort it.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "rented · (price, shop, movie)",
              values: ["(5, 0, 1)"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "rent(1, 2): same three moves",
          body:
            "Price lookup gives 7, `(7, 1)` leaves `available[2]`, and `(7, 1, 2)` joins `rented`.\n\nMovie 2 is left with a single offer, `(6, 0)`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "available · movie → offers",
              entries: [
                { key: "movie 1", value: "(4, 1) (5, 2)" },
                { key: "movie 2", value: "(6, 0)", state: "active" },
                { key: "movie 3", value: "(7, 0)" },
              ],
            },
            {
              kind: "array",
              label: "rented · (price, shop, movie)",
              values: ["(5, 0, 1)", "(7, 1, 2)"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "report(): sort the rented list",
          body:
            "Sorting the triples by `(price, shop, movie)` gives `(5, 0, 1)` then `(7, 1, 2)`.\n\nKeeping only `[shop, movie]` yields `[[0, 1], [1, 2]]`.",
          pseudoLine: 18,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "rented sorted",
              values: ["(5, 0, 1)", "(7, 1, 2)"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "vars", items: [{ name: "report", value: "[[0, 1], [1, 2]]", state: "found" }] },
          ],
        },
        {
          title: "drop(1, 2): undo the rent",
          body:
            "Price 7 is looked up again, `(7, 1)` returns to `available[2]`, and `(7, 1, 2)` is removed from `rented`.\n\nBoth removals scan their lists linearly.",
          pseudoLine: 15,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "available · movie → offers",
              entries: [
                { key: "movie 1", value: "(4, 1) (5, 2)" },
                { key: "movie 2", value: "(6, 0) (7, 1)", state: "active" },
                { key: "movie 3", value: "(7, 0)" },
              ],
            },
            {
              kind: "array",
              label: "rented · (price, shop, movie)",
              values: ["(5, 0, 1)"],
            },
          ],
        },
        {
          title: "search(2) → [0, 1]",
          body:
            "Movie 2 now has `(6, 0)` and `(7, 1)`: shop 0 is cheaper, so `[0, 1]`.\n\nEverything works, but every call re-sorts or re-scans. The next approach keeps the data ordered at all times.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "available[2] · (price, shop)",
              values: ["(6, 0)", "(7, 1)"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "search returns", value: "[0, 1]", sub: "canonical call sequence" },
          ],
        },
      ],
    },
    {
      id: "sorted-lists",
      name: "Sorted lists",
      tagline: "Keep every offer list ordered on insert so search and report are slices.",
      time: "O(log e) per operation",
      space: "O(e)",
      pseudocode: [
        "price = {}                    # (shop, movie) -> price",
        "available = {}                # movie -> SortedList[(price, shop)]",
        "rented = SortedList()         # [(price, shop, movie)]",
        "for shop, movie, p in entries:",
        "    price[shop, movie] = p",
        "    available.setdefault(movie, SortedList()).add((p, shop))",
        "search(movie):",
        "    return first 5 shops of available[movie]",
        "rent(shop, movie):",
        "    available[movie].remove((price[shop, movie], shop))",
        "    rented.add((price[shop, movie], shop, movie))",
        "drop(shop, movie):",
        "    available[movie].add((price[shop, movie], shop))",
        "    rented.remove((price[shop, movie], shop, movie))",
        "report():",
        "    return first 5 (shop, movie) of rented",
      ],
      code: `from sortedcontainers import SortedList

class MovieRentingSystem:
    def __init__(self, n, entries):
        self.price = {(s, m): p for s, m, p in entries}
        self.available = {}
        self.rented = SortedList()
        for s, m, p in entries:
            self.available.setdefault(m, SortedList()).add((p, s))

    def search(self, movie):
        return [s for _, s in self.available.get(movie, [])[:5]]

    def rent(self, shop, movie):
        p = self.price[shop, movie]
        self.available[movie].remove((p, shop))
        self.rented.add((p, shop, movie))

    def drop(self, shop, movie):
        p = self.price[shop, movie]
        self.available[movie].add((p, shop))
        self.rented.remove((p, shop, movie))

    def report(self):
        return [[s, m] for _, s, m in self.rented[:5]]`,
      steps: [
        {
          title: "Sorted on every insert",
          body:
            "`SortedList` keeps its items ordered through every add and remove. After the loop `available[1]` is already `(4, 1), (5, 0), (5, 2)` - the ordering is maintained during insertion, not rebuilt during search.\n\nThe shop count `n` is still unused: keys are `(shop, movie)`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "available · movie → sorted offers",
              entries: [
                { key: "movie 1", value: "(4, 1) (5, 0) (5, 2)", state: "found" },
                { key: "movie 2", value: "(6, 0) (7, 1)" },
                { key: "movie 3", value: "(7, 0)" },
              ],
            },
            { kind: "vars", items: [{ name: "rented", value: "SortedList()", state: "muted" }] },
          ],
        },
        {
          title: "search(1): just slice",
          body:
            "No sort call: the first five items of the ordered list are the five cheapest shops - here `(4, 1), (5, 0), (5, 2)` → `[1, 0, 2]`.\n\nEach index access is O(log n), so the slice stays cheap even for huge inputs.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "available · movie → sorted offers",
              entries: [
                { key: "movie 1", value: "(4, 1) (5, 0) (5, 2)", state: "found" },
                { key: "movie 2", value: "(6, 0) (7, 1)" },
                { key: "movie 3", value: "(7, 0)" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "[1, 0, 2]", state: "found" }] },
          ],
        },
        {
          title: "rent(0, 1): remove + add",
          body:
            "`available[1].remove((5, 0))` and `rented.add((5, 0, 1))` each take O(log e) and leave both structures sorted.\n\nNo scan, no re-sort - the price comes from the same dict as before.",
          pseudoLine: 10,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "available · movie → sorted offers",
              entries: [
                { key: "movie 1", value: "(4, 1) (5, 2)", state: "active" },
                { key: "movie 2", value: "(6, 0) (7, 1)" },
                { key: "movie 3", value: "(7, 0)" },
              ],
            },
            {
              kind: "array",
              label: "rented · sorted (price, shop, movie)",
              values: ["(5, 0, 1)"],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "rent(1, 2): the lists stay ordered",
          body:
            "Removing `(7, 1)` from movie 2 and adding `(7, 1, 2)` keeps every invariant: `rented` remains ordered by `(price, shop, movie)` automatically.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "available · movie → sorted offers",
              entries: [
                { key: "movie 1", value: "(4, 1) (5, 2)" },
                { key: "movie 2", value: "(6, 0)", state: "active" },
                { key: "movie 3", value: "(7, 0)" },
              ],
            },
            {
              kind: "array",
              label: "rented · sorted (price, shop, movie)",
              values: ["(5, 0, 1)", "(7, 1, 2)"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "report(): read the first five",
          body:
            "`rented[:5]` is already in answer order: `(5, 0, 1)` then `(7, 1, 2)` → `[[0, 1], [1, 2]]`.\n\nCompare with the previous approach, where report had to sort the whole list.",
          pseudoLine: 16,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "rented · sorted",
              values: ["(5, 0, 1)", "(7, 1, 2)"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "vars", items: [{ name: "report", value: "[[0, 1], [1, 2]]", state: "found" }] },
          ],
        },
        {
          title: "drop(1, 2): add back, remove",
          body:
            "`available[2].add((7, 1))` and `rented.remove((7, 1, 2))` - again O(log e) each, and both structures remain sorted.",
          pseudoLine: 13,
          codeLine: 21,
          visual: [
            {
              kind: "hash",
              label: "available · movie → sorted offers",
              entries: [
                { key: "movie 1", value: "(4, 1) (5, 2)" },
                { key: "movie 2", value: "(6, 0) (7, 1)", state: "active" },
                { key: "movie 3", value: "(7, 0)" },
              ],
            },
            {
              kind: "array",
              label: "rented · sorted",
              values: ["(5, 0, 1)"],
            },
          ],
        },
        {
          title: "search(2) → [0, 1]",
          body:
            "Movie 2's sorted offers are `(6, 0), (7, 1)` → shops `[0, 1]`.\n\nEvery operation is now logarithmic - this is the design of the reference solution.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "available[2]",
              values: ["(6, 0)", "(7, 1)"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "search returns", value: "[0, 1]", sub: "O(log e) per operation" },
          ],
        },
      ],
    },
    {
      id: "heaps-lazy-deletion",
      name: "Heaps + lazy deletion",
      tagline: "Use min-heaps for the cheapest offer and skip stale entries only when they surface.",
      time: "O(log e) amortized per operation",
      space: "O(e)",
      pseudocode: [
        "price = {}                    # (shop, movie) -> price",
        "available = {}                # movie -> min-heap[(price, shop)]",
        "rented = []                   # min-heap[(price, shop, movie)]",
        "rented_set = set()            # (shop, movie) rented right now",
        "for shop, movie, p in entries:",
        "    price[shop, movie] = p",
        "    heappush(available[movie], (p, shop))",
        "search(movie):",
        "    pop offers until 5 unrented: skip rented ones, collect the rest",
        "    push everything popped back",
        "    return the shops of the collected offers",
        "rent(shop, movie):",
        "    rented_set.add((shop, movie))",
        "    heappush(rented, (price[shop, movie], shop, movie))",
        "drop(shop, movie):",
        "    rented_set.remove((shop, movie))",
        "report():",
        "    pop rented entries until 5 valid: discard dropped ones",
        "    push the valid ones back",
        "    return their (shop, movie) pairs",
      ],
      code: `from heapq import heappush, heappop

class MovieRentingSystem:
    def __init__(self, n, entries):
        self.price = {(s, m): p for s, m, p in entries}
        self.available = {}            # movie -> min-heap of (price, shop)
        self.rented = []               # min-heap of (price, shop, movie)
        self.rented_set = set()        # (shop, movie) rented right now
        for s, m, p in entries:
            heappush(self.available.setdefault(m, []), (p, s))

    def search(self, movie):
        heap, top, popped = self.available.get(movie, []), [], []
        while heap and len(top) < 5:
            offer = heappop(heap)
            popped.append(offer)
            if (offer[1], movie) not in self.rented_set:
                top.append(offer)
        for offer in popped:
            heappush(heap, offer)
        return [s for _, s in top]

    def rent(self, shop, movie):
        self.rented_set.add((shop, movie))
        heappush(self.rented, (self.price[shop, movie], shop, movie))

    def drop(self, shop, movie):
        self.rented_set.discard((shop, movie))

    def report(self):
        top, seen = [], set()
        while self.rented and len(top) < 5:
            item = heappop(self.rented)
            if item[1:] in self.rented_set and item[1:] not in seen:
                seen.add(item[1:])
                top.append(item)
        for item in top:
            heappush(self.rented, item)
        return [[s, m] for _, s, m in top]`,
      steps: [
        {
          title: "Heaps, not sorted lists",
          body:
            "A heap gives the minimum in O(1) and insert or pop-min in O(log n), but it is only *partially* ordered - just the root is guaranteed smallest.\n\n`available` maps each movie to its own heap, `rented` is one global heap, and `rented_set` records which `(shop, movie)` pairs are out right now.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "available · movie → heap array",
              entries: [
                { key: "movie 1", value: "(4, 1) (5, 0) (5, 2)", state: "active" },
                { key: "movie 2", value: "(6, 0) (7, 1)" },
                { key: "movie 3", value: "(7, 0)" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "rented_set", value: "{}" },
                { name: "rented heap", value: "empty", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "search(1): pop the cheapest",
          body:
            "Pop the root three times: `(4, 1)`, then `(5, 0)`, then `(5, 2)`. Each is unrented, so each joins `top`.\n\nThe heap empties before five offers are found.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "popped from movie 1",
              values: ["(4, 1)", "(5, 0)", "(5, 2)"],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "heap order surfaced the minimum first",
            },
            { kind: "vars", items: [{ name: "len(top)", value: "3" }, { name: "len(popped)", value: "3" }] },
          ],
        },
        {
          title: "Push them back, return [1, 0, 2]",
          body:
            "Popping was only for reading - everything popped is pushed back, so the heap is unchanged.\n\nThe collected shops are already cheapest-first: `[1, 0, 2]`.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            {
              kind: "hash",
              label: "available · movie → heap array",
              entries: [
                { key: "movie 1", value: "(4, 1) (5, 0) (5, 2)", state: "found" },
                { key: "movie 2", value: "(6, 0) (7, 1)" },
                { key: "movie 3", value: "(7, 0)" },
              ],
            },
            { kind: "vars", items: [{ name: "returned", value: "[1, 0, 2]", state: "found" }] },
          ],
        },
        {
          title: "rent(0, 1): mark and push",
          body:
            "Add `(0, 1)` to `rented_set` and push `(5, 0, 1)` onto the rented heap.\n\nThe old `(5, 0)` entry stays inside movie 1's heap - removing arbitrary heap items is expensive, so it becomes a stale copy that `search` skips.",
          pseudoLine: 13,
          codeLine: 24,
          visual: [
            {
              kind: "hash",
              label: "available · movie → heap array",
              entries: [
                { key: "movie 1", value: "(4, 1) (5, 0) (5, 2)", state: "active" },
                { key: "movie 2", value: "(6, 0) (7, 1)" },
                { key: "movie 3", value: "(7, 0)" },
              ],
            },
            {
              kind: "array",
              label: "rented heap",
              values: ["(5, 0, 1)"],
              states: { 0: "found" },
            },
            { kind: "vars", items: [{ name: "rented_set", value: "{(0, 1)}", state: "found" }] },
          ],
        },
        {
          title: "rent(1, 2): push (7, 1, 2)",
          body:
            "The set grows to `{(0, 1), (1, 2)}` and the rented heap receives `(7, 1, 2)` after `(5, 0, 1)`.\n\nIts root is still the cheapest rental.",
          pseudoLine: 14,
          codeLine: 25,
          visual: [
            {
              kind: "array",
              label: "rented heap",
              values: ["(5, 0, 1)", "(7, 1, 2)"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "vars", items: [{ name: "rented_set", value: "{(0, 1), (1, 2)}", state: "found" }] },
          ],
        },
        {
          title: "report(): pop the cheapest pair",
          body:
            "Pop `(5, 0, 1)`: `(0, 1)` is still rented → keep. Pop `(7, 1, 2)`: also rented → keep.\n\nA dropped pair, by contrast, would be discarded here forever.",
          pseudoLine: 18,
          codeLine: 33,
          visual: [
            {
              kind: "array",
              label: "popped from rented heap",
              values: ["(5, 0, 1)", "(7, 1, 2)"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "vars", items: [{ name: "kept", value: "2" }] },
          ],
        },
        {
          title: "Push back → [[0, 1], [1, 2]]",
          body:
            "The kept items are pushed back, so the heap survives the read.\n\nMapping each triple to `[shop, movie]`: `[[0, 1], [1, 2]]`.",
          pseudoLine: 20,
          codeLine: 39,
          visual: [
            {
              kind: "array",
              label: "rented heap",
              values: ["(5, 0, 1)", "(7, 1, 2)"],
            },
            { kind: "vars", items: [{ name: "report", value: "[[0, 1], [1, 2]]", state: "found" }] },
          ],
        },
        {
          title: "drop(1, 2): only the set changes",
          body:
            "`rented_set.discard((1, 2))` is the whole operation - O(1).\n\nThe heap entry `(7, 1, 2)` is now stale and will be discarded at the next report. Meanwhile the original `(7, 1)` entry in movie 2's heap becomes valid again, so nothing is pushed.",
          pseudoLine: 16,
          codeLine: 28,
          visual: [
            {
              kind: "hash",
              label: "available · movie → heap array",
              entries: [
                { key: "movie 1", value: "(4, 1) (5, 0) (5, 2)" },
                { key: "movie 2", value: "(6, 0) (7, 1)", state: "active" },
                { key: "movie 3", value: "(7, 0)" },
              ],
            },
            { kind: "vars", items: [{ name: "rented_set", value: "{(0, 1)}", state: "found" }] },
          ],
        },
        {
          title: "search(2) → [0, 1]",
          body:
            "Movie 2's heap still holds `(6, 0)` and `(7, 1)`; both are unrented, so the answer is `[0, 1]`.\n\nLazy deletion makes each operation amortized O(log e): stale entries are cleaned only when they surface.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "popped from movie 2",
              values: ["(6, 0)", "(7, 1)"],
              states: { 0: "found", 1: "found" },
            },
            { kind: "answer", label: "search returns", value: "[0, 1]", sub: "O(log e) amortized per operation" },
          ],
        },
      ],
    },
  ],
};
