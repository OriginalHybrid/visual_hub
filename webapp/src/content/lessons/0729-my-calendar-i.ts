import type { Lesson } from "../../lib/types";

export const myCalendarI: Lesson = {
  question: 729,
  statement:
    "Design a calendar that stores half-open intervals `[start, end)`. `book(start, end)` reserves that range if it overlaps nothing already reserved and returns `true`; otherwise it returns `false` and changes nothing. Two intervals overlap only when they share a real point, so `[10,20)` and `[20,30)` can coexist.",
  example: {
    input: '["MyCalendar","book","book","book"] with [[],[10,20],[15,25],[20,30]]',
    output: "[null,true,false,true]",
    explanation:
      "[10,20) is free; [15,25) overlaps it; [20,30) only touches it at 20, so it is free too.",
  },
  tags: ["Design", "Array", "Binary Search", "Binary Search Tree"],
  approaches: [
    {
      id: "scan-every-booking",
      name: "Scan every booking",
      tagline: "Keep all intervals in a list and test the new one against each until an overlap is found.",
      time: "O(n) per book",
      space: "O(n)",
      pseudocode: [
        "bookings = []",
        "def book(start, end):",
        "    for s, e in bookings:",
        "        if start < e and end > s:",
        "            return False",
        "    bookings.append((start, end))",
        "    return True",
      ],
      code: `class MyCalendar:
    def __init__(self):
        self.bookings = []

    def book(self, start, end):
        for s, e in self.bookings:
            if start < e and end > s:
                return False
        self.bookings.append((start, end))
        return True`,
      steps: [
        {
          title: "Book [10, 20): nothing to check",
          body:
            "A booking is a half-open interval `[start, end)`. It fits only if it overlaps no stored interval, so the first booking walks an empty list.\n\nThe loop body never runs - zero intervals are checked.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "array", label: "bookings", values: [], caption: "no intervals stored yet" },
            {
              kind: "vars",
              items: [
                { name: "start", value: "10" },
                { name: "end", value: "20" },
                { name: "checked", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Store [10, 20) → return True",
          body:
            "No overlap was found, so the interval is appended and `book` returns True. After one call `bookings` has exactly one row.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "bookings", values: ["[10, 20)"], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "returned", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Book [15, 25): first overlap test",
          body:
            "For each stored `[s, e)` the overlap test has two halves: the new start must be before the old end, and the new end must be after the old start.\n\nCompare the new booking with [10, 20): compute `15 < 20` first.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "bookings", values: ["[10, 20)"], states: { 0: "compare" } },
            { kind: "vars", items: [{ name: "new", value: "[15, 25)", state: "active" }] },
            {
              kind: "calc",
              label: "start < e",
              left: "15",
              op: "<",
              right: "20",
              result: "True",
              verdict: "match",
              verdictText: "15 starts inside [10, 20)",
            },
          ],
        },
        {
          title: "Book [15, 25): second overlap test",
          body:
            "The first half was true, so Python evaluates the second: `25 > 10`. Both must hold for an overlap.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "bookings", values: ["[10, 20)"], states: { 0: "compare" } },
            {
              kind: "calc",
              label: "end > s",
              left: "25",
              op: ">",
              right: "10",
              result: "True",
              verdict: "match",
              verdictText: "25 ends after [10, 20) begins",
            },
          ],
        },
        {
          title: "Both true → return False",
          body:
            "`15 < 20` and `25 > 10`, so the intervals share the points 15..20. `book` returns False and `bookings` is left untouched.",
          pseudoLine: 5,
          codeLine: 8,
          note: {
            kind: "warn",
            title: "Half-open intervals",
            text: "[10, 20) contains 10 but not 20. That is why [10, 20) and [20, 30) never conflict - the endpoint 20 belongs only to the second.",
          },
          visual: [
            { kind: "array", label: "bookings", values: ["[10, 20)"], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "returned", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Book [20, 30): is 20 < 20?",
          body:
            "The rejected booking was not stored, so the list still holds only [10, 20). The first half of the test is `20 < 20`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: "bookings", values: ["[10, 20)"], states: { 0: "compare" } },
            { kind: "vars", items: [{ name: "new", value: "[20, 30)", state: "active" }] },
            {
              kind: "calc",
              label: "start < e",
              left: "20",
              op: "<",
              right: "20",
              result: "False",
              verdict: "too-small",
              verdictText: "20 is not before 20",
            },
          ],
        },
        {
          title: "Short-circuit → append → True",
          body:
            "The first half is false, so the `and` stops immediately - `30 > 10` is never even evaluated. No overlap: append [20, 30) and return True.\n\nThat completes the example: [null, true, false, true].",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "bookings", values: ["[10, 20)", "[20, 30)"], states: { 1: "found" } },
            {
              kind: "answer",
              label: "book results",
              value: "[null, true, false, true]",
              sub: "one linear scan per booking",
            },
          ],
        },
      ],
    },
    {
      id: "sorted-list-bisect",
      name: "Sorted list + binary search",
      tagline: "Keep bookings sorted by start, bisect the insertion point, and only check the two neighbours.",
      time: "O(log n) search + O(n) insert",
      space: "O(n)",
      pseudocode: [
        "bookings = []                    # sorted by start",
        "def book(start, end):",
        "    i = bisect_left(bookings, (start, end))",
        "    if i > 0 and bookings[i-1][1] > start:",
        "        return False             # overlaps the left neighbour",
        "    if i < len(bookings) and bookings[i][0] < end:",
        "        return False             # overlaps the right neighbour",
        "    bookings.insert(i, (start, end))",
        "    return True",
      ],
      code: `from bisect import bisect_left

class MyCalendar:
    def __init__(self):
        self.bookings = []              # sorted by start

    def book(self, start, end):
        i = bisect_left(self.bookings, (start, end))
        if i > 0 and self.bookings[i - 1][1] > start:
            return False
        if i < len(self.bookings) and self.bookings[i][0] < end:
            return False
        self.bookings.insert(i, (start, end))
        return True`,
      steps: [
        {
          title: "Book [10, 20): bisect an empty list",
          body:
            "`bisect_left` returns the first position whose interval is not smaller than `(start, end)` - exactly where the new booking belongs in sorted order. On an empty list that position is 0.\n\nOnly the neighbours of index 0 could ever overlap.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            { kind: "array", label: "bookings", values: [], caption: "sorted by start" },
            { kind: "vars", items: [{ name: "i", value: "0", state: "active" }] },
          ],
        },
        {
          title: "Both checks short-circuit → insert",
          body:
            "`i > 0` is false, so there is no left neighbour to test; `i < len(bookings)` is `0 < 0`, also false. Insert at 0 and return True.",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "array", label: "bookings", values: ["[10, 20)"], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "returned", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Book [15, 25): bisect finds i = 1",
          body:
            "`(10, 20)` is smaller than `(15, 25)`, so the insertion point lands after it: i = 1.\n\nThe only candidates for overlap are now the left neighbour at 0 and the right neighbour at 1.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            { kind: "array", label: "bookings", values: ["[10, 20)"], states: { 0: "compare" } },
            { kind: "vars", items: [{ name: "i", value: "1", state: "active" }, { name: "new", value: "[15, 25)" }] },
          ],
        },
        {
          title: "Left neighbour: 20 > 15?",
          body:
            "The left neighbour ends at 20. If its end is greater than the new start, the new booking starts inside it. Compute the comparison before deciding.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "array", label: "bookings", values: ["[10, 20)"], states: { 0: "active" } },
            {
              kind: "calc",
              label: "bookings[i-1][1] > start",
              left: "20",
              op: ">",
              right: "15",
              result: "True",
              verdict: "too-big",
              verdictText: "20 > 15 → new start is inside the left neighbour",
            },
          ],
        },
        {
          title: "True → return False",
          body:
            "The condition holds, so `book` rejects: [15, 25) overlaps [10, 20) on 15..20. The list is unchanged.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "array", label: "bookings", values: ["[10, 20)"], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "returned", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Book [20, 30): bisect again",
          body:
            "`(10, 20)` is still smaller than `(20, 30)`, so i = 1 again - right after the only stored interval.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            { kind: "array", label: "bookings", values: ["[10, 20)"] },
            { kind: "vars", items: [{ name: "i", value: "1", state: "active" }, { name: "new", value: "[20, 30)" }] },
          ],
        },
        {
          title: "Left neighbour: 20 > 20?",
          body:
            "Compute the left check: does [10, 20) end after the new start 20?\n\nThe endpoint itself is not shared - 20 is excluded from the first interval.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            { kind: "array", label: "bookings", values: ["[10, 20)"], states: { 0: "compare" } },
            {
              kind: "calc",
              label: "bookings[i-1][1] > start",
              left: "20",
              op: ">",
              right: "20",
              result: "False",
              verdict: "too-small",
              verdictText: "20 is not > 20 → no overlap on the left",
            },
          ],
        },
        {
          title: "Right neighbour: is 1 < 1?",
          body:
            "With i = 1 and one stored interval there is no interval at index 1. The first half of the second check is false, so it short-circuits before comparing any start.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            { kind: "array", label: "bookings", values: ["[10, 20)"] },
            {
              kind: "calc",
              label: "i < len(bookings)",
              left: "1",
              op: "<",
              right: "1",
              result: "False",
              verdict: "too-small",
              verdictText: "no interval at index 1",
            },
          ],
        },
        {
          title: "Insert at 1 → True",
          body:
            "Neither neighbour overlaps, so insert and return True. The list stays sorted, so each booking only ever examines two intervals - though the insert itself shifts elements, which is O(n).",
          pseudoLine: 8,
          codeLine: 13,
          visual: [
            { kind: "array", label: "bookings", values: ["[10, 20)", "[20, 30)"], states: { 1: "found" } },
            {
              kind: "answer",
              label: "book results",
              value: "[null, true, false, true]",
              sub: "O(log n) search · O(n) insert",
            },
          ],
        },
      ],
    },
    {
      id: "bst",
      name: "Binary search tree",
      tagline: "Order intervals in a BST by start: go right when the new one starts after the node ends, left when it ends before the node starts, stop on overlap.",
      time: "O(log n) average per book",
      space: "O(n)",
      pseudocode: [
        "root = None",
        "def book(start, end):",
        "    if root is None: root = Node(start, end); return True",
        "    return root.insert(Node(start, end))",
        "# insert(node) starting at cur:",
        "    if node.start >= cur.end:            # new interval is to the right",
        "        if cur.right is None: cur.right = node; return True",
        "        return cur.right.insert(node)",
        "    if node.end <= cur.start:            # new interval is to the left",
        "        if cur.left is None: cur.left = node; return True",
        "        return cur.left.insert(node)",
        "    return False                        # overlap",
      ],
      code: `class Node:
    def __init__(self, start, end):
        self.start, self.end = start, end
        self.left = self.right = None

    def insert(self, node):
        if node.start >= self.end:
            if self.right is None:
                self.right = node
                return True
            return self.right.insert(node)
        if node.end <= self.start:
            if self.left is None:
                self.left = node
                return True
            return self.left.insert(node)
        return False

class MyCalendar:
    def __init__(self):
        self.root = None

    def book(self, start, end):
        if self.root is None:
            self.root = Node(start, end)
            return True
        return self.root.insert(Node(start, end))`,
      steps: [
        {
          title: "First booking becomes the root",
          body:
            "A BST ordered by start keeps every interval reachable along one path: the left subtree holds intervals ending before this one starts, the right subtree holds intervals starting after this one ends.\n\nThe calendar is empty, so [10, 20) becomes the root and `book` returns True.",
          pseudoLine: 3,
          codeLine: 25,
          visual: [
            { kind: "frames", label: "tree", frames: [{ name: "root", args: "Node(10, 20)", state: "done" }] },
            { kind: "vars", items: [{ name: "returned", value: "True", state: "found" }] },
          ],
        },
        {
          title: "Book [15, 25): start at the root",
          body:
            "The root is not None, so `book` delegates to `insert`. The new node is [15, 25) and `cur` is [10, 20).",
          pseudoLine: 4,
          codeLine: 27,
          visual: [
            {
              kind: "frames",
              label: "call path",
              frames: [{ name: "insert([15, 25])", args: "cur = [10, 20)", state: "active" }],
            },
          ],
        },
        {
          title: "Is 15 >= 20?",
          body:
            "First branch: if the new interval starts at or after the current one ends, it lives entirely to the right.\n\nCompute `15 >= 20`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call path",
              frames: [{ name: "insert([15, 25])", args: "cur = [10, 20)", state: "active" }],
            },
            {
              kind: "calc",
              left: "15",
              op: ">=",
              right: "20",
              result: "False",
              verdict: "too-small",
              verdictText: "15 < 20 → not to the right",
            },
          ],
        },
        {
          title: "Is 25 <= 10?",
          body:
            "Second branch: if the new interval ends at or before the current one starts, it lives entirely to the left.\n\nCompute `25 <= 10`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call path",
              frames: [{ name: "insert([15, 25])", args: "cur = [10, 20)", state: "active" }],
            },
            {
              kind: "calc",
              left: "25",
              op: "<=",
              right: "10",
              result: "False",
              verdict: "too-big",
              verdictText: "25 > 10 → not to the left",
            },
          ],
        },
        {
          title: "Neither → overlap → False",
          body:
            "Not right and not left means the ranges intersect: [15, 25) covers 15..20 of [10, 20). Return False without touching the tree.",
          pseudoLine: 12,
          codeLine: 17,
          visual: [
            {
              kind: "frames",
              label: "call path",
              frames: [{ name: "insert([15, 25])", args: "overlap at [10, 20)", state: "returning" }],
            },
            { kind: "vars", items: [{ name: "returned", value: "False", state: "muted" }] },
          ],
        },
        {
          title: "Book [20, 30): 20 >= 20 → go right",
          body:
            "Compare the new start with the root's end: `20 >= 20` is true. The new interval begins exactly where the root ends, so it belongs on the right.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call path",
              frames: [{ name: "insert([20, 30])", args: "cur = [10, 20)", state: "active" }],
            },
            {
              kind: "calc",
              left: "20",
              op: ">=",
              right: "20",
              result: "True",
              verdict: "match",
              verdictText: "go right",
            },
          ],
        },
        {
          title: "Right child empty → attach → True",
          body:
            "`cur.right` is None, so the node is attached there and insert returns True. The half-open rule is what allows this: sharing the endpoint 20 is not an overlap.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "tree",
              frames: [
                { name: "[10, 20)", args: "root", state: "done" },
                { name: "[20, 30)", args: "right child", state: "active" },
              ],
            },
            {
              kind: "answer",
              label: "book results",
              value: "[null, true, false, true]",
              sub: "O(log n) average per book · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
