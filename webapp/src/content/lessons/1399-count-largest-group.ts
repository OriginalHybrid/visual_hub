import type { Lesson } from "../../lib/types";

export const countLargestGroup: Lesson = {
  question: 1399,
  statement:
    "You are given an integer `n`. Group the numbers from `1` to `n` by the sum of their digits - numbers with the same digit sum share a group. Return the number of groups that have the largest size.",
  example: {
    input: "n = 13",
    output: "4",
    explanation:
      "The groups are [1,10], [2,11], [3,12], [4,13], [5], [6], [7], [8], [9]. The largest size is 2, and four groups have it.",
  },
  tags: ["Hash Table", "Math", "Counting"],
  approaches: [
    {
      id: "group-lists",
      name: "Group lists",
      tagline: "Build every group literally, then measure the lists.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "groups = {}                  # digit sum -> list of numbers",
        "for x from 1 to n:",
        "    groups[digit_sum(x)].append(x)",
        "best = max(len(g) for g in groups.values())",
        "return how many groups have size best",
      ],
      code: `def count_largest_group(n):
    groups = {}
    for x in range(1, n + 1):
        s = sum(map(int, str(x)))
        groups.setdefault(s, []).append(x)
    best = max(len(g) for g in groups.values())
    return sum(len(g) == best for g in groups.values())`,
      steps: [
        {
          title: "Group, don't count yet",
          body:
            "The problem talks about groups, so the most literal solution builds them: walk `x = 1..13`, compute its digit sum, and append `x` to that sum's list.\n\nNothing is optimized here - every number is kept and the question is answered at the very end.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "hash", label: "groups", entries: [], emptyHint: "no groups yet" },
          ],
        },
        {
          title: "1..9: nine groups of one",
          body:
            "For a one-digit number the digit sum is the number itself, so `1..9` each open their own group. After nine iterations the map holds nine lists, every one of size 1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited" },
            },
            {
              kind: "hash",
              label: "groups (digit sum → numbers)",
              entries: [
                { key: "1", value: "[1]" },
                { key: "2", value: "[2]" },
                { key: "3", value: "[3]" },
                { key: "4", value: "[4]" },
                { key: "5", value: "[5]" },
                { key: "6", value: "[6]" },
                { key: "7", value: "[7]" },
                { key: "8", value: "[8]" },
                { key: "9", value: "[9]" },
              ],
            },
          ],
        },
        {
          title: "10: compute 1 + 0",
          body:
            "`10` is the first two-digit number, so its digit sum is not itself: `sum(map(int, str(10)))` reads the characters `'1'` and `'0'` and adds them.\n\nCompute the sum first - only then do we know which group to touch.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "active" },
              pointers: [{ name: "x", index: 9 }],
            },
            { kind: "calc", label: "digit sum of 10", left: "1", op: "+", right: "0", result: "1" },
          ],
        },
        {
          title: "10 joins group 1",
          body:
            "`groups[1]` already exists, so `10` is appended to it: the group becomes `[1, 10]`, size 2.\n\nThis is the first collision - collisions are exactly what makes some groups grow faster than others.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "found" },
              pointers: [{ name: "x", index: 9 }],
            },
            {
              kind: "hash",
              label: "groups (digit sum → numbers)",
              entries: [
                { key: "1", value: "[1, 10]", state: "new" },
                { key: "2", value: "[2]" },
                { key: "3", value: "[3]" },
                { key: "4", value: "[4]" },
                { key: "5", value: "[5]" },
                { key: "6", value: "[6]" },
                { key: "7", value: "[7]" },
                { key: "8", value: "[8]" },
                { key: "9", value: "[9]" },
              ],
            },
          ],
        },
        {
          title: "11, 12, 13: three more sums",
          body:
            "The remaining numbers get the same treatment - add the digits before touching the map.\n\n`1 + 1 = 2`, `1 + 2 = 3` and `1 + 3 = 4`: three different targets, so no group receives two of them.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 9: "visited", 10: "active", 11: "active", 12: "active" },
              pointers: [{ name: "x", index: 12 }],
            },
            { kind: "calc", label: "11", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", label: "12", left: "1", op: "+", right: "2", result: "3" },
            { kind: "calc", label: "13", left: "1", op: "+", right: "3", result: "4" },
          ],
        },
        {
          title: "Groups 2, 3, 4 grow too",
          body:
            "Appending gives `[2, 11]`, `[3, 12]` and `[4, 13]`. Now four groups have size 2 while five still have size 1.\n\nThe full map is visible - this is exactly the grouping from LeetCode's explanation.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "visited", 10: "found", 11: "found", 12: "found" },
            },
            {
              kind: "hash",
              label: "groups (digit sum → numbers)",
              entries: [
                { key: "1", value: "[1, 10]" },
                { key: "2", value: "[2, 11]", state: "new" },
                { key: "3", value: "[3, 12]", state: "new" },
                { key: "4", value: "[4, 13]", state: "new" },
                { key: "5", value: "[5]" },
                { key: "6", value: "[6]" },
                { key: "7", value: "[7]" },
                { key: "8", value: "[8]" },
                { key: "9", value: "[9]" },
              ],
            },
          ],
        },
        {
          title: "Largest size is 2",
          body:
            "The loop is over, so measure the lists: their lengths are 2, 2, 2, 2, 1, 1, 1, 1, 1 and `max` picks `best = 2`.\n\nOnly the sizes matter from here on.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "bars",
              label: "group sizes",
              values: [2, 2, 2, 2, 1, 1, 1, 1, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              caption: "sizes of the groups for digit sums 1..9",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Four groups tie → 4",
          body:
            "`sum(len(g) == best for g in groups.values())` walks the nine sizes and adds 1 for every one equal to 2.\n\nFour of them match, so the answer is **4**.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "group sizes",
              values: [2, 2, 2, 2, 1, 1, 1, 1, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "muted", 5: "muted", 6: "muted", 7: "muted", 8: "muted" },
              caption: "four bars reach the maximum height 2",
            },
            { kind: "answer", label: "return", value: "4", sub: "four groups of size 2" },
          ],
        },
      ],
    },
    {
      id: "counter",
      name: "Counter of sums",
      tagline: "Keep only how many numbers landed in each group, not the numbers.",
      time: "O(n log n)",
      space: "O(1)",
      pseudocode: [
        "count = {}                     # digit sum -> group size",
        "for x from 1 to n:",
        "    count[digit_sum(x)] += 1",
        "best = max(count.values())",
        "return how many values equal best",
      ],
      code: `from collections import Counter

def count_largest_group(n):
    count = Counter()
    for x in range(1, n + 1):
        count[sum(map(int, str(x)))] += 1
    best = max(count.values())
    return sum(v == best for v in count.values())`,
      steps: [
        {
          title: "Only the sizes matter",
          body:
            "We never look inside a group - the answer depends only on its size. So replace each list with a single integer: `count[digit_sum]` is how many numbers landed there.\n\nStart empty and walk `1..13` again.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              pointers: [{ name: "x", index: 0 }],
            },
            { kind: "hash", label: "count", entries: [], emptyHint: "no sums counted yet" },
          ],
        },
        {
          title: "x = 1..9: nine counters at 1",
          body:
            "For a single digit `x` the sum is `x`, so the first nine iterations give `count[1] = ... = count[9] = 1`.\n\nSame shape as before, but each group is now one number instead of a list.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited" },
            },
            {
              kind: "hash",
              label: "count (digit sum → size)",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
                { key: "7", value: "1" },
                { key: "8", value: "1" },
                { key: "9", value: "1" },
              ],
            },
          ],
        },
        {
          title: "10: 1 + 0 = 1",
          body:
            "For `x = 10` the digit sum is `1 + 0 = 1`, computed inside the index expression `count[sum(map(int, str(x)))]`.\n\nThe target key is 1 - the same key that already holds 1.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "numbers",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "active" },
              pointers: [{ name: "x", index: 9 }],
            },
            { kind: "calc", label: "digit sum of 10", left: "1", op: "+", right: "0", result: "1" },
            { kind: "vars", items: [{ name: "count[1]", value: "1", state: "active" }] },
          ],
        },
        {
          title: "count[1] becomes 2",
          body:
            "`+= 1` bumps the existing counter: `count[1]` goes from 1 to 2. That single integer is the whole group `[1, 10]` from the previous approach.\n\nNo lists, no memory of which numbers collided.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "count (digit sum → size)",
              entries: [
                { key: "1", value: "2", state: "new" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
                { key: "7", value: "1" },
                { key: "8", value: "1" },
                { key: "9", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "count[1]", value: "1 → 2", state: "new" }] },
          ],
        },
        {
          title: "11, 12, 13: sums 2, 3, 4",
          body:
            "Compute the next three digit sums: `1 + 1 = 2`, `1 + 2 = 3`, `1 + 3 = 4`.\n\nEach one hits a different key, so each of those counters will grow by exactly one.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "11", left: "1", op: "+", right: "1", result: "2" },
            { kind: "calc", label: "12", left: "1", op: "+", right: "2", result: "3" },
            { kind: "calc", label: "13", left: "1", op: "+", right: "3", result: "4" },
          ],
        },
        {
          title: "Counters 2, 3, 4 become 2",
          body:
            "After the last three increments the map reads 2, 2, 2, 2, 1, 1, 1, 1, 1 - the same sizes as the lists approach, in nine integers total.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "hash",
              label: "count (digit sum → size)",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "2", state: "new" },
                { key: "3", value: "2", state: "new" },
                { key: "4", value: "2", state: "new" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
                { key: "7", value: "1" },
                { key: "8", value: "1" },
                { key: "9", value: "1" },
              ],
            },
          ],
        },
        {
          title: "best = max = 2",
          body:
            "`max(count.values())` scans the nine counters and returns the largest: 2.\n\nThis is the size of the biggest group.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "bars",
              label: "group sizes",
              values: [2, 2, 2, 2, 1, 1, 1, 1, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              caption: "sizes for digit sums 1..9",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Four values equal 2 → 4",
          body:
            "The final generator adds 1 for every value equal to `best`. Four counters are 2, so the answer is **4**. \n\nThe cost: one pass over `n` numbers, each digit sum costing O(log n), and at most 37 distinct keys - constant extra space.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "bars",
              label: "group sizes",
              values: [2, 2, 2, 2, 1, 1, 1, 1, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "muted", 5: "muted", 6: "muted", 7: "muted", 8: "muted" },
              caption: "four bars share the maximum",
            },
            { kind: "answer", label: "return", value: "4", sub: "same groups, no lists stored" },
          ],
        },
      ],
    },
    {
      id: "digit-dp",
      name: "Digit DP",
      tagline: "Count numbers by digit sum without ever visiting them, one digit at a time.",
      time: "O(d² · 10)",
      space: "O(d²)",
      pseudocode: [
        "digits = list(map(int, str(n)))",
        "ways[l][s] = # of l-digit suffixes with digit sum s",
        "for length in 1..L:",
        "    ways[length][s] = sum of ways[length-1][s-d] over digits d",
        "counts = [0] * (9 * L + 1)",
        "for i, cur in enumerate(digits):",
        "    for d in 0..cur-1:",
        "        counts[prefix + d + s] += ways[rest][s]",
        "    prefix += cur",
        "counts[prefix] += 1          # n itself",
        "counts[0] -= 1              # drop 0",
        "best = max(counts)",
        "return how many counts equal best",
      ],
      code: `def count_largest_group(n):
    digits = list(map(int, str(n)))
    L = len(digits)
    ways = [[0] * (9 * L + 1) for _ in range(L + 1)]
    ways[0][0] = 1
    for length in range(1, L + 1):
        for s in range(9 * length + 1):
            ways[length][s] = sum(ways[length - 1][s - d]
                                 for d in range(10) if s >= d)
    counts = [0] * (9 * L + 1)
    prefix = 0
    for i, cur in enumerate(digits):
        rest = L - i - 1
        for d in range(cur):
            for s in range(9 * rest + 1):
                counts[prefix + d + s] += ways[rest][s]
        prefix += cur
    counts[prefix] += 1
    counts[0] -= 1
    best = max(counts)
    return counts.count(best)`,
      steps: [
        {
          title: "Count, don't list",
          body:
            "For `n = 13` the answer is cheap either way, but counting by digit sum can be done without touching the numbers: count how many `x` in `[1, n]` have each digit sum, then take the largest bucket.\n\n`digits = [1, 3]` and `L = 2` - we process the digits left to right.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "digits of 13", values: [1, 3], indexLabels: ["tens", "ones"] },
            { kind: "vars", items: [{ name: "L", value: "2" }, { name: "max digit sum", value: "18" }] },
          ],
        },
        {
          title: "ways[0]: the empty suffix",
          body:
            "`ways[l][s]` is the number of `l`-digit suffixes (leading zeros allowed) whose digits add to `s`.\n\nWith zero digits left there is exactly one suffix - the empty one - and its sum is 0: `ways[0][0] = 1`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "ways[0]", values: [1], indexLabels: [0], states: { 0: "found" } },
            { kind: "vars", items: [{ name: "ways[0][0]", value: "1", state: "found" }] },
          ],
        },
        {
          title: "ways[1]: every digit is one way",
          body:
            "A one-digit suffix is just its digit, so each sum `0..9` is reachable in exactly one way.\n\nThis row is the seed of the recurrence on the next line.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "ways[1]",
              values: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found", 9: "found" },
            },
          ],
        },
        {
          title: "ways[2][3] = 4",
          body:
            "To reach sum 3 with two digits, pick the last digit `d` and reach `3 - d` with one digit left: `ways[2][3] = ways[1][3] + ways[1][2] + ways[1][1] + ways[1][0]`.\n\nEach term is 1, so the cell is 4 - the pairs are 03, 12, 21, 30.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "contributions to ways[2][3]",
              entries: [
                { key: "d = 0", value: "ways[1][3] = 1" },
                { key: "d = 1", value: "ways[1][2] = 1" },
                { key: "d = 2", value: "ways[1][1] = 1" },
                { key: "d = 3", value: "ways[1][0] = 1" },
              ],
            },
            {
              kind: "array",
              label: "ways[2]",
              values: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18],
              states: { 3: "found" },
              caption: "the full row - cell 3 is the one we just computed",
            },
          ],
        },
        {
          title: "First digit 1: branch d = 0",
          body:
            "Now count real numbers. Walk the digits of 13; at position 0 the digit is 1, so numbers smaller than 13 may start with `d = 0` and then anything.\n\nThat branch contributes `ways[1][s]` to `counts[0 + s]` for every suffix sum `s` - the ten numbers 00..09, i.e. 0..9.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "digits of 13",
              values: [1, 3],
              indexLabels: ["tens", "ones"],
              states: { 0: "active" },
            },
            {
              kind: "hash",
              label: "counts (digit sum → numbers) after d = 0",
              entries: [
                { key: "0", value: "1" },
                { key: "1", value: "1" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
                { key: "7", value: "1" },
                { key: "8", value: "1" },
                { key: "9", value: "1" },
              ],
            },
            { kind: "vars", items: [{ name: "prefix", value: "0 → 1" }] },
          ],
        },
        {
          title: "Second digit 3: d = 0, 1, 2",
          body:
            "Move to position 1 with `prefix = 1` and two digits of 13 already decided. The current digit is 3, so the smaller choices are `d = 0, 1, 2`, with `rest = 0` digits after.\n\nEach adds `ways[0][0] = 1` at sum `1 + d`: the numbers 10, 11, 12.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "digits of 13",
              values: [1, 3],
              indexLabels: ["tens", "ones"],
              states: { 0: "visited", 1: "active" },
            },
            {
              kind: "hash",
              label: "counts (digit sum → numbers)",
              entries: [
                { key: "1", value: "2", state: "new" },
                { key: "2", value: "2", state: "new" },
                { key: "3", value: "2", state: "new" },
                { key: "4", value: "1" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
                { key: "7", value: "1" },
                { key: "8", value: "1" },
                { key: "9", value: "1" },
                { key: "0", value: "1", state: "muted" },
              ],
            },
            { kind: "vars", items: [{ name: "rest", value: "0" }, { name: "prefix", value: "1 → 4" }] },
          ],
        },
        {
          title: "Add n itself: 13 → 4",
          body:
            "Every number smaller than 13 is now counted, but 13 itself was never in a `d < cur` branch. Its digit sum is `1 + 3 = 4`, so `counts[4] += 1`.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            { kind: "calc", label: "digit sum of 13", left: "1", op: "+", right: "3", result: "4" },
            {
              kind: "hash",
              label: "counts (digit sum → numbers)",
              entries: [
                { key: "1", value: "2" },
                { key: "2", value: "2" },
                { key: "3", value: "2" },
                { key: "4", value: "2", state: "new" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
                { key: "7", value: "1" },
                { key: "8", value: "1" },
                { key: "9", value: "1" },
                { key: "0", value: "1", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Drop 0: 1 − 1 = 0",
          body:
            "The first branch counted the number 0, which is not in `[1, n]`. Subtracting one from `counts[0]` removes it - 0 was the only number with digit sum 0.",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            { kind: "calc", label: "counts[0]", left: "1", op: "−", right: "1", result: "0" },
            {
              kind: "hash",
              label: "counts (digit sum → numbers)",
              entries: [
                { key: "0", value: "0", state: "muted" },
                { key: "1", value: "2" },
                { key: "2", value: "2" },
                { key: "3", value: "2" },
                { key: "4", value: "2" },
                { key: "5", value: "1" },
                { key: "6", value: "1" },
                { key: "7", value: "1" },
                { key: "8", value: "1" },
                { key: "9", value: "1" },
              ],
            },
          ],
        },
        {
          title: "best = max = 2",
          body:
            "The counts are 2, 2, 2, 2, 1, 1, 1, 1, 1 for sums 1..9 - exactly the sizes we measured by brute force.\n\n`max(counts)` returns 2.",
          pseudoLine: 12,
          codeLine: 20,
          visual: [
            {
              kind: "bars",
              label: "counts by digit sum",
              values: [2, 2, 2, 2, 1, 1, 1, 1, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              caption: "sums 1..9",
            },
            { kind: "vars", items: [{ name: "best", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Four sums tie → 4",
          body:
            "`counts.count(best)` counts how many entries equal 2: four.\n\nThe whole computation never looped over the numbers - only over 2 digits and at most 19 sums, so it stays fast even when `n` is astronomically large.",
          pseudoLine: 12,
          codeLine: 21,
          visual: [
            {
              kind: "bars",
              label: "counts by digit sum",
              values: [2, 2, 2, 2, 1, 1, 1, 1, 1],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "muted", 5: "muted", 6: "muted", 7: "muted", 8: "muted" },
            },
            { kind: "answer", label: "return", value: "4", sub: "counted without enumerating 1..13" },
          ],
        },
      ],
    },
  ],
};
