import type { Lesson } from "../../lib/types";

export const cinemaSeatAllocation: Lesson = {
  question: 1386,
  statement:
    "A cinema has `n` rows with 10 seats each, numbered 1 to 10. `reservedSeats` lists already reserved `[row, seat]` pairs. A four-person group must sit in one row in one of the blocks 2-5, 4-7 or 6-9, and each seat takes at most one group. Return the maximum number of groups that can be seated.",
  example: {
    input: "n = 3, reservedSeats = [[1,2],[1,3],[1,8],[2,6],[3,1],[3,10]]",
    output: "4",
    explanation: "Row 1 seats one group (4-7), row 2 one (2-5), and row 3 two (2-5 and 6-9): 1 + 1 + 2 = 4.",
  },
  tags: ["Array", "Hash Table", "Greedy"],
  approaches: [
    {
      id: "seat-grid",
      name: "Full seat grid",
      tagline: "The most literal solution: draw every seat of every row, then count the blocks that fit.",
      time: "O(n + m)",
      space: "O(n)",
      pseudocode: [
        "taken = grid of (n + 1) rows x 11 seats, all False",
        "for each reserved (r, s): taken[r][s] = True",
        "total = 0",
        "for r in 1..n:",
        "    if block 2-5 is free and block 6-9 is free:",
        "        total += 2",
        "    elif block 2-5, 4-7 or 6-9 is free:",
        "        total += 1",
        "return total",
      ],
      code: `def max_groups(n, reserved):
    taken = [[False] * 11 for _ in range(n + 1)]
    for r, s in reserved:
        taken[r][s] = True

    def block_free(r, a, b):
        return all(not taken[r][c] for c in range(a, b + 1))

    total = 0
    for r in range(1, n + 1):
        if block_free(r, 2, 5) and block_free(r, 6, 9):
            total += 2
        elif block_free(r, 2, 5) or block_free(r, 4, 7) or block_free(r, 6, 9):
            total += 1
    return total`,
      steps: [
        {
          title: "Allocate a grid for every seat",
          body:
            "`taken` is an `(n + 1) x 11` table of booleans - index 0 is unused, so row `r`, seat `s` lands exactly at `taken[r][s]`.\n\nOnly the blocks 2-5, 4-7 and 6-9 can host a group, so seats 1 and 10 never matter. Still, this grid stores all `10n` seats.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "taken",
              rows: [
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              ],
              caption: "rows 1-3 of the cinema, seats 1-10",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "reserved", value: "6 seats" },
              ],
            },
          ],
        },
        {
          title: "Mark the 6 reserved seats",
          body:
            "Each `[row, seat]` pair flips one cell to `True`. In the canonical example that is `(1,2), (1,3), (1,8), (2,6), (3,1), (3,10)`.\n\nEverything else stays free - the grid now knows the exact state of every seat.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "taken",
              rows: [
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              ],
              states: {
                "0,1": "out",
                "0,2": "out",
                "0,7": "out",
                "1,5": "out",
                "2,0": "out",
                "2,9": "out",
              },
              caption: "reserved seats are crossed out",
            },
          ],
        },
        {
          title: "Row 1: check the three blocks",
          body:
            "`block_free(r, 2, 5)` asks whether all of seats 2-5 are free. In row 1: seats 2 and 3 are reserved, so 2-5 is blocked; 4-7 is free; seat 8 blocks 6-9.\n\nThe `if` needs 2-5 **and** 6-9 free - that already fails, but the `elif` will still find 4-7.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "taken",
              rows: [
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              ],
              states: {
                "0,1": "out",
                "0,2": "out",
                "0,3": "active",
                "0,4": "active",
                "0,5": "active",
                "0,6": "active",
                "0,7": "out",
                "0,8": "active",
              },
              caption: "row 1 - the seats that could host a group",
            },
            {
              kind: "vars",
              items: [
                { name: "left 2-5", value: "blocked by 2, 3", state: "muted" },
                { name: "middle 4-7", value: "free", state: "found" },
                { name: "right 6-9", value: "blocked by 8", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Row 1 seats one group (4-7)",
          body:
            "The first `if` is false, so the `elif` runs: 4-7 is free, therefore `total += 1`.\n\nSeats 4-7 are now taken by the group - a row can never hold more than two groups, since two blocks already need 8 seats.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "taken",
              rows: [
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              ],
              states: {
                "0,1": "out",
                "0,2": "out",
                "0,3": "found",
                "0,4": "found",
                "0,5": "found",
                "0,6": "found",
                "0,7": "out",
                "0,8": "muted",
              },
              caption: "row 1 → one group in 4-7",
            },
            {
              kind: "vars",
              items: [
                { name: "family", value: "4-7", state: "found" },
                { name: "total", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Row 2: left block is free",
          body:
            "Row 2 has only seat 6 reserved. Left block 2-5: all free. Middle 4-7 and right 6-9 both contain seat 6, so both are blocked.\n\nAgain the `if` (2-5 and 6-9) fails, but the `elif` sees 2-5 free.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "taken",
              rows: [
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              ],
              states: {
                "0,1": "out",
                "0,2": "out",
                "0,7": "out",
                "0,3": "found",
                "0,4": "found",
                "0,5": "found",
                "0,6": "found",
                "1,1": "active",
                "1,2": "active",
                "1,3": "active",
                "1,4": "active",
                "1,5": "out",
                "1,6": "active",
                "1,7": "active",
                "1,8": "active",
              },
              caption: "row 2 - seat 6 is the only obstacle",
            },
            {
              kind: "vars",
              items: [
                { name: "left 2-5", value: "free", state: "found" },
                { name: "middle 4-7", value: "blocked by 6", state: "muted" },
                { name: "right 6-9", value: "blocked by 6", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Row 2 seats one group (2-5)",
          body:
            "`total += 1` again, now for seats 2-5. Running total: `1 + 1 = 2`.\n\nRows 1 and 2 are done - each of them could only lose groups because of the reservations.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "matrix",
              label: "taken",
              rows: [
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              ],
              states: {
                "0,1": "out",
                "0,2": "out",
                "0,7": "out",
                "0,3": "found",
                "0,4": "found",
                "0,5": "found",
                "0,6": "found",
                "1,1": "found",
                "1,2": "found",
                "1,3": "found",
                "1,4": "found",
                "1,5": "out",
                "1,6": "muted",
                "1,7": "muted",
                "1,8": "muted",
              },
              caption: "row 2 → one group in 2-5",
            },
            {
              kind: "vars",
              items: [
                { name: "family", value: "2-5", state: "found" },
                { name: "total", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Row 3: both ends are free",
          body:
            "Row 3 has seats 1 and 10 reserved - neither belongs to any block, so all three blocks are free.\n\nThis time the `if` itself is true: 2-5 and 6-9 can both be used, because they do not overlap.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "taken",
              rows: [
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              ],
              states: {
                "0,1": "out",
                "0,2": "out",
                "0,7": "out",
                "0,3": "found",
                "0,4": "found",
                "0,5": "found",
                "0,6": "found",
                "1,1": "found",
                "1,2": "found",
                "1,3": "found",
                "1,4": "found",
                "1,5": "out",
                "2,0": "out",
                "2,9": "out",
                "2,1": "active",
                "2,2": "active",
                "2,3": "active",
                "2,4": "active",
                "2,5": "active",
                "2,6": "active",
                "2,7": "active",
                "2,8": "active",
              },
              caption: "row 3 - seats 1 and 10 are outside every block",
            },
            {
              kind: "vars",
              items: [
                { name: "left 2-5", value: "free", state: "found" },
                { name: "middle 4-7", value: "free", state: "found" },
                { name: "right 6-9", value: "free", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Row 3 seats two groups",
          body:
            "`total += 2`: one group in 2-5 and one in 6-9. The middle block 4-7 is left unused because it would overlap both.\n\nFinal total: `1 + 1 + 2 = 4`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "taken",
              rows: [
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              ],
              states: {
                "0,1": "out",
                "0,2": "out",
                "0,7": "out",
                "0,3": "found",
                "0,4": "found",
                "0,5": "found",
                "0,6": "found",
                "1,1": "found",
                "1,2": "found",
                "1,3": "found",
                "1,4": "found",
                "1,5": "out",
                "2,0": "out",
                "2,9": "out",
                "2,1": "found",
                "2,2": "found",
                "2,3": "found",
                "2,4": "found",
                "2,5": "found",
                "2,6": "found",
                "2,7": "found",
                "2,8": "found",
              },
              caption: "row 3 → two groups in 2-5 and 6-9",
            },
            {
              kind: "vars",
              items: [
                { name: "families", value: "2-5 + 6-9", state: "found" },
                { name: "total", value: "4", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Return 4 - and why it is slow",
          body:
            "The answer is `4`. Correct, but the loop ran over **all n rows** and the grid allocated `10n` booleans.\n\nWith `n` up to 10^9 that is 10 billion seats - impossible. The next approaches notice that only rows with reserved seats can ever change the answer.",
          pseudoLine: 9,
          codeLine: 15,
          note: {
            kind: "warn",
            title: "The grid is the bottleneck",
            text: "Time O(n + m) and space O(n) where m is the number of reserved seats. n can be a billion, so O(n) is already too much.",
          },
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "1 + 1 + 2 groups",
            },
          ],
        },
      ],
    },
    {
      id: "sorted-sweep",
      name: "Sort + sweep",
      tagline: "Sort the reservations by row, then visit only the rows that actually appear.",
      time: "O(m log m)",
      space: "O(1) extra",
      pseudocode: [
        "reserved.sort()",
        "total = 2 * n",
        "i = 0",
        "while i < len(reserved):",
        "    row = reserved[i][0]",
        "    left = middle = right = False",
        "    while reserved[i] is in row:",
        "        seat = reserved[i][1]",
        "        mark left / middle / right if seat is in 2-5 / 4-7 / 6-9",
        "        i += 1",
        "    if not left and not right: continue",
        "    total -= 2 if left and middle and right else 1",
        "return total",
      ],
      code: `def max_groups(n, reserved):
    reserved.sort()
    total = 2 * n
    i = 0
    while i < len(reserved):
        row = reserved[i][0]
        left = middle = right = False
        while i < len(reserved) and reserved[i][0] == row:
            seat = reserved[i][1]
            if 2 <= seat <= 5: left = True
            if 4 <= seat <= 7: middle = True
            if 6 <= seat <= 9: right = True
            i += 1
        if not left and not right:
            continue
        if left and middle and right:
            total -= 2
        else:
            total -= 1
    return total`,
      steps: [
        {
          title: "Start from the perfect case: 2n groups",
          body:
            "Without reservations every row fits two groups (2-5 and 6-9), so `total = 2 * n = 6`.\n\nSorting `reserved` first keeps all reservations of one row next to each other, so a single sweep can handle a row completely before moving on.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "reserved rows",
              rows: [
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              ],
              states: {
                "0,1": "out",
                "0,2": "out",
                "0,7": "out",
                "1,5": "out",
                "2,0": "out",
                "2,9": "out",
              },
              caption: "same reservations, now sorted by row",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "total", value: "2n = 6", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Row 1: seat 2 blocks the left block",
          body:
            "`row = 1`, all flags reset to `False`, then each reservation of row 1 updates the blocks that contain its seat.\n\nSeat 2 lies in 2-5, so `left = True`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "reserved rows",
              rows: [
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              ],
              states: {
                "0,1": "active",
                "0,2": "out",
                "0,7": "out",
                "1,5": "out",
                "2,0": "out",
                "2,9": "out",
              },
              caption: "row 1, seat 2",
            },
            {
              kind: "vars",
              items: [
                { name: "row", value: "1" },
                { name: "left", value: "True", state: "active" },
                { name: "middle", value: "False", state: "muted" },
                { name: "right", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Seats 3 and 8: left and right blocked",
          body:
            "Seat 3 is again in 2-5 - `left` stays `True`. Seat 8 is in 6-9, so `right = True`.\n\nFlags after row 1: `left=True, middle=False, right=True` - the row can still host one group in 4-7.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "reserved rows",
              rows: [
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              ],
              states: {
                "0,1": "out",
                "0,2": "out",
                "0,7": "active",
                "1,5": "out",
                "2,0": "out",
                "2,9": "out",
              },
              caption: "row 1: seats 2, 3, 8 reserved",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "True", state: "active" },
                { name: "middle", value: "False", state: "muted" },
                { name: "right", value: "True", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Row 1 loses one group → total 5",
          body:
            "`left` and `right` are not both blocked, so we do not skip. Not all three are blocked either, so exactly one group is lost: `total -= 1` → `5`.\n\nThe row seats its group in 4-7, the block that stayed free.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "reserved rows",
              rows: [
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              ],
              states: {
                "0,1": "out",
                "0,2": "out",
                "0,3": "found",
                "0,4": "found",
                "0,5": "found",
                "0,6": "found",
                "0,7": "out",
                "1,5": "out",
                "2,0": "out",
                "2,9": "out",
              },
              caption: "row 1 keeps one group (4-7)",
            },
            {
              kind: "vars",
              items: [
                { name: "total", value: "6 - 1 = 5", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Row 2: seat 6 blocks middle and right",
          body:
            "Next row group: `row = 2` with one reservation, seat 6. It belongs to 4-7 and 6-9, so `middle = True` and `right = True` while `left` stays `False`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "reserved rows",
              rows: [
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              ],
              states: {
                "0,1": "out",
                "0,2": "out",
                "0,7": "out",
                "0,3": "found",
                "0,4": "found",
                "0,5": "found",
                "0,6": "found",
                "1,5": "active",
                "2,0": "out",
                "2,9": "out",
              },
              caption: "row 2, seat 6",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "False", state: "muted" },
                { name: "middle", value: "True", state: "active" },
                { name: "right", value: "True", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Row 2 loses one group → total 4",
          body:
            "Once more not all three are blocked, so `total -= 1` → `4`. Row 2 seats its group in 2-5.",
          pseudoLine: 12,
          codeLine: 19,
          visual: [
            {
              kind: "matrix",
              label: "reserved rows",
              rows: [
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              ],
              states: {
                "0,1": "out",
                "0,2": "out",
                "0,7": "out",
                "0,3": "found",
                "0,4": "found",
                "0,5": "found",
                "0,6": "found",
                "1,1": "found",
                "1,2": "found",
                "1,3": "found",
                "1,4": "found",
                "1,5": "out",
                "2,0": "out",
                "2,9": "out",
              },
              caption: "row 2 keeps one group (2-5)",
            },
            {
              kind: "vars",
              items: [{ name: "total", value: "5 - 1 = 4", state: "active" }],
            },
          ],
        },
        {
          title: "Row 3: seats 1 and 10 mark nothing",
          body:
            "Seats 1 and 10 are outside 2-5, 4-7 and 6-9, so no flag changes: `left=middle=right=False`.\n\nThis row is exactly as good as an empty row.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "reserved rows",
              rows: [
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              ],
              states: {
                "0,1": "out",
                "0,2": "out",
                "0,7": "out",
                "0,3": "found",
                "0,4": "found",
                "0,5": "found",
                "0,6": "found",
                "1,1": "found",
                "1,2": "found",
                "1,3": "found",
                "1,4": "found",
                "1,5": "out",
                "2,0": "active",
                "2,9": "active",
              },
              caption: "row 3: seats 1 and 10",
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "False", state: "muted" },
                { name: "middle", value: "False", state: "muted" },
                { name: "right", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Row 3 keeps both groups",
          body:
            "`if not left and not right: continue` - nothing is subtracted, row 3 keeps its two groups. `total` stays `4`.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "matrix",
              label: "reserved rows",
              rows: [
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              ],
              states: {
                "0,1": "out",
                "0,2": "out",
                "0,7": "out",
                "0,3": "found",
                "0,4": "found",
                "0,5": "found",
                "0,6": "found",
                "1,1": "found",
                "1,2": "found",
                "1,3": "found",
                "1,4": "found",
                "1,5": "out",
                "2,0": "out",
                "2,9": "out",
                "2,1": "found",
                "2,2": "found",
                "2,3": "found",
                "2,4": "found",
                "2,5": "found",
                "2,6": "found",
                "2,7": "found",
                "2,8": "found",
              },
              caption: "row 3 keeps two groups",
            },
            {
              kind: "vars",
              items: [{ name: "total", value: "4", state: "active" }],
            },
          ],
        },
        {
          title: "Return 4",
          body:
            "The sweep visited each reservation once and each row with reservations once. No loop over `n` at all - only the sort costs `O(m log m)`.\n\nSpace is `O(1)` extra (the sort is in place), but the sort still dominates.",
          pseudoLine: 13,
          codeLine: 20,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "O(m log m) time · O(1) extra space",
            },
          ],
        },
      ],
    },
    {
      id: "row-flags",
      name: "Hash map of row flags",
      tagline: "One pass over the reservations: each row stores three booleans, and untouched rows cost nothing.",
      time: "O(m)",
      space: "O(m)",
      pseudocode: [
        "blocked = {}",
        "for row, seat in reserved:",
        "    if seat < 2 or seat > 9: continue",
        "    flags = blocked.setdefault(row, [False, False, False])",
        "    if seat <= 5: flags[0] = True",
        "    if 4 <= seat <= 7: flags[1] = True",
        "    if seat >= 6: flags[2] = True",
        "total = 2 * n",
        "for left, middle, right in blocked.values():",
        "    if not left and not right: continue",
        "    total -= 2 if left and middle and right else 1",
        "return total",
      ],
      code: `def max_groups(n, reserved):
    blocked = {}
    for row, seat in reserved:
        if seat < 2 or seat > 9:
            continue
        flags = blocked.setdefault(row, [False, False, False])
        if seat <= 5: flags[0] = True
        if 4 <= seat <= 7: flags[1] = True
        if seat >= 6: flags[2] = True
    total = 2 * n
    for left, middle, right in blocked.values():
        if not left and not right:
            continue
        if left and middle and right:
            total -= 2
        else:
            total -= 1
    return total`,
      steps: [
        {
          title: "Seat 2: create row 1's flags",
          body:
            "Seats 1 and 10 can never block a group, so they are ignored. Seat 2 is in range: `setdefault` creates `[False, False, False]` for row 1, then `flags[0] = True` because 2 is in 2-5.\n\nMap so far: `1 → [True, False, False]`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "seats",
              rows: [
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              ],
              states: { "0,1": "active" },
              caption: "processing (1, 2)",
            },
            {
              kind: "hash",
              label: "blocked · [left, middle, right]",
              entries: [{ key: "1", value: "[True, False, False]", state: "new" }],
            },
          ],
        },
        {
          title: "Seat 3: left already blocked",
          body:
            "Seat 3 is also in 2-5, so `flags[0] = True` writes the same value again - no visible change.\n\nThe left block is already unusable thanks to seat 2.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "seats",
              rows: [
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              ],
              states: { "0,1": "out", "0,2": "active" },
              caption: "processing (1, 3)",
            },
            {
              kind: "hash",
              label: "blocked · [left, middle, right]",
              entries: [{ key: "1", value: "[True, False, False]", state: "active" }],
            },
          ],
        },
        {
          title: "Seat 8: right blocked too",
          body:
            "Seat 8 is in 6-9 → `flags[2] = True`. Row 1 becomes `[True, False, True]`: only 4-7 can still host a group.\n\nOne row entry now summarises all of row 1's reservations.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "seats",
              rows: [
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              ],
              states: { "0,1": "out", "0,2": "out", "0,7": "active" },
              caption: "processing (1, 8)",
            },
            {
              kind: "hash",
              label: "blocked · [left, middle, right]",
              entries: [{ key: "1", value: "[True, False, True]", state: "new" }],
            },
          ],
        },
        {
          title: "Seat 6: row 2 gets [False, True, True]",
          body:
            "Seat 6 is the only reservation of row 2. It lies in both 4-7 and 6-9, so both `flags[1]` and `flags[2]` become `True`.\n\nRow 2 can still use 2-5.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "matrix",
              label: "seats",
              rows: [
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              ],
              states: { "0,1": "out", "0,2": "out", "0,7": "out", "1,5": "active" },
              caption: "processing (2, 6)",
            },
            {
              kind: "hash",
              label: "blocked · [left, middle, right]",
              entries: [
                { key: "1", value: "[True, False, True]" },
                { key: "2", value: "[False, True, True]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Seats 1 and 10 of row 3 are skipped",
          body:
            "`if seat < 2 or seat > 9: continue` - both (3, 1) and (3, 10) fall outside every block, so row 3 never even gets an entry.\n\nThat is the key win: the map only holds rows that can actually lose groups.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "seats",
              rows: [
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              ],
              states: { "0,1": "out", "0,2": "out", "0,7": "out", "1,5": "out", "2,0": "muted", "2,9": "muted" },
              caption: "row 3: nothing to record",
            },
            {
              kind: "hash",
              label: "blocked · [left, middle, right]",
              entries: [
                { key: "1", value: "[True, False, True]" },
                { key: "2", value: "[False, True, True]" },
              ],
            },
          ],
        },
        {
          title: "Start from 2n = 6",
          body:
            "Every row could host two groups, so `total` starts at `2 * n = 6`. Each map entry now tells us how many of those are impossible.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "blocked · [left, middle, right]",
              entries: [
                { key: "1", value: "[True, False, True]" },
                { key: "2", value: "[False, True, True]" },
              ],
            },
            {
              kind: "vars",
              items: [{ name: "total", value: "2n = 6", state: "active" }],
            },
          ],
        },
        {
          title: "Row 1: [T, F, T] → lose one",
          body:
            "Left and right are not both blocked (so no `continue`), and the three flags are not all true - one group fits in 4-7. `total -= 1` → `5`.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "seats",
              rows: [
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              ],
              states: {
                "0,1": "out",
                "0,2": "out",
                "0,3": "found",
                "0,4": "found",
                "0,5": "found",
                "0,6": "found",
                "0,7": "out",
                "1,5": "out",
              },
              caption: "row 1 keeps one group (4-7)",
            },
            {
              kind: "hash",
              label: "blocked · [left, middle, right]",
              entries: [
                { key: "1", value: "[True, False, True]", state: "found" },
                { key: "2", value: "[False, True, True]" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "6 - 1 = 5", state: "active" }] },
          ],
        },
        {
          title: "Row 2: [F, T, T] → lose one",
          body:
            "Same case: only one group fits (2-5), so `total -= 1` → `4`.\n\nNo other rows exist in the map, and rows without reservations keep both groups.",
          pseudoLine: 11,
          codeLine: 17,
          visual: [
            {
              kind: "matrix",
              label: "seats",
              rows: [
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
                [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              ],
              states: {
                "0,1": "out",
                "0,2": "out",
                "0,3": "found",
                "0,4": "found",
                "0,5": "found",
                "0,6": "found",
                "0,7": "out",
                "1,1": "found",
                "1,2": "found",
                "1,3": "found",
                "1,4": "found",
                "1,5": "out",
              },
              caption: "row 2 keeps one group (2-5)",
            },
            {
              kind: "hash",
              label: "blocked · [left, middle, right]",
              entries: [
                { key: "1", value: "[True, False, True]" },
                { key: "2", value: "[False, True, True]", state: "found" },
              ],
            },
            { kind: "vars", items: [{ name: "total", value: "5 - 1 = 4", state: "active" }] },
          ],
        },
        {
          title: "Return 4",
          body:
            "The answer is `4` - the same as the grid solution, but we only ever touched the 6 reserved seats and the 2 rows that appear in the map.\n\n`O(m)` time and `O(m)` space: `n` can be a billion and nothing changes.",
          pseudoLine: 12,
          codeLine: 18,
          note: {
            kind: "tip",
            title: "Why this is optimal",
            text: "Every reserved seat must be read at least once, so O(m) time is a lower bound. Rows without reservations cannot lose a group, so no work is wasted.",
          },
          visual: [
            {
              kind: "answer",
              label: "return",
              value: "4",
              sub: "O(m) time · O(m) space",
            },
          ],
        },
      ],
    },
  ],
};
