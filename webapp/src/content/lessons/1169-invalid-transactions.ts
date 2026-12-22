import type { Lesson } from "../../lib/types";

export const invalidTransactions: Lesson = {
  question: 1169,
  statement:
    "Each transaction is a string `\"name,time,amount,city\"`. A transaction is invalid if its amount exceeds $1000, or if it occurred within 60 minutes (inclusive) of another transaction with the same name in a different city. Return all invalid transactions as their original strings.",
  example: {
    input: 'transactions = ["alice,20,800,mtv","alice,50,100,beijing"]',
    output: '["alice,20,800,mtv","alice,50,100,beijing"]',
    explanation:
      "Both entries belong to alice, 30 minutes apart, in different cities - so both are invalid even though neither amount exceeds 1000.",
  },
  tags: ["Array", "Hash Table", "String", "Sorting"],
  approaches: [
    {
      id: "brute-force-pairs",
      name: "Brute force pairs",
      tagline: "Check the amount, then compare every entry with every other entry.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "parse each string into (name, time, amount, city)",
        "result = []",
        "for i in range(n):",
        "    if amount[i] > 1000: mark i invalid; continue",
        "    for j in range(n):",
        "        if i == j or name[j] != name[i] or city[j] == city[i]: skip",
        "        gap = abs(time[i] - time[j])",
        "        if gap <= 60: mark i invalid; break",
        "return result",
      ],
      code: `def invalid_transactions(transactions):
    rows = []
    for t in transactions:
        name, time, amount, city = t.split(",")
        rows.append((name, int(time), int(amount), city))
    result = []
    for i, (name, time, amount, city) in enumerate(rows):
        if amount > 1000:
            result.append(transactions[i])
            continue
        for j, (name2, time2, amount2, city2) in enumerate(rows):
            if i == j or name2 != name or city2 == city:
                continue
            gap = abs(time2 - time)
            if gap <= 60:
                result.append(transactions[i])
                break
    return result`,
      steps: [
        {
          title: "Parse the two transactions",
          body:
            "Each string packs four comma-separated fields: `name`, `time` (minutes), `amount`, `city`. Splitting gives two rows - alice at minute 20 with 800 in mtv, and alice at minute 50 with 100 in beijing.\n\nFrom here on we compare the parsed rows, but always return the original strings.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "transactions",
              values: ["alice,20,800,mtv", "alice,50,100,beijing"],
            },
            {
              kind: "matrix",
              label: "rows",
              rows: [
                ["alice", "20", "800", "mtv"],
                ["alice", "50", "100", "beijing"],
              ],
              caption: "name · time · amount · city",
            },
          ],
        },
        {
          title: "i = 0: is 800 over 1000?",
          body:
            "Two independent rules can make an entry invalid. The cheap one is the amount rule, so it runs first: `800 > 1000` is False.\n\nEntry 0 survives this check and moves on to the pair comparison.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "transactions",
              values: ["alice,20,800,mtv", "alice,50,100,beijing"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "calc",
              label: "amount check",
              left: "800",
              op: ">",
              right: "1000",
              result: "False",
              verdict: "too-small",
              verdictText: "800 is under the limit",
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "0" },
                { name: "name", value: "alice" },
              ],
            },
          ],
        },
        {
          title: "Pair entry 0 with the others",
          body:
            "The inner loop starts at `j = 0` - the entry itself - which `i == j` skips. Next is `j = 1`: both names are alice, and the cities differ (mtv vs beijing).\n\nThose two facts are the precondition for the 60-minute rule, so the next thing to compute is the time gap.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "transactions",
              values: ["alice,20,800,mtv", "alice,50,100,beijing"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "i", index: 0 },
                { name: "j", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "j = 0", value: "i == j → skip", state: "muted" },
                { name: "j = 1 · name", value: "alice = alice", state: "found" },
                { name: "j = 1 · city", value: "mtv ≠ beijing", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Compute the gap: |50 − 20|",
          body:
            "Before any verdict, measure how far apart the two times are: `abs(50 - 20) = 30` minutes. The arc connects the two entries being measured.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "transactions",
              values: ["alice,20,800,mtv", "alice,50,100,beijing"],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "30 min", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "gap = abs(50 − 20)",
              left: "50",
              op: "−",
              right: "20",
              result: "30",
            },
          ],
        },
        {
          title: "30 ≤ 60 → entry 0 is invalid",
          body:
            "30 minutes is inside the 60-minute window and the cities differ, so the rule fires: entry 0 is appended to `result` and the inner loop breaks.\n\nOne entry is settled - the outer loop moves on.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "transactions",
              values: ["alice,20,800,mtv", "alice,50,100,beijing"],
              states: { 0: "found", 1: "compare" },
            },
            {
              kind: "calc",
              left: "30",
              op: "≤",
              right: "60",
              result: "True",
              verdict: "match",
              verdictText: "within 60 minutes → invalid",
            },
            {
              kind: "vars",
              items: [{ name: "result", value: "[alice,20,800,mtv]", state: "found" }],
            },
          ],
        },
        {
          title: "i = 1: is 100 over 1000?",
          body:
            "The second entry gets the same amount test: `100 > 1000` is False, so it also proceeds to the pair comparison.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "transactions",
              values: ["alice,20,800,mtv", "alice,50,100,beijing"],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              label: "amount check",
              left: "100",
              op: ">",
              right: "1000",
              result: "False",
              verdict: "too-small",
              verdictText: "100 is under the limit",
            },
          ],
        },
        {
          title: "Pair entry 1 with entry 0",
          body:
            "For `j = 0`: the names match (alice) and the cities differ (beijing vs mtv), so once again a time check is needed.\n\nThe self-pair `j = 1` is skipped by `i == j`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "transactions",
              values: ["alice,20,800,mtv", "alice,50,100,beijing"],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "j", index: 0, tone: "mint" },
                { name: "i", index: 1 },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "name", value: "alice = alice", state: "found" },
                { name: "city", value: "beijing ≠ mtv", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Gap again: |20 − 50|",
          body:
            "`abs` erases the order, so the same subtraction gives the same answer: `abs(20 - 50) = 30`. The widget shows it as 50 − 20 = 30.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "transactions",
              values: ["alice,20,800,mtv", "alice,50,100,beijing"],
              states: { 0: "compare", 1: "active" },
              connectors: [{ from: 0, to: 1, label: "30 min", tone: "amber" }],
            },
            {
              kind: "calc",
              label: "gap = abs(20 − 50)",
              left: "50",
              op: "−",
              right: "20",
              result: "30",
            },
          ],
        },
        {
          title: "30 ≤ 60 → entry 1 is invalid",
          body:
            "Within the window and in a different city, so entry 1 is appended as well. Both entries are now marked.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "transactions",
              values: ["alice,20,800,mtv", "alice,50,100,beijing"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "calc",
              left: "30",
              op: "≤",
              right: "60",
              result: "True",
              verdict: "match",
              verdictText: "within 60 minutes → invalid",
            },
            {
              kind: "vars",
              items: [{ name: "result", value: "2 entries", state: "found" }],
            },
          ],
        },
        {
          title: "Return both entries",
          body:
            "Every entry was compared with every other entry - here just 2 ordered pairs - and both failed the cross-city time rule.\n\n`result` holds the two original strings.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "transactions",
              values: ["alice,20,800,mtv", "alice,50,100,beijing"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: '["alice,20,800,mtv","alice,50,100,beijing"]',
              sub: "both entries are invalid",
            },
          ],
        },
      ],
    },
    {
      id: "group-by-name",
      name: "Group by name",
      tagline: "Bucket the entries by name first - only entries in the same bucket can invalidate each other.",
      time: "O(n²) worst case · far fewer in practice",
      space: "O(n)",
      pseudocode: [
        "groups = {}                  # name -> list of (time, amount, city)",
        "for each transaction:",
        "    split into name, time, amount, city",
        "    groups[name].append((time, amount, city))",
        "result = []",
        "for name, rows in groups.items():",
        "    for time, amount, city in rows:",
        "        if amount > 1000: mark invalid; continue",
        "        for time2, amount2, city2 in rows:",
        "            if city2 == city: skip",
        "            gap = abs(time2 - time)",
        "            if gap <= 60: mark invalid; break",
        "return result",
      ],
      code: `def invalid_transactions(transactions):
    groups = {}
    for t in transactions:
        name, time, amount, city = t.split(",")
        groups.setdefault(name, []).append((int(time), int(amount), city, t))
    result = []
    for name, rows in groups.items():
        for time, amount, city, original in rows:
            if amount > 1000:
                result.append(original)
                continue
            for time2, amount2, city2, original2 in rows:
                if city2 == city:
                    continue
                gap = abs(time2 - time)
                if gap <= 60:
                    result.append(original)
                    break
    return result`,
      steps: [
        {
          title: "Group the entries by name",
          body:
            "Only transactions with the same name can ever invalidate each other, so bucket by name first: alice owns both rows, stored as `(time, amount, city, original)` tuples.\n\nEvery later comparison happens inside one bucket - cross-name pairs are never even looked at.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "rows stored under alice",
              rows: [
                ["20", "800", "mtv"],
                ["50", "100", "beijing"],
              ],
              caption: "time · amount · city",
            },
            {
              kind: "hash",
              label: "groups",
              entries: [
                { key: "alice", value: "(20, 800, mtv) · (50, 100, beijing)", state: "new" },
              ],
            },
          ],
        },
        {
          title: "First row of the alice group",
          body:
            "There is one group with two rows. Take the first: time 20, amount 800, city mtv.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "rows of alice",
              values: ["20 · 800 · mtv", "50 · 100 · beijing"],
              states: { 0: "active" },
              pointers: [{ name: "row", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "time", value: "20" },
                { name: "amount", value: "800" },
                { name: "city", value: "mtv" },
              ],
            },
          ],
        },
        {
          title: "800 > 1000? No",
          body:
            "The amount rule runs before any pairing: 800 is not over the limit, so this row enters the inner loop.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "hash", label: "groups", entries: [{ key: "alice", value: "2 rows", state: "active" }] },
            {
              kind: "calc",
              label: "amount check",
              left: "800",
              op: ">",
              right: "1000",
              result: "False",
              verdict: "too-small",
              verdictText: "under the limit",
            },
          ],
        },
        {
          title: "Compare row 0 with itself",
          body:
            "The inner loop walks the same group from the start, so the first `city2` is the row's own city: `mtv == mtv`, skipped by `continue`.\n\nThis one test also handles self-comparison - no separate `i != j` check is needed.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "rows of alice",
              values: ["20 · 800 · mtv", "50 · 100 · beijing"],
              states: { 0: "muted" },
              pointers: [
                { name: "row", index: 0 },
                { name: "row2", index: 0, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "city2 == city", value: "mtv == mtv → skip", state: "muted" }],
            },
          ],
        },
        {
          title: "Row 1: different city, gap 30",
          body:
            "Row 1 is beijing, the current row is mtv - different cities, so the time check runs. Compute first: `abs(50 - 20) = 30`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "rows of alice",
              values: ["20 · 800 · mtv", "50 · 100 · beijing"],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "row", index: 0 },
                { name: "row2", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "30 min", tone: "amber" }],
            },
            { kind: "calc", label: "gap", left: "50", op: "−", right: "20", result: "30" },
          ],
        },
        {
          title: "30 ≤ 60 → append row 0",
          body:
            "Inside the window and in a different city: row 0 is appended and the inner loop breaks.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              left: "30",
              op: "≤",
              right: "60",
              result: "True",
              verdict: "match",
              verdictText: "invalid → append",
            },
            {
              kind: "vars",
              items: [{ name: "result", value: "[alice,20,800,mtv]", state: "found" }],
            },
          ],
        },
        {
          title: "Second row: 100 > 1000? No",
          body: "Now the row (50, 100, beijing). Its amount is also under the limit.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "rows of alice",
              values: ["20 · 800 · mtv", "50 · 100 · beijing"],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "row", index: 1 }],
            },
            {
              kind: "calc",
              label: "amount check",
              left: "100",
              op: ">",
              right: "1000",
              result: "False",
              verdict: "too-small",
              verdictText: "under the limit",
            },
          ],
        },
        {
          title: "Compare with row 0: gap 30",
          body: "Row 0 is mtv, the current row is beijing - different cities. `abs(20 - 50) = 30`, shown as 50 − 20.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "rows of alice",
              values: ["20 · 800 · mtv", "50 · 100 · beijing"],
              states: { 0: "compare", 1: "active" },
              pointers: [
                { name: "row2", index: 0, tone: "mint" },
                { name: "row", index: 1 },
              ],
              connectors: [{ from: 0, to: 1, label: "30 min", tone: "amber" }],
            },
            { kind: "calc", label: "gap", left: "50", op: "−", right: "20", result: "30" },
          ],
        },
        {
          title: "30 ≤ 60 → append row 1",
          body: "Same verdict for the second row - both rows of the group are invalid now.",
          pseudoLine: 12,
          codeLine: 16,
          visual: [
            {
              kind: "calc",
              left: "30",
              op: "≤",
              right: "60",
              result: "True",
              verdict: "match",
              verdictText: "invalid → append",
            },
            {
              kind: "vars",
              items: [{ name: "result", value: "2 entries", state: "found" }],
            },
          ],
        },
        {
          title: "Return both entries",
          body:
            "Grouping did not change the answer here, but it pruned every cross-name pair. With many distinct names that is most of the work - and with one huge group it degrades to the brute force.",
          pseudoLine: 13,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "groups",
              entries: [{ key: "alice", value: "both rows invalid", state: "found" }],
            },
            {
              kind: "answer",
              label: "return",
              value: '["alice,20,800,mtv","alice,50,100,beijing"]',
              sub: "same two entries, fewer comparisons",
            },
          ],
        },
      ],
    },
    {
      id: "sort-and-slide",
      name: "Sort + sliding window per name",
      tagline: "Sort by time, keep one index list per name, and slide a 60-minute window instead of rescanning.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "parse rows, then sort by time",
        "by_name = {}                  # name -> sorted indices",
        "for i, row in rows: by_name[row.name].append(i)",
        "result = []",
        "for name, idx in by_name.items():",
        "    left = right = 0",
        "    for i in idx:",
        "        if amount[i] > 1000: mark invalid; continue",
        "        while rows[idx[left]].time < time[i] - 60: left += 1",
        "        while right+1 < len(idx) and rows[idx[right+1]].time <= time[i] + 60: right += 1",
        "        for k in range(left, right + 1):",
        "            if city[idx[k]] != city[i]: mark invalid; break",
        "return result",
      ],
      code: `def invalid_transactions(transactions):
    rows = []
    for t in transactions:
        name, time, amount, city = t.split(",")
        rows.append((name, int(time), int(amount), city, t))
    rows.sort(key=lambda r: r[1])
    by_name = {}
    for i, r in enumerate(rows):
        by_name.setdefault(r[0], []).append(i)
    result = []
    for name, idx in by_name.items():
        left = right = 0
        for i in idx:
            time, amount, city = rows[i][1], rows[i][2], rows[i][3]
            if amount > 1000:
                result.append(rows[i][4])
                continue
            while left + 1 < len(idx) and rows[idx[left]][1] < time - 60:
                left += 1
            while right + 1 < len(idx) and rows[idx[right + 1]][1] <= time + 60:
                right += 1
            for k in range(left, right + 1):
                if rows[idx[k]][3] != city:
                    result.append(rows[i][4])
                    break
    return result`,
      steps: [
        {
          title: "Parse, then sort by time",
          body:
            "All fields are parsed once and the original string is kept as the last tuple element. Sorting by `time` puts possible partners next to each other: 20 then 50 - already in order here.\n\nPositions in this sorted list are what the windows will slide over.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "sorted rows (by time)",
              values: ["alice,20,800,mtv", "alice,50,100,beijing"],
              indexLabels: [0, 1],
              caption: "index = position in the sorted list",
            },
            {
              kind: "vars",
              items: [
                { name: "times", value: "20, 50" },
                { name: "n", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Index each name once",
          body:
            "`by_name` maps a name to the positions of its entries in the sorted list: alice → [0, 1]. Each name is then processed independently, in time order.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "by_name",
              entries: [{ key: "alice", value: "[0, 1]", state: "new" }],
            },
          ],
        },
        {
          title: "Enter the alice group",
          body:
            "For the group alice, `left` and `right` both start at 0. The current entry is `rows[0]`: time 20, amount 800, city mtv.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "current group",
              entries: [{ key: "alice", value: "idx = [0, 1]", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "0" },
                { name: "current", value: "rows[0] · 20, 800, mtv" },
              ],
            },
          ],
        },
        {
          title: "800 > 1000? No",
          body:
            "The amount rule is unchanged: 800 is under the limit, so this entry keeps its window.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "calc",
              left: "800",
              op: ">",
              right: "1000",
              result: "False",
              verdict: "too-small",
              verdictText: "under the limit",
            },
          ],
        },
        {
          title: "Left edge: 20 < 20 − 60?",
          body:
            "The window may only contain times within 60 minutes of the current one. Compute the lower bound first: `20 - 60 = -40`. Then compare: `20 < -40` is False, so `left` stays at 0.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "lower bound", left: "20", op: "−", right: "60", result: "−40" },
            {
              kind: "calc",
              label: "while condition",
              left: "20",
              op: "<",
              right: "−40",
              result: "False",
              verdict: "too-small",
              verdictText: "not before the window → left stays 0",
            },
          ],
        },
        {
          title: "Right edge grows to 1",
          body:
            "Upper bound: `20 + 60 = 80`. The next index has time 50, and `50 ≤ 80` is True, so `right` moves to 1. The window is now [0..1].",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            { kind: "calc", label: "upper bound", left: "20", op: "+", right: "60", result: "80" },
            {
              kind: "calc",
              label: "while condition",
              left: "50",
              op: "≤",
              right: "80",
              result: "True",
              verdict: "match",
              verdictText: "inside → right = 1",
            },
          ],
        },
        {
          title: "Scan the window for another city",
          body:
            "Compare cities inside [0..1]: k = 0 is mtv, the same as the current entry; k = 1 is beijing - different, so entry 0 is invalid.",
          pseudoLine: 12,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "sorted rows",
              values: ["alice,20,800,mtv", "alice,50,100,beijing"],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "k", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "k = 0 · city", value: "mtv = mtv" },
                { name: "k = 1 · city", value: "beijing ≠ mtv", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Next entry: 100 > 1000? No",
          body:
            "The current entry is now `rows[1]`: time 50, amount 100, beijing. The amount check passes again.",
          pseudoLine: 8,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "sorted rows",
              values: ["alice,20,800,mtv", "alice,50,100,beijing"],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "calc",
              left: "100",
              op: ">",
              right: "1000",
              result: "False",
              verdict: "too-small",
              verdictText: "under the limit",
            },
          ],
        },
        {
          title: "Left edge: 20 < 50 − 60?",
          body:
            "Lower bound: `50 - 60 = -10`. Is the time at `left` (20) before it? `20 < -10` is False, so `left` stays at 0.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "lower bound", left: "50", op: "−", right: "60", result: "−10" },
            {
              kind: "calc",
              label: "while condition",
              left: "20",
              op: "<",
              right: "−10",
              result: "False",
              verdict: "too-small",
              verdictText: "not before the window → left stays 0",
            },
          ],
        },
        {
          title: "Right edge cannot grow",
          body:
            "Upper bound: `50 + 60 = 110`, but there is no index after `right = 1`: `right + 1 < 2` is False, so `right` stays 1.",
          pseudoLine: 10,
          codeLine: 20,
          visual: [
            { kind: "calc", label: "upper bound", left: "50", op: "+", right: "60", result: "110" },
            {
              kind: "calc",
              label: "index limit",
              left: "2",
              op: "<",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "no next index → right stays 1",
            },
          ],
        },
        {
          title: "Window scan finds mtv",
          body:
            "Inside [0..1]: k = 0 is mtv, different from beijing → entry 1 is invalid too.\n\nEach edge only moves forward, so after the sort the scans stay near-linear.",
          pseudoLine: 12,
          codeLine: 23,
          visual: [
            {
              kind: "array",
              label: "sorted rows",
              values: ["alice,20,800,mtv", "alice,50,100,beijing"],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "k", index: 0, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [{ name: "k = 0 · city", value: "mtv ≠ beijing", state: "found" }],
            },
          ],
        },
        {
          title: "Return both entries",
          body:
            "Both entries were flagged by a per-name window instead of an all-pairs scan: one sort, then each index enters and leaves the window at most once.",
          pseudoLine: 13,
          codeLine: 26,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["alice,20,800,mtv","alice,50,100,beijing"]',
              sub: "O(n log n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
