import type { Lesson } from "../../lib/types";

export const displayTableOfFoodOrdersInARestaurant: Lesson = {
  question: 1418,
  statement:
    "Given restaurant `orders`, each `[customer, table, food]`, return a display table. The first row is `\"Table\"` followed by every distinct food sorted alphabetically. Each later row starts with a table number (as a string, tables in numeric order) followed by how many of each food that table ordered (as strings).",
  example: {
    input:
      'orders = [["David","3","Ceviche"], ["Corina","10","Beef Burrito"], ["David","3","Fried Chicken"], ["Carla","5","Water"], ["Carla","5","Fried Chicken"], ["Rous","3","Ceviche"]]',
    output:
      '[["Table","Beef Burrito","Ceviche","Fried Chicken","Water"], ["3","0","2","1","0"], ["5","0","0","1","1"], ["10","1","0","0","0"]]',
    explanation:
      "Table 3 ordered Ceviche twice and Fried Chicken once; table 5 ordered Fried Chicken and Water once each; table 10 ordered one Beef Burrito.",
  },
  tags: ["Array", "Hash Table", "String", "Sorting"],
  approaches: [
    {
      id: "brute-force-rescan",
      name: "Count every cell from scratch",
      tagline: "For each table and each food, rescan all orders and count the matches.",
      time: "O(T · F · n)",
      space: "O(n)",
      pseudocode: [
        "foods = sorted set of every food",
        "tables = sorted set of every table number",
        'result = [["Table"] + foods]',
        "for table in tables:",
        "    row = [str(table)]",
        "    for food in foods:",
        "        count = number of orders with this table and food",
        "        row.append(str(count))",
        "    result.append(row)",
        "return result",
      ],
      code: `def display_table(orders):
    foods = sorted({food for _, _, food in orders})
    tables = sorted({int(table) for _, table, _ in orders})
    result = [["Table"] + foods]
    for table in tables:
        row = [str(table)]
        for food in foods:
            count = 0
            for _, table_no, item in orders:
                if int(table_no) == table and item == food:
                    count += 1
            row.append(str(count))
        result.append(row)
    return result`,
      steps: [
        {
          title: "Collect the foods",
          body:
            "The columns of the display table are the distinct foods. Walk every order and keep the third field in a set, then sort alphabetically.\n\n`{Ceviche, Beef Burrito, Fried Chicken, Water}` becomes `Beef Burrito, Ceviche, Fried Chicken, Water` - the order of the header decides the order of every row.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "orders",
              rows: [
                ["David", "3", "Ceviche"],
                ["Corina", "10", "Beef Burrito"],
                ["David", "3", "Fried Chicken"],
                ["Carla", "5", "Water"],
                ["Carla", "5", "Fried Chicken"],
                ["Rous", "3", "Ceviche"],
              ],
              states: {
                "0,2": "found",
                "1,2": "found",
                "2,2": "found",
                "3,2": "found",
                "4,2": "found",
                "5,2": "found",
              },
              caption: "third column = food",
            },
            {
              kind: "array",
              label: "foods",
              values: ["Beef Burrito", "Ceviche", "Fried Chicken", "Water"],
            },
          ],
        },
        {
          title: "Collect the tables",
          body:
            "The rows are the distinct table numbers. They are stored as text (`\"3\"`, `\"10\"`), so convert with `int()` **before** sorting.\n\nOtherwise `\"10\"` would come before `\"3\"` - string order, not numeric order.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "orders",
              rows: [
                ["David", "3", "Ceviche"],
                ["Corina", "10", "Beef Burrito"],
                ["David", "3", "Fried Chicken"],
                ["Carla", "5", "Water"],
                ["Carla", "5", "Fried Chicken"],
                ["Rous", "3", "Ceviche"],
              ],
              states: {
                "0,1": "found",
                "1,1": "found",
                "2,1": "found",
                "3,1": "found",
                "4,1": "found",
                "5,1": "found",
              },
              caption: "second column = table number",
            },
            {
              kind: "vars",
              items: [
                { name: "tables", value: "[3, 5, 10]" },
                { name: "as strings", value: '["10", "3", "5"] - wrong order', state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Start with the header row",
          body:
            "`\"Table\"` is the corner cell, then one column per food. Every count we compute later will line up under its food.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [["Table", "Beef Burrito", "Ceviche", "Fried Chicken", "Water"]],
              states: { "0,0": "active" },
            },
          ],
        },
        {
          title: "Table 3 · Ceviche: rescan all six orders",
          body:
            "For one cell we loop over every order and count how many have table `3` and food `Ceviche`: order 1 (David) and order 6 (Rous).\n\n`count` goes 0 → 1 → 2. This is the literal approach - no grouping, just repeated scanning.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "orders",
              rows: [
                ["David", "3", "Ceviche"],
                ["Corina", "10", "Beef Burrito"],
                ["David", "3", "Fried Chicken"],
                ["Carla", "5", "Water"],
                ["Carla", "5", "Fried Chicken"],
                ["Rous", "3", "Ceviche"],
              ],
              states: {
                "0,1": "found",
                "0,2": "found",
                "5,1": "found",
                "5,2": "found",
              },
              caption: "rows 1 and 6 match table 3 + Ceviche",
            },
            {
              kind: "vars",
              items: [
                { name: "table", value: "3" },
                { name: "food", value: "Ceviche" },
                { name: "count", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Table 3's row is finished",
          body:
            "Repeating the scan for all four foods gives `[\"3\", \"0\", \"2\", \"1\", \"0\"]`.\n\nThat is 4 foods × 6 orders = **24 checks for a single row** - and the same cost repeats for every table.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [
                ["Table", "Beef Burrito", "Ceviche", "Fried Chicken", "Water"],
                ["3", "0", "2", "1", "0"],
              ],
              states: { "1,2": "found", "1,3": "found" },
            },
          ],
        },
        {
          title: "Table 5: two foods, once each",
          body:
            "For table 5 the scans find order 5 (Fried Chicken) and order 4 (Water), each exactly once.\n\n`[\"5\", \"0\", \"0\", \"1\", \"1\"]` - the two non-zero counts sit under their own columns.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [
                ["Table", "Beef Burrito", "Ceviche", "Fried Chicken", "Water"],
                ["3", "0", "2", "1", "0"],
                ["5", "0", "0", "1", "1"],
              ],
              states: { "2,3": "found", "2,4": "found" },
            },
          ],
        },
        {
          title: "Table 10 joins the result",
          body:
            "Table 10 has a single order - Corina's Beef Burrito - so its row is `[\"10\", \"1\", \"0\", \"0\", \"0\"]`.\n\nAll tables are now in `result`, in numeric order 3, 5, 10.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [
                ["Table", "Beef Burrito", "Ceviche", "Fried Chicken", "Water"],
                ["3", "0", "2", "1", "0"],
                ["5", "0", "0", "1", "1"],
                ["10", "1", "0", "0", "0"],
              ],
              states: { "3,1": "found" },
            },
          ],
        },
        {
          title: "Return the display table",
          body:
            "Everything is assembled, so return `result`.\n\nThe nested scan is correct but wasteful: every order is re-read for every cell. Can we count all cells in one pass instead?",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [
                ["Table", "Beef Burrito", "Ceviche", "Fried Chicken", "Water"],
                ["3", "0", "2", "1", "0"],
                ["5", "0", "0", "1", "1"],
                ["10", "1", "0", "0", "0"],
              ],
              caption: "4 rows × 5 columns",
            },
            {
              kind: "answer",
              label: "return",
              value: '["Table", …] + 3 rows',
              sub: "one column per food, one row per table",
            },
          ],
        },
      ],
    },
    {
      id: "sort-groupby",
      name: "Sort, then group",
      tagline: "Sort orders by (table, food) so equal cells sit together, then count each run with groupby.",
      time: "O(n log n + T · F)",
      space: "O(n)",
      pseudocode: [
        "foods = sorted set of foods",
        "tables = sorted set of table numbers",
        "rows = orders sorted by (table number, food)",
        "for each run of equal (table, food):",
        "    count[table, food] = length of the run",
        'result = [["Table"] + foods]',
        "for table in tables:",
        "    row = [str(table)] + count of each food",
        "    result.append(row)",
        "return result",
      ],
      code: `from itertools import groupby
def display_table(orders):
    foods = sorted({f for _, _, f in orders})
    tables = sorted({int(t) for _, t, _ in orders})
    rows = sorted(orders, key=lambda o: (int(o[1]), o[2]))
    count = {}
    for (table, food), group in groupby(rows, key=lambda o: (int(o[1]), o[2])):
        count[table, food] = len(list(group))
    result = [["Table"] + foods]
    for table in tables:
        row = [str(table)]
        row += [str(count.get((table, food), 0)) for food in foods]
        result.append(row)
    return result`,
      steps: [
        {
          title: "Foods in alphabetical order",
          body:
            "Same header source as before: the distinct foods, sorted. This fixes the column order for every row.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "foods",
              values: ["Beef Burrito", "Ceviche", "Fried Chicken", "Water"],
            },
          ],
        },
        {
          title: "Tables in numeric order",
          body:
            "Distinct tables, converted to `int` and sorted: `[3, 5, 10]`. The conversion matters - as text, `\"10\"` would sort before `\"3\"`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [{ kind: "vars", items: [{ name: "tables", value: "[3, 5, 10]" }] }],
        },
        {
          title: "Sort the orders by (table, food)",
          body:
            "This is the key move: sorting by table number first and food second makes every equal `(table, food)` pair adjacent.\n\nNow counting a cell is just measuring the length of a contiguous run.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "rows",
              rows: [
                ["David", "3", "Ceviche"],
                ["Rous", "3", "Ceviche"],
                ["David", "3", "Fried Chicken"],
                ["Carla", "5", "Fried Chicken"],
                ["Carla", "5", "Water"],
                ["Corina", "10", "Beef Burrito"],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active", "1,0": "active", "1,1": "active", "1,2": "active" },
              caption: "the two Ceviche orders are now neighbours",
            },
          ],
        },
        {
          title: "groupby measures the first run",
          body:
            "`groupby` walks the sorted rows and yields one `(key, group)` per run. The first key is `(3, \"Ceviche\")` and its group holds 2 orders.\n\n`len(list(group))` consumes the run and stores `count[3, \"Ceviche\"] = 2`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [{ key: "3 · Ceviche", value: "2", state: "new" }],
            },
          ],
        },
        {
          title: "Every run counted",
          body:
            "The remaining runs are `(3, Fried Chicken)`, `(5, Fried Chicken)`, `(5, Water)` and `(10, Beef Burrito)`, each of length 1.\n\nOne sort plus one linear pass - no cell is ever rescanned.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "3 · Ceviche", value: "2" },
                { key: "3 · Fried Chicken", value: "1" },
                { key: "5 · Fried Chicken", value: "1" },
                { key: "5 · Water", value: "1" },
                { key: "10 · Beef Burrito", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Header row",
          body:
            "The same `[\"Table\"] + foods` header as before - the first row of the answer.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [["Table", "Beef Burrito", "Ceviche", "Fried Chicken", "Water"]],
            },
          ],
        },
        {
          title: "Look up table 3's counts",
          body:
            "For each food, ask the dictionary: `count.get((3, food), 0)`. Hits give 2 for Ceviche and 1 for Fried Chicken; misses fall back to `0`.\n\n`[\"3\", \"0\", \"2\", \"1\", \"0\"]` - the row is built straight from the lookup table.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [
                ["Table", "Beef Burrito", "Ceviche", "Fried Chicken", "Water"],
                ["3", "0", "2", "1", "0"],
              ],
              states: { "1,2": "found", "1,3": "found" },
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "3 · Ceviche", value: "2", state: "found" },
                { key: "3 · Fried Chicken", value: "1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return all rows",
          body:
            "Tables 5 and 10 follow the same lookup, giving the full matrix.\n\nThe sort did the hard work once: after it, counting and assembling are simple dictionary reads.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [
                ["Table", "Beef Burrito", "Ceviche", "Fried Chicken", "Water"],
                ["3", "0", "2", "1", "0"],
                ["5", "0", "0", "1", "1"],
                ["10", "1", "0", "0", "0"],
              ],
              caption: "4 rows × 5 columns",
            },
            {
              kind: "answer",
              label: "return",
              value: '["Table", …] + 3 rows',
              sub: "sorted once, grouped once",
            },
          ],
        },
      ],
    },
    {
      id: "counter-dict",
      name: "Counter per table",
      tagline: "One pass groups counts by table with a defaultdict of Counters - no sorting of orders needed.",
      time: "O(n + T · F)",
      space: "O(n)",
      pseudocode: [
        "table_count = defaultdict(Counter)",
        "for each order (customer, table, food):",
        "    table_count[int(table)][food] += 1",
        "foods = sorted set of foods",
        'result = [["Table"] + foods]',
        "for table in sorted(table_count):",
        "    row = [str(table)] + [str(table_count[table][food]) for food in foods]",
        "    result.append(row)",
        "return result",
      ],
      code: `import collections
def display_table(orders):
    table_count = collections.defaultdict(collections.Counter)
    for _, table, food in orders:
        table_count[int(table)][food] += 1
    foods = sorted({food for _, _, food in orders})
    result = [["Table"] + foods]
    for table in sorted(table_count):
        row = [str(table)]
        row += [str(table_count[table][food]) for food in foods]
        result.append(row)
    return result`,
      steps: [
        {
          title: "An empty counter per table",
          body:
            "`defaultdict(Counter)` is a dictionary that creates an empty `Counter` the first time a table is touched - no `if table not in ...` boilerplate.\n\nRight now nothing has been counted.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "hash",
              label: "table_count",
              entries: [],
              emptyHint: "no tables counted yet",
            },
          ],
        },
        {
          title: "Read the first order",
          body:
            "Each order is `[customer, table, food]`. The customer is ignored - only the table and the food affect the display table.\n\nFirst up: table `3`, food `Ceviche`.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "orders",
              rows: [
                ["David", "3", "Ceviche"],
                ["Corina", "10", "Beef Burrito"],
                ["David", "3", "Fried Chicken"],
                ["Carla", "5", "Water"],
                ["Carla", "5", "Fried Chicken"],
                ["Rous", "3", "Ceviche"],
              ],
              states: { "0,0": "active", "0,1": "active", "0,2": "active" },
            },
            {
              kind: "hash",
              label: "table_count",
              entries: [],
              emptyHint: "about to add 3 · Ceviche",
            },
          ],
        },
        {
          title: "Count it: 3 · Ceviche = 1",
          body:
            "`table_count[3]` creates `Counter()` for table 3, then `[\"Ceviche\"] += 1` counts the food. Missing keys start at zero automatically.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "table_count",
              entries: [{ key: "3", value: "{Ceviche: 1}", state: "new" }],
            },
          ],
        },
        {
          title: "After all six orders",
          body:
            "Each order is one increment. The second Ceviche order pushes table 3's Ceviche to 2, and the other tables get their own counters.\n\nEvery order was read exactly once - that is the whole O(n) pass.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "hash",
              label: "table_count",
              entries: [
                { key: "3", value: "{Ceviche: 2, Fried Chicken: 1}" },
                { key: "5", value: "{Fried Chicken: 1, Water: 1}" },
                { key: "10", value: "{Beef Burrito: 1}" },
              ],
            },
          ],
        },
        {
          title: "Foods for the header",
          body:
            "The columns still come from the distinct foods, sorted alphabetically.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "foods",
              values: ["Beef Burrito", "Ceviche", "Fried Chicken", "Water"],
            },
          ],
        },
        {
          title: "Header row",
          body: "`[\"Table\"] + foods` gives the first row of the answer.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [["Table", "Beef Burrito", "Ceviche", "Fried Chicken", "Water"]],
            },
          ],
        },
        {
          title: "Tables come out sorted",
          body:
            "The keys of `table_count` are integers, so `sorted` gives `[3, 5, 10]` - the rows are automatically in numeric order, no string conversion needed before sorting.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [{ kind: "vars", items: [{ name: "sorted(table_count)", value: "[3, 5, 10]" }] }],
        },
        {
          title: "Table 3's row from its Counter",
          body:
            "`table_count[3][food]` reads one count per food; a `Counter` answers `0` for foods that were never ordered, so no `get` default is needed.\n\nCeviche 2 and Fried Chicken 1 fill the row `[\"3\", \"0\", \"2\", \"1\", \"0\"]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [
                ["Table", "Beef Burrito", "Ceviche", "Fried Chicken", "Water"],
                ["3", "0", "2", "1", "0"],
              ],
              states: { "1,2": "found", "1,3": "found" },
            },
            {
              kind: "hash",
              label: "table_count",
              entries: [{ key: "3", value: "{Ceviche: 2, Fried Chicken: 1}", state: "active" }],
            },
          ],
        },
        {
          title: "Return the display table",
          body:
            "Tables 5 and 10 are read the same way, then the matrix is returned.\n\nOne pass to count, one sort of the tables and foods, one pass to emit - this is the shape the reference solution uses.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "result",
              rows: [
                ["Table", "Beef Burrito", "Ceviche", "Fried Chicken", "Water"],
                ["3", "0", "2", "1", "0"],
                ["5", "0", "0", "1", "1"],
                ["10", "1", "0", "0", "0"],
              ],
              caption: "4 rows × 5 columns",
            },
            {
              kind: "answer",
              label: "return",
              value: '["Table", …] + 3 rows',
              sub: "O(n + T · F) after sorting keys",
            },
          ],
        },
      ],
    },
  ],
};
