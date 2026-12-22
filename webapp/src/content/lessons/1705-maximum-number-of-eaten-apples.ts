import type { Lesson } from "../../lib/types";

export const maximumNumberOfEatenApples: Lesson = {
  question: 1705,
  statement:
    "Each day `i` the apple tree grows `apples[i]` apples that rot after `days[i]` days - an apple grown on day `i` can be eaten on days `i` through `i + days[i] - 1`. You may eat at most one apple per day, and you may keep eating after the tree stops growing. Return the maximum number of apples you can eat.",
  example: {
    input: "apples = [1,2,3,5,2], days = [3,2,1,4,2]",
    output: "7",
    explanation:
      "Eat one apple on days 0-2 (the first three batches all rot on day 3), one on day 3, the day-4 batch on days 4-5, and one more on day 6.",
  },
  tags: ["Array", "Greedy", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "basket-scan",
      name: "Basket scan",
      tagline: "Keep every batch in a list and, each day, eat from the batch that rots soonest.",
      time: "O(D · n)",
      space: "O(n)",
      pseudocode: [
        "basket = []                  # batches: [expiry day, count]",
        "eaten = day = 0",
        "while day < len(apples) or basket:",
        "    if day < len(apples) and apples[day] > 0:",
        "        basket.append([day + days[day], apples[day]])",
        "    drop rotten (expiry <= day) and empty batches",
        "    if basket:",
        "        soonest = batch with the smallest expiry",
        "        soonest.count -= 1",
        "        eaten += 1",
        "    day += 1",
        "return eaten",
      ],
      code: `def eaten_apples(apples, days):
    basket = []                    # [expiry day, count]
    eaten = day = 0
    while day < len(apples) or basket:
        if day < len(apples) and apples[day] > 0:
            basket.append([day + days[day], apples[day]])
        basket = [b for b in basket if b[0] > day and b[1] > 0]
        if basket:
            soonest = min(basket, key=lambda b: b[0])
            soonest[1] -= 1
            eaten += 1
        day += 1
    return eaten`,
      steps: [
        {
          title: "A basket of expiring batches",
          body:
            "On day `i` a batch of `apples[i]` apples appears. It is edible until day `i + days[i] - 1`, so we store its first rotten day `i + days[i]`.\n\nEach day runs the same cycle: add today's batch, drop what has rotted, then eat one apple from the batch that will rot soonest.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "apples",
              values: [1, 2, 3, 5, 2],
              states: { 0: "active" },
              caption: "apples grown on day i",
            },
            {
              kind: "array",
              label: "days",
              values: [3, 2, 1, 4, 2],
              states: { 0: "active" },
              caption: "how long batch i lasts",
            },
            { kind: "hash", label: "basket", entries: [], emptyHint: "nothing picked yet" },
            {
              kind: "vars",
              items: [
                { name: "day", value: "0" },
                { name: "eaten", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Day 0 · expiry = 0 + 3 = 3",
          body:
            "The first batch has 1 apple and lasts 3 days. Adding the day it grew gives its first rotten day: `0 + 3 = 3`, so it can be eaten on days 0, 1 and 2.\n\nIt goes into the basket as `[expiry 3, 1 apple]`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "apples",
              values: [1, 2, 3, 5, 2],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "days",
              values: [3, 2, 1, 4, 2],
              states: { 0: "active" },
            },
            {
              kind: "calc",
              label: "first rotten day",
              left: "0",
              op: "+",
              right: "3",
              result: "3",
            },
            { kind: "hash", label: "basket", entries: [{ key: "3", value: "1 left", state: "new" }] },
          ],
        },
        {
          title: "Day 0 · eat the only apple",
          body:
            "The soonest-rotting batch is the only batch. Eat one apple from it - the count drops from 1 to 0 - and `eaten` becomes 1.\n\nAn empty batch is cleared out at the start of the next day.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "apples",
              values: [1, 2, 3, 5, 2],
              states: { 0: "visited" },
            },
            {
              kind: "array",
              label: "days",
              values: [3, 2, 1, 4, 2],
              states: { 0: "visited" },
            },
            { kind: "hash", label: "basket", entries: [{ key: "3", value: "0 left", state: "muted" }] },
            {
              kind: "vars",
              items: [
                { name: "day", value: "0" },
                { name: "eaten", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Day 3 · a batch expiring day 7",
          body:
            "Days 1 and 2 repeat the cycle: each day adds a batch at expiry day 3 and eats one apple, so at the start of day 3 `eaten = 3` and three apples remain at expiry 3.\n\nToday the tree grows 5 apples that last 4 days: `3 + 4 = 7`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "apples",
              values: [1, 2, 3, 5, 2],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
            },
            {
              kind: "array",
              label: "days",
              values: [3, 2, 1, 4, 2],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
            },
            {
              kind: "calc",
              label: "first rotten day",
              left: "3",
              op: "+",
              right: "4",
              result: "7",
            },
            {
              kind: "hash",
              label: "basket",
              entries: [
                { key: "3", value: "3 left" },
                { key: "7", value: "5 left", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "3" },
                { name: "eaten", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Day 3 · three apples rot",
          body:
            "Before eating, clear out rotten batches: expiry day 3 is not after day 3, so every apple from days 0-2 is gone.\n\nThe basket keeps only the day-7 batch.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "apples",
              values: [1, 2, 3, 5, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "active" },
            },
            {
              kind: "array",
              label: "days",
              values: [3, 2, 1, 4, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "active" },
            },
            {
              kind: "calc",
              label: "is it rotten?",
              left: "expiry 3",
              op: "≤",
              right: "day 3",
              result: "rotten",
            },
            {
              kind: "hash",
              label: "basket",
              entries: [
                { key: "3", value: "3 left", state: "muted" },
                { key: "7", value: "5 left" },
              ],
            },
          ],
        },
        {
          title: "Day 3 · eat from day 7",
          body:
            "Now the only batch left expires on day 7, so eat one of its apples: 5 → 4. `eaten` becomes 4.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "apples",
              values: [1, 2, 3, 5, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "visited" },
            },
            { kind: "hash", label: "basket", entries: [{ key: "7", value: "4 left", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "day", value: "3" },
                { name: "eaten", value: "4", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Day 4 · a batch expiring day 6",
          body:
            "The tree grows 2 apples on day 4, lasting 2 days: `4 + 2 = 6`. This batch rots **before** the day-7 one, so from now on it is the soonest.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "apples",
              values: [1, 2, 3, 5, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "muted", 4: "active" },
            },
            {
              kind: "array",
              label: "days",
              values: [3, 2, 1, 4, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "muted", 4: "active" },
            },
            {
              kind: "calc",
              label: "first rotten day",
              left: "4",
              op: "+",
              right: "2",
              result: "6",
            },
            {
              kind: "hash",
              label: "basket",
              entries: [
                { key: "6", value: "2 left", state: "new" },
                { key: "7", value: "4 left" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "4" },
                { name: "eaten", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Day 4 · eat the day-6 apple",
          body:
            "The smallest expiry is 6, so eat from that batch: 2 → 1. `eaten = 5`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "apples",
              values: [1, 2, 3, 5, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "muted", 4: "visited" },
            },
            {
              kind: "hash",
              label: "basket",
              entries: [
                { key: "6", value: "1 left", state: "active" },
                { key: "7", value: "4 left" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "4" },
                { name: "eaten", value: "5", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Day 5 · no more growth",
          body:
            "The tree has no day 5 - `5 < 5` is false - but the basket is not empty, so the loop continues. Eat the last day-6 apple: it is gone and `eaten = 6`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "apples",
              values: [1, 2, 3, 5, 2],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
            },
            {
              kind: "calc",
              label: "is there a new batch?",
              left: "5",
              op: "<",
              right: "5",
              result: "false",
            },
            { kind: "hash", label: "basket", entries: [{ key: "7", value: "4 left" }] },
            {
              kind: "vars",
              items: [
                { name: "day", value: "5" },
                { name: "eaten", value: "6", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Day 6 · eat one from day 7",
          body:
            "Only the day-7 batch remains. Eat one: 4 → 3, `eaten = 7`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            { kind: "hash", label: "basket", entries: [{ key: "7", value: "3 left", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "day", value: "6" },
                { name: "eaten", value: "7", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Day 7 · the rest rot → 7",
          body:
            "On day 7 the last batch reaches its expiry day and is dropped. The basket is empty and day 7 is past the end of the tree, so the loop ends and we return the total.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "warn",
            title: "Why the heap wins",
            text: "Every day scans the whole basket to find the soonest batch: O(D · n) with D days simulated. A min-heap makes that pick O(log n).",
          },
          visual: [
            {
              kind: "calc",
              label: "is it rotten?",
              left: "expiry 7",
              op: "≤",
              right: "day 7",
              result: "rotten",
            },
            { kind: "hash", label: "basket", entries: [], emptyHint: "everything has rotted" },
            { kind: "answer", label: "return", value: "7", sub: "the maximum number of eaten apples" },
          ],
        },
      ],
    },
    {
      id: "min-heap",
      name: "Min-heap",
      tagline: "Put the batches in a heap keyed by expiry day so the soonest-rotting one is always on top.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "heap = []                    # [expiry day, apples left]",
        "eaten = day = 0",
        "while day < len(apples) or heap:",
        "    if day < len(apples) and apples[day] > 0:",
        "        heappush(heap, [day + days[day], apples[day]])",
        "    while heap and heap[0].expiry <= day:",
        "        heappop(heap)         # rotten",
        "    if heap:",
        "        eat one from heap[0]; eaten += 1",
        "    day += 1",
        "return eaten",
      ],
      code: `from heapq import heappush, heappop

def eaten_apples(apples, days):
    heap = []                       # [expiry day, count]
    eaten = day = 0
    while day < len(apples) or heap:
        if day < len(apples) and apples[day] > 0:
            heappush(heap, [day + days[day], apples[day]])
        while heap and heap[0][0] <= day:
            heappop(heap)           # rotten
        if heap:
            heap[0][1] -= 1         # eat one from the soonest batch
            eaten += 1
            if heap[0][1] == 0:
                heappop(heap)
        day += 1
    return eaten`,
      steps: [
        {
          title: "A min-heap keyed by expiry",
          body:
            "Same daily cycle, better basket: the heap always exposes the batch with the smallest expiry day at `heap[0]`, so finding the soonest-rotting apple is O(1) instead of a scan.\n\nEach entry is `[expiry day, apples left]`.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "apples",
              values: [1, 2, 3, 5, 2],
              states: { 0: "active" },
            },
            {
              kind: "array",
              label: "days",
              values: [3, 2, 1, 4, 2],
              states: { 0: "active" },
            },
            { kind: "hash", label: "min-heap · expiry → apples", entries: [], emptyHint: "heap is empty" },
            {
              kind: "vars",
              items: [
                { name: "day", value: "0" },
                { name: "eaten", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Day 0 · push expiry 3",
          body:
            "Grow: `0 + 3 = 3`. Push `[3, 1]` - one apple, first rotten on day 3. The heap has a single entry, so it is the minimum.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "apples",
              values: [1, 2, 3, 5, 2],
              states: { 0: "active" },
            },
            {
              kind: "calc",
              label: "first rotten day",
              left: "0",
              op: "+",
              right: "3",
              result: "3",
            },
            {
              kind: "hash",
              label: "min-heap · expiry → apples",
              entries: [{ key: "3", value: "1 left", state: "new" }],
            },
          ],
        },
        {
          title: "Day 0 · eat → heap empties",
          body:
            "The top is expiry 3 with 1 apple. Eat it: the count hits 0, so the entry is popped. `eaten = 1`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "apples",
              values: [1, 2, 3, 5, 2],
              states: { 0: "visited" },
            },
            {
              kind: "hash",
              label: "min-heap · expiry → apples",
              entries: [],
              emptyHint: "popped after eating",
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "0" },
                { name: "eaten", value: "1", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Day 3 · push expiry 7",
          body:
            "Days 1 and 2 push 2 and 3 apples at expiry 3 and eat one each: at the start of day 3 `eaten = 3` and the top is expiry 3 with 3 apples.\n\nDay 3 adds 5 apples lasting 4 days: `3 + 4 = 7`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "apples",
              values: [1, 2, 3, 5, 2],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "active" },
            },
            {
              kind: "calc",
              label: "first rotten day",
              left: "3",
              op: "+",
              right: "4",
              result: "7",
            },
            {
              kind: "hash",
              label: "min-heap · expiry → apples",
              entries: [
                { key: "3", value: "3 left" },
                { key: "7", value: "5 left", state: "new" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "3" },
                { name: "eaten", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Day 3 · pop the rotten batch",
          body:
            "`heap[0]` expires on day 3 and today is day 3 - it can no longer be eaten. Pop it; the next smallest expiry becomes the top.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "calc",
              label: "is the top rotten?",
              left: "expiry 3",
              op: "≤",
              right: "day 3",
              result: "rotten",
            },
            {
              kind: "hash",
              label: "min-heap · expiry → apples",
              entries: [
                { key: "3", value: "3 left", state: "muted" },
                { key: "7", value: "5 left" },
              ],
            },
          ],
        },
        {
          title: "Day 3 · eat from expiry 7",
          body:
            "The top is now expiry 7 with 5 apples. Eat one: 5 → 4, `eaten = 4`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "min-heap · expiry → apples", entries: [{ key: "7", value: "4 left", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "day", value: "3" },
                { name: "eaten", value: "4", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Day 4 · push expiry 6",
          body:
            "`4 + 2 = 6` - the new batch rots sooner than the day-7 one, and the heap puts it on top automatically.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "apples",
              values: [1, 2, 3, 5, 2],
              states: { 0: "out", 1: "out", 2: "out", 3: "muted", 4: "active" },
            },
            {
              kind: "calc",
              label: "first rotten day",
              left: "4",
              op: "+",
              right: "2",
              result: "6",
            },
            {
              kind: "hash",
              label: "min-heap · expiry → apples",
              entries: [
                { key: "6", value: "2 left", state: "new" },
                { key: "7", value: "4 left" },
              ],
            },
          ],
        },
        {
          title: "Day 4 · eat from expiry 6",
          body:
            "The top is expiry 6: eat one, 2 → 1, `eaten = 5`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            {
              kind: "hash",
              label: "min-heap · expiry → apples",
              entries: [
                { key: "6", value: "1 left", state: "active" },
                { key: "7", value: "4 left" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "day", value: "4" },
                { name: "eaten", value: "5", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Day 5 · basket only",
          body:
            "There is no day 5 in the tree, so nothing is pushed - but the heap is not empty. Eat the last expiry-6 apple; it pops when its count reaches 0. `eaten = 6`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "apples",
              values: [1, 2, 3, 5, 2],
              states: { 0: "muted", 1: "muted", 2: "muted", 3: "muted", 4: "muted" },
            },
            { kind: "hash", label: "min-heap · expiry → apples", entries: [{ key: "7", value: "4 left" }] },
            {
              kind: "vars",
              items: [
                { name: "day", value: "5" },
                { name: "eaten", value: "6", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Day 6 · eat from expiry 7",
          body:
            "4 → 3 apples left, `eaten = 7`.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "min-heap · expiry → apples", entries: [{ key: "7", value: "3 left", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "day", value: "6" },
                { name: "eaten", value: "7", state: "active" },
              ],
            },
          ],
        },
        {
          title: "Day 7 · pop and return 7",
          body:
            "The last batch expires on day 7, so it is popped. The heap is empty and day 7 is past the tree - return `eaten = 7`.",
          pseudoLine: 7,
          codeLine: 10,
          note: {
            kind: "tip",
            title: "Why O(n log n)",
            text: "Each batch is pushed once and popped once, and each heap operation costs O(log n). Days with nothing to do are skipped in O(1).",
          },
          visual: [
            {
              kind: "calc",
              label: "is the top rotten?",
              left: "expiry 7",
              op: "≤",
              right: "day 7",
              result: "rotten",
            },
            { kind: "hash", label: "min-heap · expiry → apples", entries: [], emptyHint: "heap is empty" },
            { kind: "answer", label: "return", value: "7", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
