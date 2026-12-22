import type { Lesson } from "../../lib/types";

export const onlineStockSpan: Lesson = {
  question: 901,
  statement:
    "Design a class `StockSpanner` whose `next(price)` receives a daily stock quote and returns the span of that day: the number of consecutive days ending today (today included) whose price was less than or equal to today's price.",
  example: {
    input: 'ops = ["StockSpanner","next","next","next","next","next","next","next"], args = [[],[100],[80],[60],[70],[60],[75],[85]]',
    output: "[null,1,1,1,2,1,4,6]",
    explanation:
      "70 covers the previous 60 → 2. 75 covers 60, 70, 60 → 4. 85 covers 75, 60, 70, 60, 80 → 6.",
  },
  tags: ["Stack", "Design", "Monotonic Stack"],
  approaches: [
    {
      id: "scan-backwards",
      name: "Scan backwards",
      tagline: "Keep every price and literally walk left while the price is ≤ today's.",
      time: "O(n) per next, O(n²) overall",
      space: "O(n)",
      pseudocode: [
        "prices = []",
        "next(price):",
        "    prices.append(price)",
        "    span, i = 1, len(prices) - 2",
        "    while i >= 0 and prices[i] <= price:",
        "        span += 1",
        "        i -= 1",
        "    return span",
      ],
      code: `class StockSpanner:
    def __init__(self):
        self.prices = []

    def next(self, price):
        self.prices.append(price)
        span = 1
        i = len(self.prices) - 2
        while i >= 0 and self.prices[i] <= price:
            span += 1
            i -= 1
        return span`,
      steps: [
        {
          title: "Remember every price",
          body:
            "A span is just a backward count: today counts as 1, and every consecutive earlier day with price ≤ today adds 1. The most literal design keeps every price and walks left on each call.\n\nThe newest price sits at the end of the list.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "prices", values: [], caption: "no days yet" },
            { kind: "vars", items: [{ name: "span", value: "?" }] },
          ],
        },
        {
          title: "next(100): no earlier day",
          body:
            "Append 100. The walk starts at `i = len - 2 = 1 - 2 = -1` - nothing lies before today, so the loop never runs and the span is 1.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "array", label: "prices", values: [100], states: { 0: "active" } },
            { kind: "calc", label: "i = len − 2", left: "1", op: "−", right: "2", result: "−1" },
            { kind: "vars", items: [{ name: "i", value: "-1" }, { name: "span", value: "1" }] },
          ],
        },
        {
          title: "next(80): 100 ≤ 80 is False",
          body:
            "Append 80 and compare with the day before: `100 <= 80` is False, so the streak stops immediately - span 1.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "prices", values: [100, 80], states: { 0: "compare", 1: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "calc", left: "100", op: "≤", right: "80", result: "False" },
            { kind: "vars", items: [{ name: "span", value: "1" }] },
          ],
        },
        {
          title: "next(60): 80 ≤ 60 is False",
          body: "Same story: the previous price 80 is already above 60, so the span is 1.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "prices", values: [100, 80, 60], states: { 1: "compare", 2: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "calc", left: "80", op: "≤", right: "60", result: "False" },
            { kind: "vars", items: [{ name: "span", value: "1" }] },
          ],
        },
        {
          title: "next(70): 60 ≤ 70 → count it",
          body:
            "The previous day 60 is ≤ 70: span becomes 2 and `i` moves onto the 80. The next comparison `80 <= 70` is False, so the walk stops.\n\nSpan 2: today and yesterday.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "array", label: "prices", values: [100, 80, 60, 70], states: { 2: "visited", 1: "compare", 3: "active" }, pointers: [{ name: "i", index: 1 }] },
            { kind: "calc", left: "60", op: "≤", right: "70", result: "True" },
            { kind: "calc", left: "80", op: "≤", right: "70", result: "False" },
            { kind: "vars", items: [{ name: "span", value: "2", state: "new" }] },
          ],
        },
        {
          title: "next(60): 70 ≤ 60 is False",
          body: "Yesterday's 70 is above 60 → span 1.",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "prices", values: [100, 80, 60, 70, 60], states: { 3: "compare", 4: "active" }, pointers: [{ name: "i", index: 3 }] },
            { kind: "calc", left: "70", op: "≤", right: "60", result: "False" },
            { kind: "vars", items: [{ name: "span", value: "1" }] },
          ],
        },
        {
          title: "next(75): four days",
          body:
            "Walk left from index 4: `60 <= 75` True (span 2), `70 <= 75` True (3), `60 <= 75` True (4), then `80 <= 75` is False. Span 4.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [100, 80, 60, 70, 60, 75],
              states: { 4: "visited", 3: "visited", 2: "visited", 1: "compare", 5: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", left: "60", op: "≤", right: "75", result: "True" },
            { kind: "calc", left: "70", op: "≤", right: "75", result: "True" },
            { kind: "calc", left: "60", op: "≤", right: "75", result: "True" },
            { kind: "calc", left: "80", op: "≤", right: "75", result: "False" },
            { kind: "vars", items: [{ name: "span", value: "4", state: "new" }] },
          ],
        },
        {
          title: "next(85): five days, then 100 stops it",
          body:
            "`75, 60, 70, 60, 80` are all ≤ 85 - five days - and `100 <= 85` is False. Span = 1 + 5 = 6.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [100, 80, 60, 70, 60, 75, 85],
              states: { 0: "compare", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "100", op: "≤", right: "85", result: "False" },
            { kind: "calc", label: "span", left: "1", op: "+", right: "5", result: "6" },
            { kind: "vars", items: [{ name: "span", value: "6", state: "found" }] },
          ],
        },
        {
          title: "All spans computed - by brute force",
          body:
            "Correct, but look at the rescans: the 60 at index 2 is compared again for 70, 75 and 85. A long increasing series makes every call O(n) and the total O(n²).\n\nOutput: `[null,1,1,1,2,1,4,6]`.",
          pseudoLine: 8,
          codeLine: 12,
          note: {
            kind: "warn",
            title: "The cost",
            text: "Each call may walk back to the start of the list, and nothing learned during one call is reused by the next.",
          },
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [100, 80, 60, 70, 60, 75, 85],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited" },
            },
            {
              kind: "answer",
              label: "output",
              value: "[null,1,1,1,2,1,4,6]",
              sub: "O(n²) overall - every call rescans",
            },
          ],
        },
      ],
    },
    {
      id: "monotonic-stack",
      name: "Monotonic stack",
      tagline: "Stack (price, span) blocks with decreasing prices; each new price absorbs every block it covers.",
      time: "O(1) amortized per next, O(n) overall",
      space: "O(n)",
      pseudocode: [
        "stack = []          # (price, span), prices strictly decreasing",
        "next(price):",
        "    span = 1",
        "    while stack and stack[-1].price <= price:",
        "        span += stack.pop().span",
        "    stack.append((price, span))",
        "    return span",
      ],
      code: `class StockSpanner:
    def __init__(self):
        self.stack = []   # (price, span), decreasing prices

    def next(self, price):
        span = 1
        while self.stack and self.stack[-1][0] <= price:
            span += self.stack.pop()[1]
        self.stack.append((price, span))
        return span`,
      steps: [
        {
          title: "Blocks of days on a stack",
          body:
            "Each entry `(price, span)` summarizes a block of consecutive days: its price and how many days the block already covers. Entries are pushed only after smaller ones are popped, so prices strictly decrease from bottom to top.\n\nWhen a new price arrives, every block it covers is popped and its span absorbed - that is the entire algorithm.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [{ kind: "stack", label: "stack  (price · span)", items: [], topLabel: "top" }],
        },
        {
          title: "next(100): nothing on the stack",
          body:
            "The `while` guard needs a non-empty stack, so there is no comparison to make. `span = 1`, push `(100,1)`, return 1.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "stack", label: "stack  (price · span)", items: [{ value: "100 · span 1", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "span", value: "1" }, { name: "return", value: "1", state: "found" }] },
          ],
        },
        {
          title: "next(80): 100 ≤ 80 is False",
          body:
            "Compare with the top before doing anything: `100 <= 80` is False, so nothing pops. Push `(80,1)` - the stack still decreases downward. Return 1.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "100", op: "≤", right: "80", result: "False" },
            {
              kind: "stack",
              label: "stack  (price · span)",
              items: [{ value: "100 · span 1" }, { value: "80 · span 1", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "span", value: "1" }, { name: "return", value: "1", state: "found" }] },
          ],
        },
        {
          title: "next(60): 80 ≤ 60 is False",
          body: "Same again: 80 is above 60, so push `(60,1)` and return 1. Bottom → top: 100, 80, 60.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "80", op: "≤", right: "60", result: "False" },
            {
              kind: "stack",
              label: "stack  (price · span)",
              items: [{ value: "100 · span 1" }, { value: "80 · span 1" }, { value: "60 · span 1", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "return", value: "1", state: "found" }] },
          ],
        },
        {
          title: "next(70): 60 ≤ 70 → absorb it",
          body:
            "`60 <= 70` is True, so the 60-block is fully covered: `span = 1 + 1 = 2`, pop. The new top is 80: `80 <= 70` is False → stop.\n\nPush `(70,2)` - one entry now stands for two days.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "60", op: "≤", right: "70", result: "True" },
            { kind: "calc", left: "80", op: "≤", right: "70", result: "False" },
            {
              kind: "stack",
              label: "stack  (price · span)",
              items: [{ value: "100 · span 1" }, { value: "80 · span 1" }, { value: "70 · span 2", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "span", value: "2", state: "new" }, { name: "return", value: "2", state: "found" }] },
          ],
        },
        {
          title: "next(60): 70 ≤ 60 is False",
          body: "The top 70 is above 60, so push `(60,1)` and return 1.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", left: "70", op: "≤", right: "60", result: "False" },
            {
              kind: "stack",
              label: "stack  (price · span)",
              items: [
                { value: "100 · span 1" },
                { value: "80 · span 1" },
                { value: "70 · span 2" },
                { value: "60 · span 1", state: "active" },
              ],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "return", value: "1", state: "found" }] },
          ],
        },
        {
          title: "next(75): absorb 60 and 70",
          body:
            "`60 <= 75` True → span 2, pop; `70 <= 75` True → span 4, pop (the 70-block's span 2 covered two days at once); `80 <= 75` False → stop.\n\nPush `(75,4)` and return 4.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "60", op: "≤", right: "75", result: "True" },
            { kind: "calc", left: "70", op: "≤", right: "75", result: "True" },
            { kind: "calc", left: "80", op: "≤", right: "75", result: "False" },
            {
              kind: "stack",
              label: "stack  (price · span)",
              items: [{ value: "100 · span 1" }, { value: "80 · span 1" }, { value: "75 · span 4", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "span", value: "4", state: "new" }, { name: "return", value: "4", state: "found" }] },
          ],
        },
        {
          title: "next(85): absorb 75 and 80",
          body:
            "`75 <= 85` True → span 5; `80 <= 85` True → span 6; `100 <= 85` False → stop. Push `(85,6)` and return 6.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "75", op: "≤", right: "85", result: "True" },
            { kind: "calc", left: "80", op: "≤", right: "85", result: "True" },
            { kind: "calc", left: "100", op: "≤", right: "85", result: "False" },
            {
              kind: "stack",
              label: "stack  (price · span)",
              items: [{ value: "100 · span 1" }, { value: "85 · span 6", state: "active" }],
              topLabel: "top",
            },
            { kind: "vars", items: [{ name: "span", value: "6", state: "found" }, { name: "return", value: "6", state: "found" }] },
          ],
        },
        {
          title: "Each block pushed once, popped once",
          body:
            "Across all calls every entry is pushed once and popped at most once, so n calls cost O(n) total - amortized O(1) each, with O(n) space.\n\nOutput: `[null,1,1,1,2,1,4,6]`.",
          pseudoLine: 7,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why amortized O(1)",
            text: "A block can be popped only after it was pushed, and each call pushes one block - so over n calls there are at most n pops in total.",
          },
          visual: [
            {
              kind: "stack",
              label: "stack at the end",
              items: [{ value: "100 · span 1" }, { value: "85 · span 6", state: "found" }],
              topLabel: "top",
            },
            {
              kind: "answer",
              label: "output",
              value: "[null,1,1,1,2,1,4,6]",
              sub: "amortized O(1) per call · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
