import type { Lesson } from "../../lib/types";

export const filterRestaurantsByVeganFriendlyPriceAndDistance: Lesson = {
  question: 1333,
  statement:
    "Given `restaurants` where `restaurants[i] = [id, rating, veganFriendly, price, distance]`, keep the restaurants that pass three filters - vegan-friendly (only enforced when the `veganFriendly` argument is 1), `price <= maxPrice`, `distance <= maxDistance` - and return their ids ordered by rating from highest to lowest, breaking ties by id from highest to lowest.",
  example: {
    input:
      "restaurants = [[1,4,1,40,10],[2,8,0,50,5],[3,8,1,30,4],[4,10,0,10,3],[5,1,1,15,1]], veganFriendly = 1, maxPrice = 50, maxDistance = 10",
    output: "[3, 1, 5]",
    explanation:
      "Restaurants 1, 3 and 5 are vegan-friendly and within price and distance. Their ratings are 4, 8 and 1, so the order is 3, 1, 5.",
  },
  tags: ["Array", "Sorting"],
  approaches: [
    {
      id: "sort-then-filter",
      name: "Sort first, then filter",
      tagline: "Put every restaurant in final order once, then walk the list and keep the ones that pass.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "ordered = sorted(restaurants, key=(-rating, -id))",
        "result = []",
        "for r in ordered:",
        "    if veganFriendly and not r.vegan: skip",
        "    if r.price > maxPrice or r.distance > maxDistance: skip",
        "    result.append(r.id)",
        "return result",
      ],
      code: `def filter_restaurants(restaurants, vegan_friendly, max_price, max_distance):
    ordered = sorted(restaurants, key=lambda r: (-r[1], -r[0]))
    result = []
    for r in ordered:
        if vegan_friendly and r[2] == 0:
            continue
        if r[3] > max_price or r[4] > max_distance:
            continue
        result.append(r[0])
    return result`,
      steps: [
        {
          title: "Sort everything first",
          body:
            "The output must be ordered by rating (highest first), then by id (highest first). So the laziest plan is: sort **all** restaurants that way once, then just keep the ones that pass the filters.\n\nThe table below is already in that order - note that id 4 (rating 10) is on top and id 5 (rating 1) at the bottom.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "ordered",
              rows: [
                ["id", "rating", "vegan", "price", "dist"],
                [4, 10, 0, 10, 3],
                [3, 8, 1, 30, 4],
                [2, 8, 0, 50, 5],
                [1, 4, 1, 40, 10],
                [5, 1, 1, 15, 1],
              ],
              caption: "sorted by (-rating, -id)",
            },
            {
              kind: "vars",
              items: [
                { name: "veganFriendly", value: "1" },
                { name: "maxPrice", value: "50" },
                { name: "maxDistance", value: "10" },
              ],
            },
          ],
        },
        {
          title: "id 4 · vegan check fails",
          body:
            "First row: restaurant 4. Its `vegan` flag is 0 while the `veganFriendly` filter is 1, so the first `if` fires and `continue` jumps to the next row.\n\nWhen the filter argument is 0 this check is skipped entirely and every restaurant passes it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              rows: [
                ["id", "rating", "vegan", "price", "dist"],
                [4, 10, 0, 10, 3],
                [3, 8, 1, 30, 4],
                [2, 8, 0, 50, 5],
                [1, 4, 1, 40, 10],
                [5, 1, 1, 15, 1],
              ],
              states: { "1,0": "active", "1,2": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "r[2] vegan", value: "0", state: "muted" },
                { name: "filter", value: "1" },
                { name: "kept?", value: "no", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "id 3 · price and distance pass",
          body:
            "Next row: restaurant 3 is vegan, so the first check passes. Now test the other two limits: `price = 30 <= 50` and `distance = 4 <= 10`.\n\nBoth comparisons are computed before we decide anything.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              rows: [
                ["id", "rating", "vegan", "price", "dist"],
                [4, 10, 0, 10, 3],
                [3, 8, 1, 30, 4],
                [2, 8, 0, 50, 5],
                [1, 4, 1, 40, 10],
                [5, 1, 1, 15, 1],
              ],
              states: { "1,0": "out", "2,0": "active", "2,2": "found", "2,3": "compare", "2,4": "compare" },
            },
            { kind: "calc", label: "price", left: "30", op: "≤", right: "50", result: "true", verdict: "match", verdictText: "within maxPrice" },
            { kind: "calc", label: "distance", left: "4", op: "≤", right: "10", result: "true", verdict: "match", verdictText: "within maxDistance" },
          ],
        },
        {
          title: "Keep id 3",
          body:
            "Neither `if` fired, so the id is appended: `result = [3]`.\n\nBecause the list was already sorted, this is the final position of id 3 - no second sort is needed.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "result", values: [3], states: { 0: "found" } },
          ],
        },
        {
          title: "id 2 · vegan check fails",
          body: "Restaurant 2 has `vegan = 0`, so it is skipped just like restaurant 4.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              rows: [
                ["id", "rating", "vegan", "price", "dist"],
                [4, 10, 0, 10, 3],
                [3, 8, 1, 30, 4],
                [2, 8, 0, 50, 5],
                [1, 4, 1, 40, 10],
                [5, 1, 1, 15, 1],
              ],
              states: { "1,0": "out", "3,0": "active", "3,2": "out" },
            },
          ],
        },
        {
          title: "id 1 · 40 ≤ 50 and 10 ≤ 10",
          body:
            "Restaurant 1 is vegan. Price 40 is within 50, and distance 10 is exactly at the limit - `<=` accepts equality, so both checks pass.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              rows: [
                ["id", "rating", "vegan", "price", "dist"],
                [4, 10, 0, 10, 3],
                [3, 8, 1, 30, 4],
                [2, 8, 0, 50, 5],
                [1, 4, 1, 40, 10],
                [5, 1, 1, 15, 1],
              ],
              states: { "1,0": "out", "3,0": "out", "4,0": "active", "4,3": "compare", "4,4": "compare" },
            },
            { kind: "calc", label: "price", left: "40", op: "≤", right: "50", result: "true", verdict: "match", verdictText: "within maxPrice" },
            { kind: "calc", label: "distance", left: "10", op: "≤", right: "10", result: "true", verdict: "match", verdictText: "equal is allowed" },
          ],
        },
        {
          title: "Keep id 1",
          body: "Append it: `result = [3, 1]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [{ kind: "array", label: "result", values: [3, 1], states: { 1: "found" } }],
        },
        {
          title: "id 5 · 15 ≤ 50 and 1 ≤ 10",
          body:
            "Last row: restaurant 5 is vegan, cheap and close, so it passes too.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              rows: [
                ["id", "rating", "vegan", "price", "dist"],
                [4, 10, 0, 10, 3],
                [3, 8, 1, 30, 4],
                [2, 8, 0, 50, 5],
                [1, 4, 1, 40, 10],
                [5, 1, 1, 15, 1],
              ],
              states: { "1,0": "out", "3,0": "out", "5,0": "active", "5,3": "compare", "5,4": "compare" },
            },
            { kind: "calc", label: "price", left: "15", op: "≤", right: "50", result: "true", verdict: "match", verdictText: "within maxPrice" },
            { kind: "calc", label: "distance", left: "1", op: "≤", right: "10", result: "true", verdict: "match", verdictText: "within maxDistance" },
          ],
        },
        {
          title: "Keep id 5",
          body: "`result = [3, 1, 5]` - the full answer, still in sorted order.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [{ kind: "array", label: "result", values: [3, 1, 5], states: { 0: "found", 1: "found", 2: "found" } }],
        },
        {
          title: "Return [3, 1, 5]",
          body:
            "The loop ends and the result is returned. Correct, but we paid to sort all 5 restaurants even though only 3 survive - filtering first would make the sort smaller.",
          pseudoLine: 7,
          codeLine: 10,
          note: {
            kind: "warn",
            title: "Sorting work you throw away",
            text: "With 10,000 restaurants and 5 survivors, this sorts 10,000 rows to return 5.",
          },
          visual: [{ kind: "answer", label: "return", value: "[3, 1, 5]" }],
        },
      ],
    },
    {
      id: "filter-ids-lookup",
      name: "Filter ids + lookup sort",
      tagline: "Collect the surviving ids and remember each row's position, then sort only those ids by (-rating, -id) through the lookup.",
      time: "O(n + r log r)",
      space: "O(r)",
      pseudocode: [
        "result, lookup = [], {}",
        "for i, (rid, _, vegan, price, dist) in enumerate(restaurants):",
        "    if vegan >= veganFriendly and price <= maxPrice and dist <= maxDistance:",
        "        lookup[rid] = i",
        "        result.append(rid)",
        "result.sort(key=lambda rid: (-restaurants[lookup[rid]][1], -rid))",
        "return result",
      ],
      code: `def filter_restaurants(restaurants, vegan_friendly, max_price, max_distance):
    result, lookup = [], {}
    for i, (rid, _, vegan, price, dist) in enumerate(restaurants):
        if vegan >= vegan_friendly and price <= max_price and dist <= max_distance:
            lookup[rid] = i
            result.append(rid)
    result.sort(key=lambda rid: (-restaurants[lookup[rid]][1], -rid))
    return result`,
      steps: [
        {
          title: "Ids plus a lookup, both empty",
          body:
            "This is the reference-style solution: `result` collects only the ids that survive, and `lookup` maps each id back to its row so the sort key can find the rating later.\n\nNothing is filtered yet - the table is still in its original order.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "restaurants",
              rows: [
                ["id", "rating", "vegan", "price", "dist"],
                [1, 4, 1, 40, 10],
                [2, 8, 0, 50, 5],
                [3, 8, 1, 30, 4],
                [4, 10, 0, 10, 3],
                [5, 1, 1, 15, 1],
              ],
              caption: "original order",
            },
            { kind: "hash", label: "lookup", entries: [], emptyHint: "id → row index" },
            {
              kind: "vars",
              items: [
                { name: "result", value: "[]" },
                { name: "veganFriendly", value: "1" },
                { name: "maxPrice", value: "50" },
                { name: "maxDistance", value: "10" },
              ],
            },
          ],
        },
        {
          title: "i = 0 · unpack restaurant 1",
          body:
            "`enumerate` hands out `(row index, row)`, and the tuple unpacking names the five columns: `rid = 1`, `vegan = 1`, `price = 40`, `dist = 10` (the rating is ignored - `_`).\n\nNow the three-part condition can be evaluated.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              rows: [
                ["id", "rating", "vegan", "price", "dist"],
                [1, 4, 1, 40, 10],
                [2, 8, 0, 50, 5],
                [3, 8, 1, 30, 4],
                [4, 10, 0, 10, 3],
                [5, 1, 1, 15, 1],
              ],
              states: { "1,0": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "rid", value: "1" },
                { name: "vegan", value: "1" },
                { name: "price", value: "40" },
                { name: "dist", value: "10" },
              ],
            },
          ],
        },
        {
          title: "All three conditions hold",
          body:
            "`vegan >= veganFriendly` → `1 >= 1` is true, `price <= maxPrice` → `40 <= 50` is true, `dist <= maxDistance` → `10 <= 10` is true.\n\n`and` stops at the first false, but here every part is true.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              label: "condition",
              items: [
                { name: "1 ≥ 1", value: "true", state: "found" },
                { name: "40 ≤ 50", value: "true", state: "found" },
                { name: "10 ≤ 10", value: "true", state: "found" },
              ],
            },
            {
              kind: "matrix",
              rows: [
                ["id", "rating", "vegan", "price", "dist"],
                [1, 4, 1, 40, 10],
                [2, 8, 0, 50, 5],
                [3, 8, 1, 30, 4],
                [4, 10, 0, 10, 3],
                [5, 1, 1, 15, 1],
              ],
              states: { "1,2": "found", "1,3": "found", "1,4": "found" },
            },
          ],
        },
        {
          title: "lookup[1] = 0",
          body:
            "The row index 0 is stored under the id: `lookup[1] = 0`. Later, `restaurants[lookup[1]]` finds this row again in O(1).",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "hash", label: "lookup", entries: [{ key: "1", value: "0", state: "new" }] },
          ],
        },
        {
          title: "result = [1]",
          body: "Then the id itself is appended: `result = [1]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [{ kind: "array", label: "result", values: [1], states: { 0: "found" } }],
        },
        {
          title: "i = 1 · restaurant 2 fails",
          body:
            "Restaurant 2: `vegan = 0`. The test `0 >= 1` is false, so `and` short-circuits and the whole condition is false - the row is skipped and neither line 5 nor 6 runs.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              rows: [
                ["id", "rating", "vegan", "price", "dist"],
                [1, 4, 1, 40, 10],
                [2, 8, 0, 50, 5],
                [3, 8, 1, 30, 4],
                [4, 10, 0, 10, 3],
                [5, 1, 1, 15, 1],
              ],
              states: { "1,0": "out", "2,0": "active", "2,2": "out" },
            },
            {
              kind: "vars",
              items: [
                { name: "0 ≥ 1", value: "false", state: "muted" },
                { name: "verdict", value: "skip", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "i = 2 · restaurant 3 qualifies",
          body:
            "Restaurant 3: `1 >= 1`, `30 <= 50`, `4 <= 10` - all true. So `lookup[3] = 2` and `result` becomes `[1, 3]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              rows: [
                ["id", "rating", "vegan", "price", "dist"],
                [1, 4, 1, 40, 10],
                [2, 8, 0, 50, 5],
                [3, 8, 1, 30, 4],
                [4, 10, 0, 10, 3],
                [5, 1, 1, 15, 1],
              ],
              states: { "1,0": "out", "2,0": "out", "3,0": "active", "3,2": "found", "3,3": "found", "3,4": "found" },
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "1", value: "0" },
                { key: "3", value: "2", state: "new" },
              ],
            },
            { kind: "array", label: "result", values: [1, 3], states: { 1: "found" } },
          ],
        },
        {
          title: "i = 3 · restaurant 4 fails",
          body: "Restaurant 4 is not vegan either, so it is skipped: `0 >= 1` is false.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              rows: [
                ["id", "rating", "vegan", "price", "dist"],
                [1, 4, 1, 40, 10],
                [2, 8, 0, 50, 5],
                [3, 8, 1, 30, 4],
                [4, 10, 0, 10, 3],
                [5, 1, 1, 15, 1],
              ],
              states: { "3,0": "out", "4,0": "active", "4,2": "out" },
            },
          ],
        },
        {
          title: "i = 4 · restaurant 5 qualifies",
          body:
            "Last row: `1 >= 1`, `15 <= 50`, `1 <= 10` - true again. `lookup[5] = 4` and `result = [1, 3, 5]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              rows: [
                ["id", "rating", "vegan", "price", "dist"],
                [1, 4, 1, 40, 10],
                [2, 8, 0, 50, 5],
                [3, 8, 1, 30, 4],
                [4, 10, 0, 10, 3],
                [5, 1, 1, 15, 1],
              ],
              states: { "4,0": "out", "5,0": "active", "5,2": "found", "5,3": "found", "5,4": "found" },
            },
            {
              kind: "hash",
              label: "lookup",
              entries: [
                { key: "1", value: "0" },
                { key: "3", value: "2" },
                { key: "5", value: "4", state: "new" },
              ],
            },
            { kind: "array", label: "result", values: [1, 3, 5], states: { 2: "found" } },
          ],
        },
        {
          title: "Sort ids by rating, then id",
          body:
            "The key `(-restaurants[lookup[rid]][1], -rid)` turns each id into two negated numbers, so ascending sort means descending rating and descending id.\n\nKeys: `3 → (-8, -3)`, `1 → (-4, -1)`, `5 → (-1, -5)`. Ascending: `(-8, -3) < (-4, -1) < (-1, -5)` → `[3, 1, 5]`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "sort key per id",
              entries: [
                { key: "1", value: "(-4, -1)" },
                { key: "3", value: "(-8, -3)", state: "active" },
                { key: "5", value: "(-1, -5)" },
              ],
            },
            { kind: "array", label: "result (sorted)", values: [3, 1, 5], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Return [3, 1, 5]",
          body:
            "Only the r surviving ids were sorted, and the lookup made each key O(1). Total: O(n) filtering + O(r log r) sorting.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "answer", label: "return", value: "[3, 1, 5]", sub: "O(n + r log r) time · O(r) space" }],
        },
      ],
    },
    {
      id: "filter-rows-sort",
      name: "Filter rows, then sort",
      tagline: "Keep the whole surviving rows, sort them once by (-rating, -id), and map to ids at the very end.",
      time: "O(n + r log r)",
      space: "O(r)",
      pseudocode: [
        "kept = []",
        "for r in restaurants:",
        "    if veganFriendly and not r.vegan: skip",
        "    if r.price <= maxPrice and r.distance <= maxDistance:",
        "        kept.append(r)",
        "kept.sort(key=(-rating, -id))",
        "return [r.id for r in kept]",
      ],
      code: `def filter_restaurants(restaurants, vegan_friendly, max_price, max_distance):
    kept = []
    for r in restaurants:
        if vegan_friendly and r[2] == 0:
            continue
        if r[3] <= max_price and r[4] <= max_distance:
            kept.append(r)
    kept.sort(key=lambda r: (-r[1], -r[0]))
    return [r[0] for r in kept]`,
      steps: [
        {
          title: "kept starts empty",
          body:
            "A cleaner variation: don't keep a lookup at all. Collect the surviving **rows** in `kept`, sort them once, and strip the ids at the end.\n\nEverything is still in the original order for now.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "restaurants",
              rows: [
                ["id", "rating", "vegan", "price", "dist"],
                [1, 4, 1, 40, 10],
                [2, 8, 0, 50, 5],
                [3, 8, 1, 30, 4],
                [4, 10, 0, 10, 3],
                [5, 1, 1, 15, 1],
              ],
            },
            { kind: "vars", items: [{ name: "kept", value: "[]" }] },
          ],
        },
        {
          title: "id 1 · 40 ≤ 50, 10 ≤ 10",
          body:
            "Row 1 is vegan, and both limits hold - compute them first: `40 <= 50` is true and `10 <= 10` is true.\n\nSo the row will be kept.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              rows: [
                ["id", "rating", "vegan", "price", "dist"],
                [1, 4, 1, 40, 10],
                [2, 8, 0, 50, 5],
                [3, 8, 1, 30, 4],
                [4, 10, 0, 10, 3],
                [5, 1, 1, 15, 1],
              ],
              states: { "1,0": "active", "1,2": "found", "1,3": "compare", "1,4": "compare" },
            },
            { kind: "calc", label: "price", left: "40", op: "≤", right: "50", result: "true", verdict: "match" },
            { kind: "calc", label: "distance", left: "10", op: "≤", right: "10", result: "true", verdict: "match" },
          ],
        },
        {
          title: "kept = [row 1]",
          body:
            "`kept.append(r)` stores the **whole row** `[1, 4, 1, 40, 10]`, not just its id. The row still has its rating and id, so the final sort needs no lookup.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "kept",
              rows: [[1, 4, 1, 40, 10]],
              states: { "0,0": "found" },
              caption: "columns: id · rating · vegan · price · distance",
            },
          ],
        },
        {
          title: "id 2 · vegan check fails",
          body: "Restaurant 2 has `vegan = 0` while the filter is 1 - the `continue` skips it before price or distance are even read.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              rows: [
                ["id", "rating", "vegan", "price", "dist"],
                [1, 4, 1, 40, 10],
                [2, 8, 0, 50, 5],
                [3, 8, 1, 30, 4],
                [4, 10, 0, 10, 3],
                [5, 1, 1, 15, 1],
              ],
              states: { "1,0": "out", "2,0": "active", "2,2": "out" },
            },
          ],
        },
        {
          title: "id 3 · 30 ≤ 50, 4 ≤ 10",
          body: "Restaurant 3 passes both limits as well, so it is appended next.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              rows: [
                ["id", "rating", "vegan", "price", "dist"],
                [1, 4, 1, 40, 10],
                [2, 8, 0, 50, 5],
                [3, 8, 1, 30, 4],
                [4, 10, 0, 10, 3],
                [5, 1, 1, 15, 1],
              ],
              states: { "2,0": "out", "3,0": "active", "3,2": "found", "3,3": "compare", "3,4": "compare" },
            },
            { kind: "calc", label: "price", left: "30", op: "≤", right: "50", result: "true", verdict: "match" },
            { kind: "calc", label: "distance", left: "4", op: "≤", right: "10", result: "true", verdict: "match" },
          ],
        },
        {
          title: "kept = [row 1, row 3]",
          body: "Two rows are kept so far, still in arrival order.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "kept",
              rows: [
                [1, 4, 1, 40, 10],
                [3, 8, 1, 30, 4],
              ],
              states: { "1,0": "found" },
            },
          ],
        },
        {
          title: "id 4 · vegan check fails",
          body: "Restaurant 4 is not vegan, so it is skipped like restaurant 2.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              rows: [
                ["id", "rating", "vegan", "price", "dist"],
                [1, 4, 1, 40, 10],
                [2, 8, 0, 50, 5],
                [3, 8, 1, 30, 4],
                [4, 10, 0, 10, 3],
                [5, 1, 1, 15, 1],
              ],
              states: { "3,0": "out", "4,0": "active", "4,2": "out" },
            },
          ],
        },
        {
          title: "id 5 · 15 ≤ 50, 1 ≤ 10",
          body: "The last restaurant is vegan, cheap and close - both limits pass.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              rows: [
                ["id", "rating", "vegan", "price", "dist"],
                [1, 4, 1, 40, 10],
                [2, 8, 0, 50, 5],
                [3, 8, 1, 30, 4],
                [4, 10, 0, 10, 3],
                [5, 1, 1, 15, 1],
              ],
              states: { "4,0": "out", "5,0": "active", "5,2": "found", "5,3": "compare", "5,4": "compare" },
            },
            { kind: "calc", label: "price", left: "15", op: "≤", right: "50", result: "true", verdict: "match" },
            { kind: "calc", label: "distance", left: "1", op: "≤", right: "10", result: "true", verdict: "match" },
          ],
        },
        {
          title: "kept = three rows",
          body:
            "The filter loop is done: `kept` holds rows 1, 3 and 5 - in that order, which is **not** the required output order.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "kept",
              rows: [
                [1, 4, 1, 40, 10],
                [3, 8, 1, 30, 4],
                [5, 1, 1, 15, 1],
              ],
              states: { "2,0": "found" },
            },
          ],
        },
        {
          title: "Sort the survivors",
          body:
            "One sort with key `(-rating, -id)` fixes the order: ratings 8, 4, 1 put row 3 first, then row 1, then row 5.\n\nOnly r = 3 rows are sorted instead of all 5.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "ratings before",
              values: [4, 8, 1],
            },
            {
              kind: "matrix",
              label: "kept (sorted)",
              rows: [
                [3, 8, 1, 30, 4],
                [1, 4, 1, 40, 10],
                [5, 1, 1, 15, 1],
              ],
              states: { "0,0": "found", "1,0": "found", "2,0": "found" },
            },
          ],
        },
        {
          title: "Return [3, 1, 5]",
          body:
            "The comprehension `[r[0] for r in kept]` takes the id of each sorted row. Same asymptotics as the lookup version, but no dictionary and no indices to maintain.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "array", label: "ids", values: [3, 1, 5], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "[3, 1, 5]", sub: "O(n + r log r) time · O(r) space" },
          ],
        },
      ],
    },
  ],
};
