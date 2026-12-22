import type { Lesson } from "../../lib/types";

export const finalPricesWithSpecialDiscount: Lesson = {
  question: 1475,
  statement:
    "You are given an array `prices` where `prices[i]` is the price of the i-th item in a shop. If you buy item i, you get a discount equal to `prices[j]` for the smallest `j > i` with `prices[j] <= prices[i]`; if no such j exists there is no discount. Return an array of the final prices.",
  example: {
    input: "prices = [8, 4, 6, 2, 3]",
    output: "[4, 2, 4, 2, 3]",
    explanation:
      "8 − 4 = 4, 4 − 2 = 2, 6 − 2 = 4. The last two items (2 and 3) have no later item that is at most their price, so they keep their prices.",
  },
  tags: ["Array", "Monotonic Stack"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "For every item, walk right until a price no larger shows up.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "result = copy of prices",
        "for i = 0 .. n-1:",
        "    for j = i+1 .. n-1:",
        "        if prices[j] <= prices[i]:",
        "            result[i] = prices[i] - prices[j]",
        "            break",
        "return result",
      ],
      code: `def final_prices(prices):
    result = prices[:]
    for i in range(len(prices)):
        for j in range(i + 1, len(prices)):
            if prices[j] <= prices[i]:
                result[i] = prices[i] - prices[j]
                break
    return result`,
      steps: [
        {
          title: "Item 0: start scanning right",
          body:
            "For each item `i` we look for the first later item that is no more expensive - that price is the discount. `result` starts as a copy of `prices`, so items without a discount keep their price.\n\nPin `i = 0` (price 8) and let `j` walk over everything to its right.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [8, 4, 6, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "result",
              values: [8, 4, 6, 2, 3],
              caption: "copy of prices - nothing discounted yet",
            },
            { kind: "vars", items: [{ name: "n", value: "5" }] },
          ],
        },
        {
          title: "Compare 4 ≤ 8",
          body:
            "`j = 1` gives the neighbour price 4. The condition asks whether it is at most the current price: `4 <= 8` is True.\n\nSo item 0 gets a discount of 4 - the first such price is exactly the one the problem asks for.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [8, 4, 6, 2, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              connectors: [{ from: 0, to: 1, label: "4 ≤ 8", tone: "amber" }],
            },
            {
              kind: "calc",
              left: "4",
              op: "≤",
              right: "8",
              result: "True",
              verdict: "match",
              verdictText: "first price ≤ 8 → discount found",
            },
          ],
        },
        {
          title: "Apply the discount: 8 − 4",
          body:
            "`result[0] = prices[0] - prices[1] = 8 - 4 = 4`, then `break` jumps out of the inner loop.\n\nItem 0 is settled at 4 and `i` moves on to item 1.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [8, 4, 6, 2, 3],
              states: { 0: "found", 1: "compare" },
            },
            {
              kind: "array",
              label: "result",
              values: [4, 4, 6, 2, 3],
              states: { 0: "found" },
              caption: "item 0 is final",
            },
            { kind: "calc", left: "8", op: "−", right: "4", result: "4" },
          ],
        },
        {
          title: "i = 1 · 6 is too big",
          body:
            "`i = 1` has price 4. The next item costs 6, and `6 <= 4` is False - 6 is larger, so it cannot be a discount.\n\n`j` simply moves one step right.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [8, 4, 6, 2, 3],
              states: { 1: "active", 2: "compare" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 2, tone: "mint" }],
            },
            { kind: "array", label: "result", values: [4, 4, 6, 2, 3] },
            {
              kind: "calc",
              left: "6",
              op: "≤",
              right: "4",
              result: "False",
              verdict: "too-big",
              verdictText: "6 > 4 → keep scanning",
            },
          ],
        },
        {
          title: "j = 3 · 2 ≤ 4 → discount",
          body:
            "Now `prices[3] = 2 <= 4` is True, so item 1 gets a discount of 2: `result[1] = 4 - 2 = 2`.\n\nThe loop breaks at the first valid `j` - later prices never get a chance to be a bigger discount.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [8, 4, 6, 2, 3],
              states: { 0: "found", 1: "active", 3: "compare" },
              pointers: [{ name: "i", index: 1 }, { name: "j", index: 3, tone: "mint" }],
              connectors: [{ from: 1, to: 3, label: "2 ≤ 4", tone: "amber" }],
            },
            {
              kind: "array",
              label: "result",
              values: [4, 2, 6, 2, 3],
              states: { 0: "found", 1: "found" },
            },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2" },
          ],
        },
        {
          title: "i = 2 · discount from 2",
          body:
            "`i = 2` has price 6. Scanning right, 2 is the first price that is at most 6 (`2 <= 6`), so `result[2] = 6 - 2 = 4`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [8, 4, 6, 2, 3],
              states: { 0: "found", 1: "found", 2: "active", 3: "compare" },
              pointers: [{ name: "i", index: 2 }, { name: "j", index: 3, tone: "mint" }],
            },
            {
              kind: "array",
              label: "result",
              values: [4, 2, 4, 2, 3],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "calc", left: "6", op: "−", right: "2", result: "4" },
          ],
        },
        {
          title: "i = 3 · 3 > 2, no discount",
          body:
            "`i = 3` has price 2. The only item after it costs 3, and `3 <= 2` is False, so the inner loop ends without a break.\n\n`result[3]` keeps the original 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [8, 4, 6, 2, 3],
              states: { 3: "active", 4: "compare" },
              pointers: [{ name: "i", index: 3 }, { name: "j", index: 4, tone: "mint" }],
            },
            {
              kind: "array",
              label: "result",
              values: [4, 2, 4, 2, 3],
              states: { 3: "muted" },
              caption: "unchanged - no smaller price to the right",
            },
            {
              kind: "calc",
              left: "3",
              op: "≤",
              right: "2",
              result: "False",
              verdict: "too-big",
              verdictText: "3 > 2 → no discount",
            },
          ],
        },
        {
          title: "Last item, then return",
          body:
            "`i = 4` has nothing to its right, so its price stays 3. Every item scanned at most n - 1 neighbours: O(n²) time and O(1) extra space.\n\nReturn the finished array.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [8, 4, 6, 2, 3],
              states: { 4: "active" },
            },
            {
              kind: "array",
              label: "result",
              values: [4, 2, 4, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "answer",
              label: "return",
              value: "[4, 2, 4, 2, 3]",
              sub: "O(n²) time · O(1) extra space",
            },
          ],
        },
      ],
    },
    {
      id: "monotonic-stack",
      name: "Monotonic stack",
      tagline: "Keep unpaid items on a stack; one cheaper price settles several of them at once.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack = []                # indices waiting for a discount",
        "for i, price in enumerate(prices):",
        "    while stack and prices[stack[-1]] >= price:",
        "        prices[stack.pop()] -= price",
        "    stack.append(i)",
        "return prices",
      ],
      code: `def final_prices(prices):
    stack = []
    for i, price in enumerate(prices):
        while stack and prices[stack[-1]] >= price:
            prices[stack.pop()] -= price
        stack.append(i)
    return prices`,
      steps: [
        {
          title: "A stack of waiting items",
          body:
            "Think of the stack as items still hoping for a discount. It always stays **increasing** from bottom to top: an item is only pushed after every waiter with a bigger-or-equal price has been popped.\n\nSo when a new price arrives, the items it can discount are exactly a suffix of the stack - pop until the top is smaller.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "prices", values: [8, 4, 6, 2, 3] },
            { kind: "stack", label: "stack (indices)", items: [], topLabel: "top" },
            {
              kind: "vars",
              items: [{ name: "invariant", value: "prices increase bottom → top" }],
            },
          ],
        },
        {
          title: "i = 0 · push 8",
          body:
            "The stack is empty, so the `while` is skipped and index 0 is pushed. Price 8 is now waiting for a later price that is at most 8.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [8, 4, 6, 2, 3],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "stack",
              label: "stack (indices)",
              items: [{ value: "0 · price 8", state: "active" }],
              topLabel: "top",
            },
          ],
        },
        {
          title: "i = 1 · is 8 ≥ 4?",
          body:
            "New price 4. The top waiter is index 0 with price 8. Compare: `prices[top] >= price` → `8 >= 4` is True, so index 0 can use 4 as its discount.\n\nFirst compute the comparison - the pop comes next.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [8, 4, 6, 2, 3],
              states: { 0: "compare", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "stack",
              label: "stack (indices)",
              items: [{ value: "0 · price 8", state: "compare" }],
              topLabel: "top",
            },
            {
              kind: "calc",
              left: "8",
              op: "≥",
              right: "4",
              result: "True",
              verdict: "match",
              verdictText: "8 can be discounted by 4",
            },
          ],
        },
        {
          title: "Pop 0 · 8 − 4 = 4",
          body:
            "`prices[stack.pop()] -= price` removes index 0 and subtracts 4 from its price: `8 - 4 = 4`. The stack is now empty, so the while ends.\n\nA popped index is done - it found its first valid discount.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [4, 4, 6, 2, 3],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "stack", label: "stack (indices)", items: [], topLabel: "top" },
            { kind: "calc", left: "8", op: "−", right: "4", result: "4" },
          ],
        },
        {
          title: "Push 1 · then 6 waits too",
          body:
            "Index 1 is pushed. Next `i = 2` arrives with price 6: the top price is 4 and `4 >= 6` is False, so no pop happens - index 2 is simply pushed.\n\nThe stack reads 4 then 6, still increasing.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [4, 4, 6, 2, 3],
              states: { 0: "found", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "stack",
              label: "stack (indices)",
              items: [{ value: "1 · price 4" }, { value: "2 · price 6", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "calc",
              left: "4",
              op: "≥",
              right: "6",
              result: "False",
              verdict: "too-small",
              verdictText: "4 < 6 → both keep waiting",
            },
          ],
        },
        {
          title: "i = 3 · compare 6 ≥ 2",
          body:
            "New price 2. Top of stack is index 2 with price 6: `6 >= 2` is True, so index 2 is a candidate to pop.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [4, 4, 6, 2, 3],
              states: { 2: "compare", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "stack",
              label: "stack (indices)",
              items: [{ value: "1 · price 4" }, { value: "2 · price 6", state: "compare" }],
              topLabel: "top",
            },
            {
              kind: "calc",
              left: "6",
              op: "≥",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "6 can be discounted by 2",
            },
          ],
        },
        {
          title: "Pop 2 · 6 − 2 = 4",
          body:
            "Index 2 is popped and discounted: its price becomes 4. The stack is not empty, so the while condition is checked again...",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [4, 4, 4, 2, 3],
              states: { 2: "found", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "stack",
              label: "stack (indices)",
              items: [{ value: "1 · price 4", state: "compare" }],
              topLabel: "top",
            },
            { kind: "calc", left: "6", op: "−", right: "2", result: "4" },
          ],
        },
        {
          title: "Compare again: 4 ≥ 2",
          body:
            "The top is now index 1 with price 4, and `4 >= 2` is still True - the cheap item 2 discounts this waiter too.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [4, 4, 4, 2, 3],
              states: { 1: "compare", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "stack",
              label: "stack (indices)",
              items: [{ value: "1 · price 4", state: "compare" }],
              topLabel: "top",
            },
            {
              kind: "calc",
              left: "4",
              op: "≥",
              right: "2",
              result: "True",
              verdict: "match",
              verdictText: "4 can be discounted by 2 too",
            },
          ],
        },
        {
          title: "Pop 1 · 4 − 2 = 2",
          body:
            "Pop index 1 and subtract: `4 - 2 = 2`. One arriving price settled two earlier items - that is why the total work stays linear even though the while is nested.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [4, 2, 4, 2, 3],
              states: { 1: "found", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "stack", label: "stack (indices)", items: [], topLabel: "top" },
            { kind: "calc", left: "4", op: "−", right: "2", result: "2" },
          ],
        },
        {
          title: "Push 3 · last item 3",
          body:
            "The stack is empty, so index 3 is pushed. For `i = 4` the top price is 2 and `2 >= 3` is False - index 4 is pushed as well.\n\nThe loop ends with stack [3, 4].",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [4, 2, 4, 2, 3],
              states: { 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "stack",
              label: "stack (indices)",
              items: [{ value: "3 · price 2" }, { value: "4 · price 3", state: "active" }],
              topLabel: "top",
            },
            {
              kind: "calc",
              left: "2",
              op: "≥",
              right: "3",
              result: "False",
              verdict: "too-small",
              verdictText: "2 < 3 → keep waiting",
            },
          ],
        },
        {
          title: "Return the prices",
          body:
            "Indices still on the stack never found a discount, so their prices are already final. `return prices` gives `[4, 2, 4, 2, 3]`.\n\nEvery index is pushed once and popped at most once: O(n) time, O(n) space.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "prices",
              values: [4, 2, 4, 2, 3],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "stack",
              label: "stack (indices)",
              items: [{ value: "3 · price 2" }, { value: "4 · price 3" }],
            },
            {
              kind: "answer",
              label: "return",
              value: "[4, 2, 4, 2, 3]",
              sub: "O(n) time · O(n) space",
            },
          ],
        },
      ],
    },
  ],
};
