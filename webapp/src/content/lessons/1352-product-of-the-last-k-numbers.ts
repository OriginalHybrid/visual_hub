import type { Lesson } from "../../lib/types";

export const productOfTheLastKNumbers: Lesson = {
  question: 1352,
  statement:
    "Design a class `ProductOfNumbers` that keeps a stream of integers: `add(num)` appends `num` to the stream, and `getProduct(k)` returns the product of the last `k` numbers. `getProduct` is only called when the stream holds at least `k` numbers.",
  example: {
    input:
      '["ProductOfNumbers","add","add","add","add","add","getProduct","getProduct","getProduct","add","getProduct"] with [[],[3],[0],[2],[5],[4],[2],[3],[4],[8],[2]]',
    output: "[null, null, null, null, null, null, 20, 40, 0, null, 32]",
    explanation:
      "After 3, 0, 2, 5, 4: last 2 → 20, last 3 → 40, last 4 → 0 (the zero is inside). After add(8): last 2 → 32.",
  },
  tags: ["Array", "Math", "Design", "Data Stream"],
  approaches: [
    {
      id: "store-and-multiply",
      name: "Store and multiply",
      tagline: "Keep the raw stream and multiply the last k numbers on every query.",
      time: "O(1) add · O(k) query",
      space: "O(n)",
      pseudocode: [
        "__init__: nums = []",
        "add(num): nums.append(num)",
        "getProduct(k):",
        "    product = 1",
        "    for num in nums[-k:]:",
        "        product *= num",
        "    return product",
      ],
      code: `class ProductOfNumbers:
    def __init__(self):
        self.nums = []

    def add(self, num):
        self.nums.append(num)

    def getProduct(self, k):
        product = 1
        for num in self.nums[-k:]:
            product *= num
        return product`,
      steps: [
        {
          title: "add(3): the stream starts",
          body:
            "The constructor only creates an empty list; the real data arrives through `add`. Each call appends to the end of `nums`.\n\nFirst value: `nums = [3]`.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3],
              states: { 0: "active" },
              caption: "the newest number sits at the end",
            },
            { kind: "vars", items: [{ name: "stream size", value: "1" }] },
          ],
        },
        {
          title: "add(0): a zero enters",
          body:
            "Appending 0 gives `[3, 0]`. Keep an eye on it: any product whose window contains this zero is 0, no matter what else is in the window.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 0],
              states: { 1: "active" },
            },
            { kind: "vars", items: [{ name: "stream size", value: "2" }] },
          ],
        },
        {
          title: "add 2, 5, 4 → [3, 0, 2, 5, 4]",
          body:
            "Three more appends. The stream is now `[3, 0, 2, 5, 4]` - five numbers, and every `getProduct` will redo its multiplication from scratch.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 0, 2, 5, 4],
              states: { 4: "active" },
            },
            { kind: "vars", items: [{ name: "stream size", value: "5" }] },
          ],
        },
        {
          title: "getProduct(2): multiply 5",
          body:
            "A query of `k = 2` takes the slice `nums[-2:]` = `[5, 4]` and folds it into `product`, starting at 1.\n\nFirst multiplication: `1 × 5 = 5`.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 0, 2, 5, 4],
              window: { from: 3, to: 4 },
              states: { 3: "compare" },
            },
            { kind: "calc", label: "product *= 5", left: "1", op: "×", right: "5", result: "5" },
          ],
        },
        {
          title: "…then multiply 4 → 20",
          body:
            "Second multiplication: `5 × 4 = 20`. The slice is exhausted, so `getProduct(2)` returns **20**.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 0, 2, 5, 4],
              window: { from: 3, to: 4 },
              states: { 3: "found", 4: "compare" },
            },
            { kind: "calc", label: "product *= 4", left: "5", op: "×", right: "4", result: "20", verdict: "match", verdictText: "return 20" },
          ],
        },
        {
          title: "getProduct(3): 2 × 5 × 4 = 40",
          body:
            "The window grows to `[2, 5, 4]` and the same loop runs three times: 1 → 2 → 10 → 40.\n\nNothing is reused from the previous query - that repetition is the weakness.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 0, 2, 5, 4],
              window: { from: 2, to: 4 },
              states: { 2: "compare", 3: "visited", 4: "visited" },
            },
            { kind: "calc", label: "2 × 5 = 10, then × 4", left: "10", op: "×", right: "4", result: "40", verdict: "match", verdictText: "return 40" },
          ],
        },
        {
          title: "getProduct(4): the zero wins",
          body:
            "Now the window is `[0, 2, 5, 4]`. The first factor is 0, so the running product is 0 immediately and stays 0: `0 × 2 × 5 × 4 = 0`.\n\nOne zero poisons every product that includes it.",
          pseudoLine: 6,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 0, 2, 5, 4],
              window: { from: 1, to: 4 },
              states: { 1: "compare", 2: "visited", 3: "visited", 4: "visited" },
            },
            { kind: "calc", label: "product after the zero", left: "0", op: "×", right: "2 × 5 × 4", result: "0", verdict: "match", verdictText: "return 0" },
          ],
        },
        {
          title: "add(8) → [3, 0, 2, 5, 4, 8]",
          body: "One more append. The stream keeps growing and so does the cost of window queries.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 0, 2, 5, 4, 8],
              states: { 5: "active" },
            },
            { kind: "vars", items: [{ name: "stream size", value: "6" }] },
          ],
        },
        {
          title: "getProduct(2): 4 × 8 = 32",
          body:
            "The last query multiplies `[4, 8]`: `1 × 4 = 4`, then `4 × 8 = 32`.\n\nAll queries together returned `[20, 40, 0, 32]` - each one paid O(k).",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 0, 2, 5, 4, 8],
              window: { from: 4, to: 5 },
              states: { 4: "visited", 5: "found" },
            },
            { kind: "calc", left: "4", op: "×", right: "8", result: "32" },
            { kind: "answer", label: "all queries", value: "[20, 40, 0, 32]", sub: "O(k) per query" },
          ],
        },
      ],
    },
    {
      id: "prefix-products",
      name: "Prefix products with a zero reset",
      tagline: "Store running products since the last zero, then any window product is one division.",
      time: "O(1) per operation",
      space: "O(n)",
      pseudocode: [
        "__init__: accu = [1]          # products since the last zero",
        "add(num):",
        "    if num == 0:",
        "        accu = [1]            # a zero restarts the chain",
        "    else:",
        "        accu.append(accu[-1] * num)",
        "getProduct(k):",
        "    if len(accu) <= k:",
        "        return 0              # the window contains a zero",
        "    return accu[-1] // accu[-1 - k]",
      ],
      code: `class ProductOfNumbers:
    def __init__(self):
        self.accu = [1]

    def add(self, num):
        if num == 0:
            self.accu = [1]
        else:
            self.accu.append(self.accu[-1] * num)

    def getProduct(self, k):
        if len(self.accu) <= k:
            return 0
        return self.accu[-1] // self.accu[-1 - k]`,
      steps: [
        {
          title: "accu[0] = 1 is a sentinel",
          body:
            "Idea: `accu[i]` stores the product of everything added since the last zero, up to position i. The initial `[1]` is the empty product, so the first multiplication has something to multiply.\n\nThen the product of the last `k` numbers is `accu[-1] // accu[-1 - k]` - one division, exactly like prefix sums.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "accu",
              values: [1],
              states: { 0: "active" },
              caption: "accu[0] = 1 = product of nothing",
            },
            { kind: "vars", items: [{ name: "meaning", value: "running products since the last zero" }] },
          ],
        },
        {
          title: "add(3): 1 × 3 = 3",
          body:
            "Not a zero, so append `accu[-1] × 3`. `accu = [1, 3]`: the product of everything in the current stretch.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "accu",
              values: [1, 3],
              states: { 1: "active" },
            },
            { kind: "calc", left: "1", op: "×", right: "3", result: "3" },
          ],
        },
        {
          title: "add(0): reset the chain",
          body:
            "A zero makes every product that contains it zero - and dividing by it would be impossible. So instead of appending, throw the chain away: `accu = [1]`.\n\nFrom here on, products are computed as if the stream restarted after the zero.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "accu",
              values: [1],
              states: { 0: "active" },
              caption: "the old [1, 3] is discarded",
            },
            {
              kind: "vars",
              items: [
                { name: "discarded", value: "[1, 3]", state: "muted" },
                { name: "accu", value: "[1]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "add(2): 1 × 2 = 2",
          body: "Append: `accu = [1, 2]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "accu", values: [1, 2], states: { 1: "active" } },
            { kind: "calc", left: "1", op: "×", right: "2", result: "2" },
          ],
        },
        {
          title: "add(5): 2 × 5 = 10",
          body: "Append: `accu = [1, 2, 10]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "accu", values: [1, 2, 10], states: { 2: "active" } },
            { kind: "calc", left: "2", op: "×", right: "5", result: "10" },
          ],
        },
        {
          title: "add(4): 10 × 4 = 40",
          body:
            "Append: `accu = [1, 2, 10, 40]`. The stream is `[3, 0, 2, 5, 4]` but `accu` only describes `[2, 5, 4]` - the part after the zero.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "accu", values: [1, 2, 10, 40], states: { 3: "active" } },
            { kind: "calc", left: "10", op: "×", right: "4", result: "40" },
          ],
        },
        {
          title: "getProduct(2): 40 // 2 = 20",
          body:
            "`k = 2`, `len(accu) = 4 > 2`, so divide: `accu[-1] // accu[-1 - k] = 40 // 2 = 20`.\n\nWhy? `accu[-1]` is the product of the whole current stretch (2·5·4) and `accu[-3]` is the product up to the second element (2) - the division leaves exactly 5·4.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "accu",
              values: [1, 2, 10, 40],
              states: { 1: "compare", 3: "compare" },
              pointers: [
                { name: "accu[-3]", index: 1 },
                { name: "accu[-1]", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "40", op: "//", right: "2", result: "20", verdict: "match", verdictText: "5 × 4" },
          ],
        },
        {
          title: "getProduct(3): 40 // 1 = 40",
          body:
            "`k = 3` → `accu[-4] = 1`, so `40 // 1 = 40`.\n\nCheck: 2 × 5 × 4 = 40.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "accu",
              values: [1, 2, 10, 40],
              states: { 0: "compare", 3: "compare" },
              pointers: [
                { name: "accu[-4]", index: 0 },
                { name: "accu[-1]", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "40", op: "//", right: "1", result: "40", verdict: "match", verdictText: "2 × 5 × 4" },
          ],
        },
        {
          title: "getProduct(4): the guard returns 0",
          body:
            "`k = 4` and `len(accu) = 4`: the condition `len(accu) <= k` is True, so return 0 immediately.\n\nWhy is that right? A window of 4 reaching past `accu`'s start must include the zero that reset the chain - and any product containing 0 is 0. Dividing would silently give the wrong 40.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "accu",
              values: [1, 2, 10, 40],
              states: { 0: "compare", 1: "compare", 2: "compare", 3: "compare" },
              caption: "k = 4 reaches before the reset - the zero is inside",
            },
            { kind: "calc", label: "guard", left: "4", op: "<=", right: "4", result: "True", verdict: "match", verdictText: "return 0" },
          ],
        },
        {
          title: "add(8): 40 × 8 = 320",
          body:
            "Append 8: `accu = [1, 2, 10, 40, 320]`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "array", label: "accu", values: [1, 2, 10, 40, 320], states: { 4: "active" } },
            { kind: "calc", left: "40", op: "×", right: "8", result: "320" },
          ],
        },
        {
          title: "getProduct(2): 320 // 10 = 32",
          body:
            "`k = 2` → `320 // accu[-3] = 320 // 10 = 32`.\n\nEvery operation touched at most one element: add is O(1), and each query is a single division. All queries returned `[20, 40, 0, 32]`.",
          pseudoLine: 10,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "accu",
              values: [1, 2, 10, 40, 320],
              states: { 2: "compare", 4: "compare" },
              pointers: [
                { name: "accu[-3]", index: 2 },
                { name: "accu[-1]", index: 4, tone: "mint" },
              ],
            },
            { kind: "calc", left: "320", op: "//", right: "10", result: "32", verdict: "match", verdictText: "4 × 8" },
            { kind: "answer", label: "all queries", value: "[20, 40, 0, 32]", sub: "O(1) per operation" },
          ],
        },
      ],
    },
  ],
};
