import type { Lesson } from "../../lib/types";

export const handOfStraights: Lesson = {
  question: 846,
  statement:
    "Alice has a `hand` of cards and wants to rearrange them into groups of `groupSize` consecutive cards. Every card must be used exactly once. Return `true` if she can, `false` otherwise.",
  example: {
    input: "hand = [1,2,3,6,2,3,4,7,8], groupSize = 3",
    output: "true",
    explanation: "The groups are 1,2,3 · 2,3,4 · 6,7,8.",
  },
  tags: ["Array", "Greedy", "Sorting", "Hash Table"],
  approaches: [
    {
      id: "sort-remove",
      name: "Sort + remove groups",
      tagline: "Sort the hand, then repeatedly strip a run of consecutive cards starting at the smallest one.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "if len(hand) % group_size != 0: return False",
        "hand.sort()",
        "while hand:",
        "    start = hand[0]              # smallest remaining card",
        "    for k in range(group_size):",
        "        card = start + k",
        "        if card not in hand: return False",
        "        hand.remove(card)",
        "return True",
      ],
      code: `def is_n_straight_hand(hand, group_size):
    if len(hand) % group_size != 0:
        return False
    hand.sort()
    while hand:
        start = hand[0]
        for k in range(group_size):
            card = start + k
            if card not in hand:
                return False
            hand.remove(card)
    return True`,
      steps: [
        {
          title: "9 cards, groups of 3",
          body:
            "Every group takes exactly `groupSize` cards, so the hand size must be divisible by it. `9 % 3 = 0` - the split is possible, keep going.\n\nA non-zero remainder would mean `False` immediately.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "hand",
              values: [1, 2, 3, 6, 2, 3, 4, 7, 8],
              caption: "not sorted yet",
            },
            {
              kind: "calc",
              left: "9",
              op: "%",
              right: "3",
              result: "0",
              verdict: "match",
              verdictText: "remainder 0 → continue",
            },
          ],
        },
        {
          title: "Sort the hand",
          body:
            "After sorting, equal cards sit next to each other and any group is an increasing run. The smallest card is at the front - it must start some group, because nothing smaller exists that could precede it.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "hand (sorted)",
              values: [1, 2, 2, 3, 3, 4, 6, 7, 8],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8],
              states: { 0: "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "group_size", value: "3" },
                { name: "hand[0]", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "start = hand[0] = 1",
          body:
            "Peek at the smallest remaining card and make it the group's first value: `start = 1`. The group is now forced to be `1, 2, 3` - there is no choice about which values are needed.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "hand",
              values: [1, 2, 2, 3, 3, 4, 6, 7, 8],
              states: { 0: "active" },
              pointers: [{ name: "start", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "1" },
                { name: "needed", value: "1, 2, 3" },
              ],
            },
          ],
        },
        {
          title: "Compute the three cards: 1, 2, 3",
          body:
            "The inner loop computes `card = start + k` for `k = 0, 1, 2`. Each card is then looked up in the hand - all three are present, so every check passes.\n\nNothing is removed yet; first the whole run is confirmed.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "hand",
              values: [1, 2, 2, 3, 3, 4, 6, 7, 8],
              states: { 0: "active", 1: "found", 3: "found" },
            },
            {
              kind: "calc",
              label: "k = 0",
              left: "1",
              op: "+",
              right: "0",
              result: "1",
              verdict: "match",
              verdictText: "1 is in the hand",
            },
            {
              kind: "calc",
              label: "k = 1",
              left: "1",
              op: "+",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "2 is in the hand",
            },
            {
              kind: "calc",
              label: "k = 2",
              left: "1",
              op: "+",
              right: "2",
              result: "3",
              verdict: "match",
              verdictText: "3 is in the hand",
            },
          ],
        },
        {
          title: "Remove 1, 2 and 3",
          body:
            "All checks passed, so `hand.remove(card)` deletes one copy of each card. The hand drops from 9 to 6 cards and the next smallest card is 2.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "hand",
              values: [2, 3, 4, 6, 7, 8],
              caption: "one 1, one 2 and one 3 removed",
            },
            {
              kind: "vars",
              items: [
                { name: "removed", value: "1, 2, 3" },
                { name: "left", value: "6 cards" },
              ],
            },
          ],
        },
        {
          title: "Next group starts at 2",
          body:
            "The smallest card is now 2, so the next group must be `2, 3, 4`. Compute the three needed cards and check each one - all are still in the hand.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "hand",
              values: [2, 3, 4, 6, 7, 8],
              states: { 0: "active", 1: "found", 2: "found" },
              pointers: [{ name: "start", index: 0 }],
            },
            {
              kind: "calc",
              label: "k = 0",
              left: "2",
              op: "+",
              right: "0",
              result: "2",
              verdict: "match",
              verdictText: "present",
            },
            {
              kind: "calc",
              label: "k = 1",
              left: "2",
              op: "+",
              right: "1",
              result: "3",
              verdict: "match",
              verdictText: "present",
            },
            {
              kind: "calc",
              label: "k = 2",
              left: "2",
              op: "+",
              right: "2",
              result: "4",
              verdict: "match",
              verdictText: "present",
            },
          ],
        },
        {
          title: "Remove 2, 3 and 4",
          body: "The whole run is available, so remove one copy of each. Only `6, 7, 8` remain.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "hand",
              values: [6, 7, 8],
              caption: "one 2, one 3 and one 4 removed",
            },
            {
              kind: "vars",
              items: [
                { name: "removed", value: "2, 3, 4" },
                { name: "left", value: "3 cards" },
              ],
            },
          ],
        },
        {
          title: "Last group: 6, 7, 8",
          body:
            "The smallest card is 6, so compute `6 + 0`, `6 + 1`, `6 + 2` - the run `6, 7, 8`. All three are present, exactly as before.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "hand",
              values: [6, 7, 8],
              states: { 0: "active", 1: "found", 2: "found" },
              pointers: [{ name: "start", index: 0 }],
            },
            {
              kind: "calc",
              label: "k = 0",
              left: "6",
              op: "+",
              right: "0",
              result: "6",
              verdict: "match",
              verdictText: "present",
            },
            {
              kind: "calc",
              label: "k = 1",
              left: "6",
              op: "+",
              right: "1",
              result: "7",
              verdict: "match",
              verdictText: "present",
            },
            {
              kind: "calc",
              label: "k = 2",
              left: "6",
              op: "+",
              right: "2",
              result: "8",
              verdict: "match",
              verdictText: "present",
            },
          ],
        },
        {
          title: "Remove the last group",
          body:
            "The final `6, 7, 8` is removed and the hand becomes empty, so the `while` loop ends.\n\nIf any needed card had been missing, the `card not in hand` check would have returned `False` instead.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "hand",
              values: [6, 7, 8],
              states: { 0: "found", 1: "found", 2: "found" },
              caption: "last group removed",
            },
          ],
        },
        {
          title: "Hand empty → return True",
          body:
            "Every card was used in exactly one consecutive run, so the answer is `True`.\n\nThe cost: each `in` check and each `remove` scans the list, giving O(n²) - the next approaches fix that.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "groups formed", value: "3", state: "found" },
                { name: "cards left", value: "0", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "all 9 cards grouped" },
          ],
        },
      ],
    },
    {
      id: "counter-heap",
      name: "Counter + min-heap",
      tagline: "Count each card, then always finish the group that starts at the smallest card left.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "if len(hand) % group_size != 0: return False",
        "count = Counter(hand)",
        "heap = min-heap of the distinct cards",
        "while heap:",
        "    start = heappop(heap)",
        "    if count[start] == 0: continue",
        "    need = count[start]          # groups that must start here",
        "    for card in start .. start + group_size - 1:",
        "        if count[card] < need: return False",
        "        count[card] -= need",
        "return True",
      ],
      code: `from collections import Counter
import heapq

def is_n_straight_hand(hand, group_size):
    if len(hand) % group_size != 0:
        return False
    count = Counter(hand)
    heap = list(count)
    heapq.heapify(heap)
    while heap:
        start = heapq.heappop(heap)
        if count[start] == 0:
            continue
        need = count[start]
        for card in range(start, start + group_size):
            if count[card] < need:
                return False
            count[card] -= need
    return True`,
      steps: [
        {
          title: "9 % 3 = 0 → keep going",
          body:
            "Same divisibility guard: 9 cards split into groups of 3 evenly. Once the check passes we can think in terms of counts instead of individual cards.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "hand",
              values: [1, 2, 3, 6, 2, 3, 4, 7, 8],
            },
            {
              kind: "calc",
              left: "9",
              op: "%",
              right: "3",
              result: "0",
              verdict: "match",
              verdictText: "divisible",
            },
          ],
        },
        {
          title: "Count the cards, build the heap",
          body:
            "`Counter(hand)` gives how many copies of each value exist. A min-heap of the distinct values always hands us the smallest card still in play.\n\nDuplicates are now a single row with a bigger count.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2" },
                { key: "3", value: "2" },
                { key: "4", value: "1" },
                { key: "6", value: "1" },
                { key: "7", value: "1" },
                { key: "8", value: "1" },
              ],
            },
            {
              kind: "array",
              label: "heap (smallest first)",
              values: [1, 2, 3, 4, 6, 7, 8],
              caption: "one entry per distinct card",
            },
          ],
        },
        {
          title: "Pop the smallest: start = 1",
          body:
            "`heappop` removes 1 from the heap - it is the smallest remaining card, so any group still missing must start at 1 or later.\n\nThe heap now holds `2, 3, 4, 6, 7, 8`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "heap after pop",
              values: [2, 3, 4, 6, 7, 8],
            },
            { kind: "vars", items: [{ name: "start", value: "1", state: "active" }] },
          ],
        },
        {
          title: "need = count[1] = 1",
          body:
            "Because 1 is the smallest card left, every copy of 1 must begin a group - there is nothing smaller to put before it. `count[1] = 1`, so exactly one group starts here.\n\nThat group needs one each of `1, 2, 3`.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1", state: "active" },
                { key: "2", value: "2" },
                { key: "3", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "need", value: "1" }, { name: "group", value: "1, 2, 3" }] },
          ],
        },
        {
          title: "Check the run 1, 2, 3 against need",
          body:
            "Before subtracting anything, compare each count with `need = 1`: `count[1] = 1`, `count[2] = 2`, `count[3] = 2` - all are at least 1, so the group can be formed.\n\nIf any count had been smaller, the answer would be `False`.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1 ≥ 1 ✓", state: "found" },
                { key: "2", value: "2 ≥ 1 ✓", state: "found" },
                { key: "3", value: "2 ≥ 1 ✓", state: "found" },
                { key: "4", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Subtract: 1 → 0, 2 → 1, 3 → 1",
          body:
            "The check passed, so the group consumes one of each: `count[card] -= need` for every card in the run.\n\n1 is exhausted, 2 and 3 each keep one copy.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
                { key: "6", value: "1" },
                { key: "7", value: "1" },
                { key: "8", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pop the next smallest: 2",
          body:
            "The heap yields 2. Its count is 1, so one more group must start at 2 - and it has to be `2, 3, 4`.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "heap after pop",
              values: [3, 4, 6, 7, 8],
            },
            {
              kind: "vars",
              items: [
                { name: "start", value: "2", state: "active" },
                { name: "need", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Check 2, 3, 4: counts 1, 1, 1",
          body:
            "`count[2] = 1`, `count[3] = 1`, `count[4] = 1`, all at least `need = 1`. The group `2, 3, 4` is possible.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "1 ≥ 1 ✓", state: "found" },
                { key: "3", value: "1 ≥ 1 ✓", state: "found" },
                { key: "4", value: "1 ≥ 1 ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Subtract → 2, 3, 4 all reach 0",
          body: "One copy of each is consumed. Only `6, 7, 8` still have a positive count.",
          pseudoLine: 10,
          codeLine: 18,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "0", state: "muted" },
                { key: "4", value: "0", state: "muted" },
                { key: "6", value: "1" },
                { key: "7", value: "1" },
                { key: "8", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Pop 3 and 4 - both empty",
          body:
            "The heap still contains 3 and 4, but their counts are 0, so the `if count[start] == 0: continue` line skips them. No work is done for exhausted cards.\n\nHeap left: `6, 7, 8`.",
          pseudoLine: 6,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "3", value: "0", state: "muted" },
                { key: "4", value: "0", state: "muted" },
              ],
            },
            { kind: "array", label: "heap", values: [6, 7, 8] },
          ],
        },
        {
          title: "Check 6, 7, 8",
          body:
            "Pop 6, `need = 1`, and the run `6, 7, 8` has counts `1, 1, 1` - all sufficient.",
          pseudoLine: 9,
          codeLine: 16,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "6", value: "1 ≥ 1 ✓", state: "found" },
                { key: "7", value: "1 ≥ 1 ✓", state: "found" },
                { key: "8", value: "1 ≥ 1 ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Subtract → heap empties → True",
          body:
            "The last group consumes the final copies, `6, 7, 8` drop to 0 and the heap drains. Every group was completed, so return `True`.\n\nEach distinct card enters and leaves the heap once: O(n log n).",
          pseudoLine: 11,
          codeLine: 19,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "6", value: "0", state: "muted" },
                { key: "7", value: "0", state: "muted" },
                { key: "8", value: "0", state: "muted" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n log n) with a heap" },
          ],
        },
      ],
    },
    {
      id: "sorted-counter",
      name: "Sorted counter greedy",
      tagline: "Walk the distinct cards in ascending order; each card starts as many groups as its remaining count.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "if len(hand) % group_size != 0: return False",
        "count = Counter(hand)",
        "for card in sorted(count):",
        "    if count[card] == 0: continue",
        "    need = count[card]",
        "    for k in range(group_size):",
        "        if count[card + k] < need: return False",
        "        count[card + k] -= need",
        "return True",
      ],
      code: `from collections import Counter

def is_n_straight_hand(hand, group_size):
    if len(hand) % group_size != 0:
        return False
    count = Counter(hand)
    for card in sorted(count):
        if count[card] == 0:
            continue
        need = count[card]
        for k in range(group_size):
            if count[card + k] < need:
                return False
            count[card + k] -= need
    return True`,
      steps: [
        {
          title: "9 % 3 = 0 → keep going",
          body:
            "The hand size must be a multiple of the group size, otherwise some cards could never be grouped. Here `9 % 3 = 0`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "hand",
              values: [1, 2, 3, 6, 2, 3, 4, 7, 8],
            },
            {
              kind: "calc",
              left: "9",
              op: "%",
              right: "3",
              result: "0",
              verdict: "match",
              verdictText: "divisible",
            },
          ],
        },
        {
          title: "Count, then sort the distinct cards",
          body:
            "`Counter` collapses duplicates into counts, and `sorted(count)` gives the distinct values in ascending order. The loop will visit each distinct card exactly once.\n\nOrder matters: by the time we reach a card, every smaller card has already been fully resolved.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1" },
                { key: "2", value: "2" },
                { key: "3", value: "2" },
                { key: "4", value: "1" },
                { key: "6", value: "1" },
                { key: "7", value: "1" },
                { key: "8", value: "1" },
              ],
            },
            {
              kind: "array",
              label: "sorted(count)",
              values: [1, 2, 3, 4, 6, 7, 8],
              states: { 0: "active" },
              pointers: [{ name: "card", index: 0 }],
            },
          ],
        },
        {
          title: "card = 1: need = 1",
          body:
            "The smallest card is 1 with count 1. Nothing smaller can start a group, so one group must start at 1: `need = count[1] = 1`.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "sorted(count)",
              values: [1, 2, 3, 4, 6, 7, 8],
              states: { 0: "active" },
              pointers: [{ name: "card", index: 0 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1", state: "active" },
                { key: "2", value: "2" },
                { key: "3", value: "2" },
              ],
            },
            { kind: "vars", items: [{ name: "need", value: "1" }] },
          ],
        },
        {
          title: "Check the run 1, 2, 3",
          body:
            "For `k = 0, 1, 2` the code looks up `count[card + k]`: `count[1] = 1`, `count[2] = 2`, `count[3] = 2`. All are at least `need = 1`, so the group can be completed.\n\nA single short count would return `False` here.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "1 ≥ 1 ✓", state: "found" },
                { key: "2", value: "2 ≥ 1 ✓", state: "found" },
                { key: "3", value: "2 ≥ 1 ✓", state: "found" },
                { key: "4", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Subtract one from each",
          body:
            "`count[card + k] -= need` consumes the group: 1 becomes 0, 2 and 3 keep one copy each.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "1", value: "0", state: "muted" },
                { key: "2", value: "1" },
                { key: "3", value: "1" },
                { key: "4", value: "1" },
              ],
            },
          ],
        },
        {
          title: "card = 2: check 2, 3, 4",
          body:
            "2 still has count 1, so one group starts at 2. The run `2, 3, 4` has counts `1, 1, 1` - all at least `need = 1`.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "sorted(count)",
              values: [1, 2, 3, 4, 6, 7, 8],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "card", index: 1 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "1 ≥ 1 ✓", state: "found" },
                { key: "3", value: "1 ≥ 1 ✓", state: "found" },
                { key: "4", value: "1 ≥ 1 ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Subtract → 2, 3, 4 reach 0",
          body: "One copy of each is consumed, so `2, 3, 4` are exhausted as well.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "2", value: "0", state: "muted" },
                { key: "3", value: "0", state: "muted" },
                { key: "4", value: "0", state: "muted" },
                { key: "6", value: "1" },
              ],
            },
          ],
        },
        {
          title: "card = 3 and 4 are already 0",
          body:
            "The loop reaches 3 and 4, but their counts are 0 - the `continue` skips them. The next card with cards left is 6, with count 1.\n\nThis is why the algorithm never forms an invalid group: every positive count is handled at its smallest value.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sorted(count)",
              values: [1, 2, 3, 4, 6, 7, 8],
              states: { 0: "out", 1: "out", 2: "muted", 3: "muted", 4: "active" },
              pointers: [{ name: "card", index: 4 }],
            },
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "3", value: "0", state: "muted" },
                { key: "4", value: "0", state: "muted" },
                { key: "6", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "card = 6: check 6, 7, 8",
          body:
            "`need = 1` and the run `6, 7, 8` has counts `1, 1, 1`. All sufficient - the last three cards form one clean group.",
          pseudoLine: 7,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "6", value: "1 ≥ 1 ✓", state: "found" },
                { key: "7", value: "1 ≥ 1 ✓", state: "found" },
                { key: "8", value: "1 ≥ 1 ✓", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Subtract → every count is 0",
          body: "The group is consumed and all counts are now 0. No card has a pending group left.",
          pseudoLine: 8,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "count",
              entries: [
                { key: "6", value: "0", state: "muted" },
                { key: "7", value: "0", state: "muted" },
                { key: "8", value: "0", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "The loop ends without ever returning `False`, so the hand can be fully grouped: `True`.\n\nSorting the distinct cards costs O(n log n) and each card is touched O(groupSize) times - no heap needed.",
          pseudoLine: 9,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "sorted(count)",
              values: [1, 2, 3, 4, 6, 7, 8],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found" },
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n log n) · no heap" },
          ],
        },
      ],
    },
  ],
};
