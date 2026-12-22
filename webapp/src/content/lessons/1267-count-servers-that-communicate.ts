import type { Lesson } from "../../lib/types";

export const countServersThatCommunicate: Lesson = {
  question: 1267,
  statement:
    "A server is a `1` in a grid; it can communicate if another server shares its row or its column. Count the servers that can communicate.",
  example: {
    input: "grid = [[1,1,0,0],[0,0,1,0],[0,0,1,0],[0,0,0,1]]",
    output: "4",
    explanation: "Row 0 has two servers; column 2 has two; the lone server at (3,3) is isolated.",
  },
  tags: ["Array", "Matrix", "Counting"],
  approaches: [
    {
      id: "scan-each-server",
      name: "Scan each server",
      tagline: "For every 1, look along its row and column for a partner.",
      time: "O(m·n·(m+n))",
      space: "O(1)",
      pseudocode: [
        "count = 0",
        "for each cell (i, j) with grid[i][j] == 1:",
        "    if any other 1 in row i or column j:",
        "        count += 1",
        "return count",
      ],
      code: `def count_servers(grid):
    m, n = len(grid), len(grid[0])
    count = 0
    for i in range(m):
        for j in range(n):
            if grid[i][j] != 1:
                continue
            if sum(grid[i]) > 1 or sum(grid[r][j] for r in range(m)) > 1:
                count += 1
    return count`,
      steps: [
        {
          title: "Server at (0,0): row has 2",
          body:
            "The first server is at (0,0). Its row is `[1,1,0,0]` - two servers - so it can communicate.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "matrix", label: "grid", rows: [[1, 1, 0, 0], [0, 0, 1, 0], [0, 0, 1, 0], [0, 0, 0, 1]], states: { "0,0": "active", "0,1": "visited" } },
            { kind: "calc", left: "row 0", op: "=", right: "", result: "2 servers", verdict: "match", verdictText: "communicates" },
          ],
        },
        {
          title: "Server at (0,1): same row",
          body: "The second server also lives in row 0, so it is counted too. Column 1 has only this server - but the row is enough.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "matrix", label: "grid", rows: [[1, 1, 0, 0], [0, 0, 1, 0], [0, 0, 1, 0], [0, 0, 0, 1]], states: { "0,0": "visited", "0,1": "active" } },
            { kind: "calc", left: "row 0", op: "=", right: "", result: "2 servers", verdict: "match", verdictText: "communicates" },
          ],
        },
        {
          title: "Servers at (1,2) and (2,2): shared column",
          body: "Both have an empty row check, but column 2 contains two servers - so both count. Running total: 4.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            { kind: "matrix", label: "grid", rows: [[1, 1, 0, 0], [0, 0, 1, 0], [0, 0, 1, 0], [0, 0, 0, 1]], states: { "1,2": "active", "2,2": "visited" } },
            { kind: "calc", left: "col 2", op: "=", right: "", result: "2 servers", verdict: "match", verdictText: "communicates" },
            { kind: "vars", items: [{ name: "count", value: "4", state: "active" }] },
          ],
        },
        {
          title: "Server at (3,3): isolated",
          body:
            "Row 3 and column 3 each contain only this single server - nobody to talk to. Not counted.\n\nFinal answer: 4.",
          pseudoLine: 4,
          codeLine: 7,
          note: { kind: "warn", title: "Slow", text: "Each server rescans a whole row and column - O(m·n·(m+n))." },
          visual: [
            { kind: "matrix", label: "grid", rows: [[1, 1, 0, 0], [0, 0, 1, 0], [0, 0, 1, 0], [0, 0, 0, 1]], states: { "3,3": "out" } },
            { kind: "calc", left: "row 3, col 3", op: "=", right: "", result: "1 server each", verdict: "too-small", verdictText: "isolated → skip" },
            { kind: "answer", label: "return", value: "4" },
          ],
        },
      ],
    },
    {
      id: "row-col-counts",
      name: "Count rows and columns",
      tagline: "One pass to count, one pass to decide - the reference solution.",
      time: "O(m·n)",
      space: "O(m+n)",
      pseudocode: [
        "rows, cols = zeros",
        "for each 1 at (i, j): rows[i] += 1; cols[j] += 1",
        "result = 0",
        "for each 1 at (i, j):",
        "    if rows[i] > 1 or cols[j] > 1: result += 1",
        "return result",
      ],
      code: `def count_servers(grid):
    m, n = len(grid), len(grid[0])
    rows, cols = [0] * m, [0] * n
    for i in range(m):
        for j in range(n):
            if grid[i][j]:
                rows[i] += 1
                cols[j] += 1
    result = 0
    for i in range(m):
        for j in range(n):
            if grid[i][j] and (rows[i] > 1 or cols[j] > 1):
                result += 1
    return result`,
      steps: [
        {
          title: "First pass: count per row and column",
          body:
            "Instead of rescanning, precompute the totals once: `rows = [2,1,1,1]` and `cols = [1,1,2,1]`.\n\nEvery later question 'does my row/column have another server?' is then a single comparison.",
          pseudoLine: 2,
          codeLine: 8,
          visual: [
            { kind: "matrix", label: "grid", rows: [[1, 1, 0, 0], [0, 0, 1, 0], [0, 0, 1, 0], [0, 0, 0, 1]] },
            { kind: "hash", label: "rows", entries: [{ key: "0", value: "2" }, { key: "1", value: "1" }, { key: "2", value: "1" }, { key: "3", value: "1" }] },
            { kind: "hash", label: "cols", entries: [{ key: "0", value: "1" }, { key: "1", value: "1" }, { key: "2", value: "2" }, { key: "3", value: "1" }] },
          ],
        },
        {
          title: "Second pass: decide each server",
          body:
            "For each 1: `rows[i] > 1 or cols[j] > 1`. At (0,0): `2 > 1` → count. At (1,2): `cols[2] = 2 > 1` → count. At (3,3): `1 > 1` false and `1 > 1` false → skip.",
          pseudoLine: 5,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "rows[0]", op: ">", right: "1", result: "True", verdict: "match", verdictText: "(0,0) counts" },
            { kind: "calc", left: "cols[2]", op: ">", right: "1", result: "True", verdict: "match", verdictText: "(1,2) counts" },
            { kind: "calc", left: "rows[3] or cols[3]", op: ">", right: "1", result: "False", verdict: "too-small", verdictText: "(3,3) skipped" },
          ],
        },
        {
          title: "Result: 4",
          body: "Two passes over the grid give O(m·n) time with O(m+n) extra space - much better than rescanning rows for every server.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "4" }],
        },
      ],
    },
    {
      id: "total-minus-isolated",
      name: "Total minus isolated",
      tagline: "Count all servers, then subtract the ones alone in both their row and column.",
      time: "O(m·n)",
      space: "O(m+n)",
      pseudocode: [
        "count rows and columns as before",
        "total = number of servers",
        "isolated = servers with rows[i] == 1 and cols[j] == 1",
        "return total - isolated",
      ],
      code: `def count_servers(grid):
    m, n = len(grid), len(grid[0])
    rows, cols = [0] * m, [0] * n
    total = 0
    for i in range(m):
        for j in range(n):
            if grid[i][j]:
                rows[i] += 1
                cols[j] += 1
                total += 1
    isolated = sum(
        1 for i in range(m) for j in range(n)
        if grid[i][j] and rows[i] == 1 and cols[j] == 1
    )
    return total - isolated`,
      steps: [
        {
          title: "Total servers = 5",
          body: "Count every 1: the grid has 5 servers.",
          pseudoLine: 2,
          codeLine: 9,
          visual: [{ kind: "vars", items: [{ name: "total", value: "5", state: "active" }] }],
        },
        {
          title: "Isolated = 1",
          body: "A server is isolated exactly when both its row and column totals are 1 - that is only (3,3).",
          pseudoLine: 3,
          codeLine: 13,
          visual: [
            { kind: "calc", left: "rows[3]", op: "and", right: "cols[3]", result: "1 and 1", verdictText: "(3,3) isolated" },
            { kind: "vars", items: [{ name: "isolated", value: "1", state: "active" }] },
          ],
        },
        {
          title: "5 − 1 = 4",
          body: "Every non-isolated server communicates, so subtracting the isolated ones is enough.",
          pseudoLine: 4,
          codeLine: 15,
          visual: [
            { kind: "calc", left: "5", op: "−", right: "1", result: "4", verdict: "match" },
            { kind: "answer", label: "return", value: "4" },
          ],
        },
      ],
    },
  ],
};
