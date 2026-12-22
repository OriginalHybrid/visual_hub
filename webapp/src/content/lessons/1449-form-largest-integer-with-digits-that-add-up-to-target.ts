import type { Lesson } from "../../lib/types";

export const formLargestInteger: Lesson = {
  question: 1449,
  statement:
    "You are given an array `cost` where `cost[i]` is the price of digit `i + 1`, and an integer `target`. Return the largest integer - as a string - that can be formed with digits whose costs add up to exactly `target`. If no digits fit exactly, return `\"0\"`.",
  example: {
    input: "cost = [4,3,2,5,6,7,2,5,5], target = 9",
    output: '"7772"',
    explanation: "7772 costs 2 + 2 + 2 + 3 = 9: four digits, the most possible, and no other 4-digit number with total cost 9 is larger.",
  },
  tags: ["Array", "Math", "String", "Dynamic Programming"],
  approaches: [
    {
      id: "dp-number",
      name: "DP storing the number",
      tagline: "dp[t] = the largest number that costs exactly t, built by appending one digit at a time.",
      time: "O(t²)",
      space: "O(t)",
      pseudocode: [
        "dp[t] = largest number costing exactly t (-1 = impossible)",
        "dp[0] = 0",
        "for t from 1 to target:",
        "    for each digit d with cost c:",
        "        if t >= c and dp[t - c] >= 0:",
        "            dp[t] = max(dp[t], dp[t - c] * 10 + d)",
        'return str(dp[target]) if dp[target] >= 0 else "0"',
      ],
      code: `def largest_number(cost, target):
    dp = [-1] * (target + 1)
    dp[0] = 0
    for t in range(1, target + 1):
        for d, c in enumerate(cost, start=1):
            if t >= c and dp[t - c] >= 0:
                dp[t] = max(dp[t], dp[t - c] * 10 + d)
    return str(dp[target]) if dp[target] >= 0 else "0"`,
      steps: [
        {
          title: "dp[t] = best number for cost t",
          body:
            "The most literal idea: solve the problem for every smaller budget. `dp[t]` is the largest number that costs exactly `t`, or -1 when `t` cannot be formed at all.\n\n`dp[0] = 0` is the empty number - cost nothing, value 0. Every other entry starts as -1 (unknown).",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "cost (cell i = cost of digit i + 1)",
              values: [4, 3, 2, 5, 6, 7, 2, 5, 5],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
            },
            {
              kind: "array",
              label: "dp",
              values: [0, -1, -1, -1, -1, -1, -1, -1, -1, -1],
              states: { 0: "found" },
              caption: "index = total cost · value = largest number (-1 = impossible)",
            },
            { kind: "vars", items: [{ name: "target", value: "9" }] },
          ],
        },
        {
          title: "t = 2: digit 7 costs 2 → dp[2] = 7",
          body:
            "Only digits 3 and 7 cost 2. Trying them in order: `0 * 10 + 3 = 3`, then `0 * 10 + 7 = 7`.\n\n7 beats 3, so `dp[2] = 7`. Appending a digit always means `previous * 10 + digit`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, -1, 7, "·", "·", "·", "·", "·", "·", "·"],
              states: { 0: "compare", 2: "active" },
              pointers: [{ name: "t", index: 2 }],
            },
            {
              kind: "calc",
              label: "digit 7, from dp[0]",
              left: "0",
              op: "×10 +",
              right: "7",
              result: "7",
              verdict: "match",
              verdictText: "beats 0×10 + 3 = 3",
            },
          ],
        },
        {
          title: "t = 4: dp[2] = 7 → 7×10 + 7 = 77",
          body:
            "Cost 4 can be paid as digit 1 alone (`1`), as 3 + dp[2] (`73`), or as 7 + dp[2] (`77`).\n\nThe last digit decides: extending the best prefix with the largest digit wins, so `dp[4] = 77`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, -1, 7, 2, 77, "·", "·", "·", "·", "·"],
              states: { 2: "compare", 4: "active" },
              pointers: [{ name: "t", index: 4 }],
            },
            {
              kind: "calc",
              label: "digit 7, from dp[2]",
              left: "7",
              op: "×10 +",
              right: "7",
              result: "77",
              verdict: "match",
              verdictText: "beats 7×10 + 3 = 73",
            },
          ],
        },
        {
          title: "t = 6: dp[4] = 77 → 777",
          body:
            "Cost 6 can be paid as 4 + 2, and `dp[4] = 77` is the best number for cost 4: extending it with another 7 gives `777`.\n\nThe competing 3-extension gives only `773`, so `dp[6] = 777`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, -1, 7, 2, 77, 72, 777, "·", "·", "·"],
              states: { 4: "compare", 6: "active" },
              pointers: [{ name: "t", index: 6 }],
            },
            {
              kind: "calc",
              label: "digit 7, from dp[4]",
              left: "77",
              op: "×10 +",
              right: "7",
              result: "777",
              verdict: "match",
              verdictText: "beats 77×10 + 3 = 773",
            },
          ],
        },
        {
          title: "t = 8: 7777 beats 7773",
          body:
            "For cost 8, `dp[6] = 777` plus digit 7 gives `7777`, while plus digit 3 gives `7773`.\n\nSame length, and 7777 is larger at the last position - so `dp[8] = 7777`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, -1, 7, 2, 77, 72, 777, 772, 7777, "·"],
              states: { 6: "compare", 8: "active" },
              pointers: [{ name: "t", index: 8 }],
            },
            {
              kind: "calc",
              label: "digit 7, from dp[6]",
              left: "777",
              op: "×10 +",
              right: "7",
              result: "7777",
              verdict: "match",
              verdictText: "beats 777×10 + 3 = 7773",
            },
          ],
        },
        {
          title: "t = 9: dp[6] = 777 → 7772",
          body:
            "Now the real target. Digit 2 costs 3, so it can extend `dp[6] = 777`: `777 * 10 + 2 = 7772`, a 4-digit number.\n\nDigit 1 had set `dp[9] = 721` a moment earlier - 7772 replaces it.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, -1, 7, 2, 77, 72, 777, 772, 7777, 7772],
              states: { 6: "compare", 9: "active" },
              pointers: [{ name: "t", index: 9 }],
            },
            {
              kind: "calc",
              label: "digit 2, from dp[6]",
              left: "777",
              op: "×10 +",
              right: "2",
              result: "7772",
              verdict: "match",
              verdictText: "beats 721",
            },
          ],
        },
        {
          title: "t = 9: 7727 is smaller than 7772",
          body:
            "Digit 7 extends `dp[7] = 772` into `7727`. Same length as 7772, but compare position by position: 7 = 7, 7 = 7, 2 < 7.\n\nSo `dp[9]` keeps 7772.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, -1, 7, 2, 77, 72, 777, 772, 7777, 7772],
              states: { 7: "compare", 9: "active" },
              pointers: [{ name: "t", index: 9 }],
            },
            {
              kind: "calc",
              label: "digit 7, from dp[7]",
              left: "772",
              op: "×10 +",
              right: "7",
              result: "7727",
              verdict: "too-small",
              verdictText: "7727 < best 7772",
            },
          ],
        },
        {
          title: "t = 9: 779 - three digits lose",
          body:
            "Digits 8 and 9 cost 5, so they extend `dp[4] = 77` into `778` and `779`.\n\nA 9 looks impressive, but these numbers have only 3 digits while 7772 has 4 - and any 4-digit number is larger than any 3-digit one.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, -1, 7, 2, 77, 72, 777, 772, 7777, 7772],
              states: { 4: "compare", 9: "active" },
              pointers: [{ name: "t", index: 9 }],
            },
            {
              kind: "calc",
              label: "digit 9, from dp[4]",
              left: "77",
              op: "×10 +",
              right: "9",
              result: "779",
              verdict: "too-small",
              verdictText: "3 digits < 4 digits",
            },
          ],
        },
        {
          title: 'Return "7772"',
          body:
            "All costs and digits have been tried, so `dp[9] = 7772` is final and `str` turns it into the required string.\n\nTime is O(t²) because comparing and building the big integers costs O(t) each.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "dp",
              values: [0, -1, 7, 2, 77, 72, 777, 772, 7777, 7772],
              states: { 9: "found" },
              pointers: [{ name: "answer", index: 9 }],
            },
            { kind: "answer", label: "return", value: '"7772"', sub: "cost 2 + 2 + 2 + 3 = 9" },
          ],
        },
      ],
    },
    {
      id: "dp-digit-bags",
      name: "DP with digit counts",
      tagline: "Store each best number as counts of digits 1-9: compare length first, then digits from 9 down.",
      time: "O(9² · t)",
      space: "O(9 · t)",
      pseudocode: [
        "dp[t] = best bag of digits costing exactly t",
        "for t from 1 to target:",
        "    for each digit d with cost c:",
        "        if t >= c and dp[t - c] exists:",
        "            bag = dp[t - c] with one more d",
        "            if bag beats dp[t] - more digits first, then larger digits:",
        "                dp[t] = bag",
        "spell dp[target] out, digits 9 down to 1",
        'return "0" if dp[target] is empty',
      ],
      code: `def largest_number(cost, target):
    dp = [None] * (target + 1)
    dp[0] = [0] * 9                    # counts of digits 1..9
    for t in range(1, target + 1):
        for d, c in enumerate(cost, start=1):
            if t < c or dp[t - c] is None:
                continue
            bag = dp[t - c] + []          # copy the best bag
            bag[d - 1] += 1
            if dp[t] is None or (sum(bag), bag[::-1]) > (sum(dp[t]), dp[t][::-1]):
                dp[t] = bag
    if dp[target] is None:
        return "0"
    return "".join(str(d) * dp[target][d - 1] for d in range(9, 0, -1))`,
      steps: [
        {
          title: "dp[t] = best bag of digits",
          body:
            "Instead of storing a huge number, store how many of each digit it uses - a 9-slot *bag*. `dp[0]` is the empty bag, everything else is unknown.\n\nComparing two bags: the one with **more digits** wins; on a tie compare the count of 9s, then 8s, and so on down to 1s.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "cost (cell i = cost of digit i + 1)",
              values: [4, 3, 2, 5, 6, 7, 2, 5, 5],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
            },
            {
              kind: "array",
              label: "dp (best bag, spelled out)",
              values: ["∅", "·", "·", "·", "·", "·", "·", "·", "·", "·"],
              states: { 0: "found" },
              caption: "∅ = empty bag · each bag is shown as the number it spells",
            },
          ],
        },
        {
          title: "t = 2: one 3 vs one 7 → 7 wins",
          body:
            "Digits 3 and 7 both cost 2, so each gives a 1-digit bag. Same length, so compare from 9 down: the bag with the 7 has a larger digit at the first difference.\n\n`dp[2]` becomes the bag `{7}`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "candidates at t = 2",
              entries: [
                { key: "3", value: "×1" },
                { key: "7", value: "×1", state: "found" },
              ],
            },
            {
              kind: "array",
              label: "dp (best bag, spelled out)",
              values: ["∅", "·", "7", "·", "·", "·", "·", "·", "·", "·"],
              states: { 2: "active" },
              pointers: [{ name: "t", index: 2 }],
            },
          ],
        },
        {
          title: "t = 4: {7} + 7 = {7, 7}",
          body:
            "From `dp[2] = {7}` we can add another 7 (cost 2). The rival is `{7, 3}`: both bags have two digits, but a second 7 beats a 3.\n\n`dp[4] = {7, 7}`, which spells 77.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "dp[4] candidates",
              entries: [
                { key: "7", value: "×2", state: "found" },
                { key: "3", value: "×1", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "dp (best bag, spelled out)",
              values: ["∅", "·", "7", "2", "77", "·", "·", "·", "·", "·"],
              states: { 4: "active" },
              pointers: [{ name: "t", index: 4 }],
            },
          ],
        },
        {
          title: "t = 6: {7, 7} + 7 = {7, 7, 7}",
          body:
            "Extending the best bag for cost 4 with another 7 gives three 7s, which spells 777.\n\nAny bag using a 3 instead is lexicographically smaller, so `dp[6] = {7, 7, 7}`.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "dp[6]",
              entries: [{ key: "7", value: "×3", state: "found" }],
            },
            {
              kind: "array",
              label: "dp (best bag, spelled out)",
              values: ["∅", "·", "7", "2", "77", "72", "777", "·", "·", "·"],
              states: { 6: "active" },
              pointers: [{ name: "t", index: 6 }],
            },
          ],
        },
        {
          title: "t = 8: {7,7,7,7} beats {7,7,7,3}",
          body:
            "Two 4-digit bags compete: `{7, 7, 7, 3}` and `{7, 7, 7, 7}`. Equal length, equal counts of 9 and 8 - then the fourth bag has one more 7.\n\n`dp[8] = {7, 7, 7, 7}`, spelling 7777.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "dp[8] candidates",
              entries: [
                { key: "7", value: "×4", state: "found" },
                { key: "3", value: "×1", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "dp (best bag, spelled out)",
              values: ["∅", "·", "7", "2", "77", "72", "777", "772", "7777", "·"],
              states: { 8: "active" },
              pointers: [{ name: "t", index: 8 }],
            },
          ],
        },
        {
          title: "t = 9: {7, 7, 7} + 2 → 7772",
          body:
            "At the target, digit 2 costs 3 and extends `dp[6] = {7, 7, 7}` into `{7, 7, 7, 2}` - four digits, spelled 7772.\n\nIt is the first 4-digit bag found for cost 9, so `dp[9]` takes it.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "dp[9] after digit 2",
              entries: [
                { key: "7", value: "×3" },
                { key: "2", value: "×1", state: "new" },
              ],
            },
            {
              kind: "array",
              label: "dp (best bag, spelled out)",
              values: ["∅", "·", "7", "2", "77", "72", "777", "772", "7777", "7772"],
              states: { 6: "compare", 9: "active" },
              pointers: [{ name: "t", index: 9 }],
            },
          ],
        },
        {
          title: "t = 9: {7, 7, 3, 2} loses the tie-break",
          body:
            "Digit 3 extends `dp[7] = {7, 7, 2}` into `{7, 7, 3, 2}` - again four digits, spelled 7732.\n\nSame length, so compare from 9 down: its count of 7s is 2 against 3. Existing best stays.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "dp[9] candidates",
              entries: [
                { key: "7", value: "×3", state: "found" },
                { key: "2", value: "×1", state: "found" },
                { key: "3", value: "×1", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "dp (best bag, spelled out)",
              values: ["∅", "·", "7", "2", "77", "72", "777", "772", "7777", "7772"],
              states: { 7: "compare", 9: "active" },
              pointers: [{ name: "t", index: 9 }],
            },
          ],
        },
        {
          title: "t = 9: a 9 cannot beat four digits",
          body:
            "Digit 9 extends `dp[4] = {7, 7}` into `{7, 7, 9}`, spelling 977. It contains the biggest digit - but only 3 of them.\n\nLength is compared first, so the 4-digit 7772 still wins.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "dp[9] candidates",
              entries: [
                { key: "7", value: "×3", state: "found" },
                { key: "2", value: "×1", state: "found" },
                { key: "9", value: "×1", state: "muted" },
              ],
            },
            {
              kind: "array",
              label: "dp (best bag, spelled out)",
              values: ["∅", "·", "7", "2", "77", "72", "777", "772", "7777", "7772"],
              states: { 4: "compare", 9: "active" },
              pointers: [{ name: "t", index: 9 }],
            },
          ],
        },
        {
          title: 'Spell it out: "7772"',
          body:
            "For each digit from 9 down to 1, repeat it as many times as the final bag counts: three 7s, then one 2.\n\nThe concatenation is `7772` - the largest number, without ever doing big-integer arithmetic.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "dp[9]",
              entries: [
                { key: "7", value: "×3", state: "found" },
                { key: "2", value: "×1", state: "found" },
              ],
            },
            { kind: "array", label: "result", chars: true, values: ["7", "7", "7", "2"], states: { 0: "found", 1: "found", 2: "found", 3: "found" } },
            { kind: "answer", label: "return", value: '"7772"', sub: "O(9² · t) time · O(9 · t) space" },
          ],
        },
      ],
    },
    {
      id: "dp-length-greedy",
      name: "Length DP + greedy rebuild",
      tagline: "First compute the maximum digit count for every cost, then pick digits 9 down to 1.",
      time: "O(9 · t)",
      space: "O(t)",
      pseudocode: [
        "dp[t] = maximum number of digits that cost exactly t",
        "dp[0] = 0; dp[1..target] = -1",
        "for t from 1 to target:",
        "    for each cost c:",
        "        if t >= c and dp[t - c] >= 0:",
        "            dp[t] = max(dp[t], dp[t - c] + 1)",
        'if dp[target] < 0: return "0"',
        "for d from 9 down to 1:",
        "    while target >= cost[d-1] and dp[target] == dp[target - cost[d-1]] + 1:",
        "        target -= cost[d-1]",
        "        result.append(d)",
        'return "".join(result)',
      ],
      code: `def largest_number(cost, target):
    dp = [-1] * (target + 1)
    dp[0] = 0
    for t in range(1, target + 1):
        for c in cost:
            if t >= c and dp[t - c] >= 0:
                dp[t] = max(dp[t], dp[t - c] + 1)
    if dp[target] < 0:
        return "0"
    result = []
    for d in range(9, 0, -1):
        while target >= cost[d - 1] and dp[target] == dp[target - cost[d - 1]] + 1:
            target -= cost[d - 1]
            result.append(str(d))
    return "".join(result)`,
      steps: [
        {
          title: "dp[t] = maximum digit count",
          body:
            "The key observation: among numbers with the same cost, the one with **more digits** is always larger. So first find, for every cost, the maximum number of digits.\n\n`dp[0] = 0` (no digits, no cost) and everything else is unknown (-1).",
          pseudoLine: 2,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "cost (cell i = cost of digit i + 1)",
              values: [4, 3, 2, 5, 6, 7, 2, 5, 5],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
            },
            {
              kind: "array",
              label: "dp = max digits",
              values: [0, -1, -1, -1, -1, -1, -1, -1, -1, -1],
              states: { 0: "found" },
            },
          ],
        },
        {
          title: "t = 2: the cheapest digits cost 2",
          body:
            "Digits 3 and 7 both cost 2, so `dp[2] = dp[0] + 1 = 1`: one digit is the most we can fit into cost 2.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp = max digits",
              values: [0, -1, 1, "·", "·", "·", "·", "·", "·", "·"],
              states: { 0: "compare", 2: "active" },
              pointers: [{ name: "t", index: 2 }],
            },
            { kind: "calc", label: "dp[2] = dp[0] + 1", left: "0", op: "+", right: "1", result: "1" },
          ],
        },
        {
          title: "t = 4: dp[2] + 1 = 2",
          body:
            "From cost 2 we can add one more digit of cost 2: `dp[4] = dp[2] + 1 = 2`.\n\nDigit 1 costs 4 on its own and gives only 1 digit, so it loses.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp = max digits",
              values: [0, -1, 1, 1, 2, "·", "·", "·", "·", "·"],
              states: { 2: "compare", 4: "active" },
              pointers: [{ name: "t", index: 4 }],
            },
            { kind: "calc", label: "dp[4] = dp[2] + 1", left: "1", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "t = 6: dp[4] + 1 = 3",
          body:
            "Same extension: `dp[6] = dp[4] + 1 = 3` digits. Cost 6 can also buy digit 5 alone, but that is only 1 digit.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp = max digits",
              values: [0, -1, 1, 1, 2, 2, 3, "·", "·", "·"],
              states: { 4: "compare", 6: "active" },
              pointers: [{ name: "t", index: 6 }],
            },
            { kind: "calc", label: "dp[6] = dp[4] + 1", left: "2", op: "+", right: "1", result: "3" },
          ],
        },
        {
          title: "t = 8: dp[6] + 1 = 4",
          body:
            "`dp[8] = dp[6] + 1 = 4` - four digits is the maximum for cost 8.\n\nFive digits would cost at least 5 × 2 = 10, so 4 is provably the ceiling here.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp = max digits",
              values: [0, -1, 1, 1, 2, 2, 3, 3, 4, "·"],
              states: { 6: "compare", 8: "active" },
              pointers: [{ name: "t", index: 8 }],
            },
            { kind: "calc", label: "dp[8] = dp[6] + 1", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "t = 9: dp[9] = 4, the answer length",
          body:
            "For the target, `dp[9] = 4` - reachable from `dp[6] + 1` (digit 2) and from `dp[7] + 1` (digit 7).\n\nSo the answer has exactly 4 digits; the rest of the algorithm decides which ones.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "dp = max digits",
              values: [0, -1, 1, 1, 2, 2, 3, 3, 4, 4],
              states: { 6: "compare", 7: "compare", 9: "active" },
              pointers: [{ name: "t", index: 9 }],
            },
            { kind: "calc", label: "dp[9] = dp[7] + 1", left: "3", op: "+", right: "1", result: "4" },
          ],
        },
        {
          title: "Digit 9? dp[9] ≠ dp[4] + 1",
          body:
            "Now rebuild greedily, starting from the biggest digit. Digit 9 costs 5: if it could be appended, we would have `dp[9] = dp[4] + 1`.\n\nBut `4 ≠ 3`. Digit 8 costs the same 5, so it fails for the same reason.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "cost",
              values: [4, 3, 2, 5, 6, 7, 2, 5, 5],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 8: "active" },
              pointers: [{ name: "d", index: 8 }],
            },
            {
              kind: "array",
              label: "dp = max digits",
              values: [0, -1, 1, 1, 2, 2, 3, 3, 4, 4],
              states: { 4: "compare", 9: "active" },
              pointers: [{ name: "target", index: 9 }],
            },
            { kind: "calc", label: "digit 9 (cost 5)", left: "dp[9] = 4", op: "≠", right: "dp[4] + 1 = 3", result: "skip" },
          ],
        },
        {
          title: "Digit 7 fits: target 9 → 7",
          body:
            "Digit 7 costs 2: `dp[9] = 4` and `dp[7] + 1 = 4` - equal, so a 7 can be the first digit.\n\nAppend it, pay its cost, and continue with `target = 7`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "cost",
              values: [4, 3, 2, 5, 6, 7, 2, 5, 5],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 6: "active" },
              pointers: [{ name: "d", index: 6 }],
            },
            {
              kind: "array",
              label: "dp = max digits",
              values: [0, -1, 1, 1, 2, 2, 3, 3, 4, 4],
              states: { 7: "compare", 9: "active" },
              pointers: [{ name: "target", index: 9 }],
            },
            { kind: "array", label: "result", chars: true, values: ["7"], states: { 0: "found" } },
            { kind: "calc", label: "digit 7 (cost 2)", left: "dp[9] = 4", op: "=", right: "dp[7] + 1 = 4", result: "take 7", verdict: "match" },
          ],
        },
        {
          title: "Digit 7 again: target 7 → 5",
          body:
            "With `target = 7`, the same check passes: `dp[7] = 3 = dp[5] + 1`. Another 7.\n\nThe result is now `77`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "dp = max digits",
              values: [0, -1, 1, 1, 2, 2, 3, 3, 4, 4],
              states: { 5: "compare", 7: "active" },
              pointers: [{ name: "target", index: 7 }],
            },
            { kind: "array", label: "result", chars: true, values: ["7", "7"], states: { 1: "found" } },
            { kind: "calc", label: "digit 7 (cost 2)", left: "dp[7] = 3", op: "=", right: "dp[5] + 1 = 3", result: "take 7", verdict: "match" },
          ],
        },
        {
          title: "Digit 7 again: target 5 → 3",
          body:
            "`dp[5] = 2 = dp[3] + 1`, so a third 7 is taken. The result is `777`.",
          pseudoLine: 10,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "dp = max digits",
              values: [0, -1, 1, 1, 2, 2, 3, 3, 4, 4],
              states: { 3: "compare", 5: "active" },
              pointers: [{ name: "target", index: 5 }],
            },
            { kind: "array", label: "result", chars: true, values: ["7", "7", "7"], states: { 2: "found" } },
            { kind: "calc", label: "digit 7 (cost 2)", left: "dp[5] = 2", op: "=", right: "dp[3] + 1 = 2", result: "take 7", verdict: "match" },
          ],
        },
        {
          title: "Digit 3 fails, digit 2 finishes: 7772",
          body:
            "With `target = 3`, digit 7 can no longer be appended: `dp[3] = 1` but `dp[1] + 1 = 0`. Digit 3 also fails for the same reason.\n\nDigit 2 costs 3 and `dp[3] = 1 = dp[0] + 1`, so take it: `target` becomes 0 and the result is `7772`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "cost",
              values: [4, 3, 2, 5, 6, 7, 2, 5, 5],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 1: "active" },
              pointers: [{ name: "d", index: 1 }],
            },
            {
              kind: "array",
              label: "dp = max digits",
              values: [0, -1, 1, 1, 2, 2, 3, 3, 4, 4],
              states: { 0: "compare", 3: "active" },
              pointers: [{ name: "target", index: 3 }],
            },
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["7", "7", "7", "2"],
              states: { 3: "found" },
            },
            { kind: "calc", label: "digit 2 (cost 3)", left: "dp[3] = 1", op: "=", right: "dp[0] + 1 = 1", result: "take 2", verdict: "match" },
          ],
        },
        {
          title: 'Return "7772"',
          body:
            "`target` is 0, so nothing more can be bought and the greedy loop ends.\n\nEvery cost was scanned once in the DP and each digit at most 4 times during the rebuild - O(9 · t) time overall.",
          pseudoLine: 12,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["7", "7", "7", "2"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            { kind: "answer", label: "return", value: '"7772"', sub: "4 digits · cost 2 + 2 + 2 + 3 = 9" },
          ],
        },
      ],
    },
  ],
};
