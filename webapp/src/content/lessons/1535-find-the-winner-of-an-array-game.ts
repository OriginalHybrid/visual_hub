import type { Lesson } from "../../lib/types";

export const findTheWinnerOfAnArrayGame: Lesson = {
  question: 1535,
  statement:
    "Given an integer array `arr` of **distinct** integers and an integer `k`, play the game: compare the first two elements, keep the larger one at the front and move the smaller one to the end. Return the integer that is the first to win `k` rounds in a row.",
  example: {
    input: "arr = [2, 1, 3, 5, 4, 6, 7], k = 2",
    output: "5",
    explanation:
      "2 beats 1, then 3 beats 2, then 5 beats 3, then 5 beats 4 - 5 is the first to win 2 rounds in a row.",
  },
  tags: ["Array", "Simulation", "Queue"],
  approaches: [
    {
      id: "deque-simulation",
      name: "Deque simulation",
      tagline: "Play the game literally with a double-ended queue and count consecutive wins.",
      time: "O(n + k)",
      space: "O(n)",
      pseudocode: [
        "q = deque(arr); champion = q[0]; streak = 0",
        "while streak < k:",
        "    x, y = pop the front two",
        "    winner, loser = (x, y) if x > y else (y, x)",
        "    if winner == champion: streak += 1",
        "    else: champion = winner; streak = 1",
        "    push winner to front, loser to back",
        "return champion",
      ],
      code: `from collections import deque

def get_winner(arr, k):
    q = deque(arr)
    champion = q[0]
    streak = 0
    while streak < k:
        x, y = q.popleft(), q.popleft()
        winner, loser = (x, y) if x > y else (y, x)
        if winner == champion:
            streak += 1
        else:
            champion = winner
            streak = 1
        q.appendleft(winner)
        q.append(loser)
    return champion`,
      steps: [
        {
          title: "The queue is the array",
          body:
            "`deque(arr)` keeps the order, front on the left. The front element is the current champion - `2` - with `streak = 0` wins so far.\n\nEach round pops the front two, pushes the winner to the front and the loser to the back.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "q (front → back)",
              values: [2, 1, 3, 5, 4, 6, 7],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "front", index: 0 },
                { name: "next", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "champion", value: "2" },
                { name: "streak", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Round 1: 2 vs 1 → 2 wins",
          body:
            "Pop 2 and 1 and compare: `2 > 1`, so 2 is the winner. It is still the champion, so the streak grows to 1.\n\nRequeue: 2 to the front, 1 to the back → `[2, 3, 5, 4, 6, 7, 1]`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "q before the round",
              values: [2, 1, 3, 5, 4, 6, 7],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "front", index: 0 },
                { name: "next", index: 1 },
              ],
            },
            { kind: "calc", left: "2", op: ">", right: "1", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "winner", value: "2" },
                { name: "champion", value: "2" },
                { name: "streak", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Round 2: 2 vs 3 → new champion",
          body:
            "Now the front two are 2 and 3: `3 > 2`, so 3 takes the front. The champion changed, so the streak resets: `streak = 1`.\n\nQueue after the round: `[3, 5, 4, 6, 7, 1, 2]`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "q before the round",
              values: [2, 3, 5, 4, 6, 7, 1],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "front", index: 0 },
                { name: "next", index: 1 },
              ],
            },
            { kind: "calc", left: "3", op: ">", right: "2", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "winner", value: "3" },
                { name: "champion", value: "3", state: "new" },
                { name: "streak", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Round 3: 3 vs 5 → 5 takes over",
          body:
            "`5 > 3` → the champion becomes 5 and the streak restarts at 1.\n\nQueue: `[5, 4, 6, 7, 1, 2, 3]`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "q before the round",
              values: [3, 5, 4, 6, 7, 1, 2],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "front", index: 0 },
                { name: "next", index: 1 },
              ],
            },
            { kind: "calc", left: "5", op: ">", right: "3", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "winner", value: "5" },
                { name: "champion", value: "5", state: "new" },
                { name: "streak", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Round 4: 5 vs 4 → streak = 2 = k",
          body:
            "`5 > 4`, and 5 was already the champion, so the streak becomes 2 - equal to `k`. The `while streak < k` condition is now false and the game ends.\n\n5 won two rounds in a row.",
          pseudoLine: 5,
          codeLine: 11,
          note: {
            kind: "warn",
            title: "Why this is the easy approach",
            text: "For large k the queue keeps spinning long after the maximum reached the front and would win forever - up to n + k rounds. The next approaches cut that off.",
          },
          visual: [
            {
              kind: "array",
              label: "q before the round",
              values: [5, 4, 6, 7, 1, 2, 3],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "front", index: 0 },
                { name: "next", index: 1 },
              ],
            },
            { kind: "calc", left: "5", op: ">", right: "4", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "winner", value: "5" },
                { name: "champion", value: "5", state: "found" },
                { name: "streak", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 5",
          body:
            "The loop exits because `streak == k`, and the champion is returned: `5`.",
          pseudoLine: 8,
          codeLine: 17,
          visual: [
            {
              kind: "array",
              label: "q",
              values: [5, 4, 6, 7, 1, 2, 3],
              states: { 0: "found" },
            },
            { kind: "answer", label: "return", value: "5", sub: "first to win k = 2 in a row" },
          ],
        },
      ],
    },
    {
      id: "circular-cap",
      name: "Circular pointer + max shortcut",
      tagline: "Walk the array as a ring; once k ≥ n − 1 the maximum is guaranteed to win.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "if k >= n - 1: return max(arr)",
        "champion = arr[0]; streak = 0; i = 1",
        "while streak < k:",
        "    challenger = arr[i % n]",
        "    if champion > challenger: streak += 1",
        "    else: champion = challenger; streak = 1",
        "    i += 1",
        "return champion",
      ],
      code: `def get_winner(arr, k):
    n = len(arr)
    if k >= n - 1:
        return max(arr)
    champion = arr[0]
    streak = 0
    i = 1
    while streak < k:
        challenger = arr[i % n]
        if champion > challenger:
            streak += 1
        else:
            champion = challenger
            streak = 1
        i += 1
    return champion`,
      steps: [
        {
          title: "When k ≥ n − 1, the answer is max",
          body:
            "The front only changes when a bigger element beats it, so after at most `n − 1` comparisons the maximum sits at the front - and from then on it wins every round. If `k ≥ n − 1`, nothing else can be the answer: return `max(arr)` immediately.\n\nHere `k = 2 < 6 = n − 1`, so we actually play.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 1, 3, 5, 4, 6, 7],
              states: { 6: "found" },
              caption: "7 is the maximum - it wins forever once it reaches the front",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "7" },
                { name: "k", value: "2" },
                { name: "n − 1", value: "6" },
                { name: "k ≥ n − 1?", value: "False" },
              ],
            },
          ],
        },
        {
          title: "The queue is a ring",
          body:
            "At any moment the queue looks like `[champion] + the rest in circular order`. So the next challenger is just `arr[i % n]`, and `i` simply advances - no deque needed.\n\nStart: `champion = 2`, `streak = 0`, `i = 1`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 1, 3, 5, 4, 6, 7],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "champion", index: 0 },
                { name: "i", index: 1, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "champion", value: "2" },
                { name: "streak", value: "0" },
                { name: "i", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Round 1: challenger 1 → streak 1",
          body:
            "`arr[1] = 1`, and `2 > 1` → the champion stays and the streak becomes 1. `i` moves to 2.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 1, 3, 5, 4, 6, 7],
              states: { 0: "active", 1: "compare" },
              pointers: [
                { name: "champion", index: 0 },
                { name: "i", index: 1 },
              ],
            },
            { kind: "calc", left: "2", op: ">", right: "1", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "champion", value: "2" },
                { name: "streak", value: "1", state: "new" },
                { name: "i", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Round 2: 3 > 2 → new champion",
          body:
            "`arr[2] = 3` beats 2 → `champion = 3` and the streak resets to 1. `i` moves to 3.\n\nThe old champion goes to the back - exactly where the ring will meet it again.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 1, 3, 5, 4, 6, 7],
              states: { 0: "visited", 2: "compare" },
              pointers: [
                { name: "champion", index: 0 },
                { name: "i", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: ">", right: "2", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "champion", value: "3", state: "new" },
                { name: "streak", value: "1" },
                { name: "i", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Round 3: 5 takes over",
          body:
            "`arr[3] = 5` beats 3 → champion 5, streak 1, `i = 4`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 1, 3, 5, 4, 6, 7],
              states: { 0: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "champion", index: 2 },
                { name: "i", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "5", op: ">", right: "3", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "champion", value: "5", state: "new" },
                { name: "streak", value: "1" },
                { name: "i", value: "4" },
              ],
            },
          ],
        },
        {
          title: "Round 4: 5 beats 4 → streak 2 = k",
          body:
            "`arr[4] = 4`, and `5 > 4` → streak 2, equal to `k`. The while condition fails and the champion `5` is returned.\n\nNo element is ever moved: the ring index does all the work.",
          pseudoLine: 5,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 1, 3, 5, 4, 6, 7],
              states: { 0: "visited", 2: "visited", 3: "visited", 4: "compare" },
              pointers: [
                { name: "champion", index: 3 },
                { name: "i", index: 4 },
              ],
            },
            { kind: "calc", left: "5", op: ">", right: "4", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "champion", value: "5", state: "found" },
                { name: "streak", value: "2", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "5", sub: "at most O(n) rounds thanks to the cap" },
          ],
        },
      ],
    },
    {
      id: "champion-scan",
      name: "Champion streak scan",
      tagline: "One pass with a single champion and a streak counter - no queue at all.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "champion = arr[0]; streak = 0",
        "for challenger in arr[1:]:",
        "    if challenger > champion:",
        "        champion = challenger; streak = 0",
        "    streak += 1",
        "    if streak == k: break",
        "return champion",
      ],
      code: `def get_winner(arr, k):
    champion = arr[0]
    streak = 0
    for challenger in arr[1:]:
        if challenger > champion:
            champion = challenger
            streak = 0
        streak += 1
        if streak == k:
            break
    return champion`,
      steps: [
        {
          title: "One champion, one streak",
          body:
            "Scan the array once from left to right. `champion` is the front element and `streak` is how many consecutive wins it has; each new element is exactly the next challenger in the real game.\n\nStart: `champion = 2`, `streak = 0`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 1, 3, 5, 4, 6, 7],
              states: { 0: "active" },
              pointers: [{ name: "champion", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "champion", value: "2" },
                { name: "streak", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Challenger 1 loses → streak 1",
          body:
            "`1 > 2` is false, so the champion survives and the streak grows to 1.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 1, 3, 5, 4, 6, 7],
              states: { 0: "active", 1: "compare" },
              pointers: [{ name: "challenger", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "1", op: ">", right: "2", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "champion", value: "2" },
                { name: "streak", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Challenger 3 wins → champion 3",
          body:
            "`3 > 2` → the champion is replaced and its streak restarts at 0, then the counter increments to 1: the new champion has won once.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 1, 3, 5, 4, 6, 7],
              states: { 0: "visited", 2: "compare" },
              pointers: [
                { name: "champion", index: 0 },
                { name: "challenger", index: 2, tone: "mint" },
              ],
            },
            { kind: "calc", left: "3", op: ">", right: "2", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "champion", value: "3", state: "new" },
                { name: "streak", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Challenger 5 wins → champion 5",
          body:
            "`5 > 3` → champion 5, streak back to 1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 1, 3, 5, 4, 6, 7],
              states: { 0: "visited", 2: "visited", 3: "compare" },
              pointers: [
                { name: "champion", index: 2 },
                { name: "challenger", index: 3, tone: "mint" },
              ],
            },
            { kind: "calc", left: "5", op: ">", right: "3", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "champion", value: "5", state: "new" },
                { name: "streak", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Challenger 4 loses → streak 2 = k",
          body:
            "`4 > 5` is false → streak 2, which equals `k` → break.\n\nIf the array ran out first, the champion would be the maximum and would win forever, so returning it would still be correct.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 1, 3, 5, 4, 6, 7],
              states: { 0: "visited", 2: "visited", 3: "visited", 4: "compare" },
              pointers: [
                { name: "champion", index: 3 },
                { name: "challenger", index: 4 },
              ],
            },
            { kind: "calc", left: "4", op: ">", right: "5", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "champion", value: "5", state: "found" },
                { name: "streak", value: "2", state: "found" },
                { name: "streak == k?", value: "True" },
              ],
            },
          ],
        },
        {
          title: "Return 5",
          body:
            "Break exits the loop and `champion` is returned: `5`. One pass, two variables.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "arr",
              values: [2, 1, 3, 5, 4, 6, 7],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "found", 5: "muted", 6: "muted" },
            },
            { kind: "answer", label: "return", value: "5", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
