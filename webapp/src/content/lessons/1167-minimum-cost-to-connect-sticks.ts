import type { Lesson } from "../../lib/types";

export const minimumCostToConnectSticks: Lesson = {
  question: 1167,
  statement:
    "You have sticks of positive integer lengths, given as an array `sticks`. Connecting two sticks of lengths `x` and `y` costs `x + y` and produces one stick of length `x + y`. Keep connecting until one stick remains and return the minimum total cost.",
  example: {
    input: "sticks = [2, 4, 3]",
    output: "14",
    explanation: "Connect 2 and 3 (cost 5), then 4 and the new 5 (cost 9): 5 + 9 = 14. The other order, 2+4=6 then 3+6=9, costs 15.",
  },
  tags: ["Greedy", "Heap (Priority Queue)", "Array"],
  approaches: [
    {
      id: "try-every-pair",
      name: "Try every pair order",
      tagline: "At every stage any pair may be merged next - recurse over all of them and keep the cheapest total.",
      time: "exponential (every pair order)",
      space: "O(n)",
      pseudocode: [
        "connect(sticks):",
        "    if only one stick: return 0",
        "    best = infinity",
        "    for each pair (i, j):",
        "        merged = sticks[i] + sticks[j]",
        "        rest = remaining sticks + merged",
        "        best = min(best, merged + connect(rest))",
        "    return best",
      ],
      code: `def connect_sticks(sticks):
    if len(sticks) == 1:
        return 0
    best = float("inf")
    for i in range(len(sticks)):
        for j in range(i + 1, len(sticks)):
            merged = sticks[i] + sticks[j]
            rest = [s for k, s in enumerate(sticks) if k not in (i, j)]
            best = min(best, merged + connect_sticks(rest + [merged]))
    return best`,
      steps: [
        {
          title: "Top call: connect([2, 4, 3])",
          body:
            "The most literal idea: at every stage **any** pair of sticks may be the next merge, so try them all and keep the cheapest outcome.\n\nWe enter the outermost call with three sticks.",
          pseudoLine: 1,
          codeLine: 1,
          visual: [
            { kind: "array", label: "sticks", values: [2, 4, 3], states: { 0: "active" } },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "connect", args: "sticks = [2, 4, 3]", state: "active" }],
            },
          ],
        },
        {
          title: "First pair: 2 + 4 = 6",
          body:
            "The loops pick `i = 0`, `j = 1` and compute the merge cost before anything else happens: `2 + 4 = 6`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sticks",
              values: [2, 4, 3],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "2 + 4", tone: "amber" }],
            },
            { kind: "calc", label: "merged", left: "2", op: "+", right: "4", result: "6" },
          ],
        },
        {
          title: "Recurse on the rest: [3, 6]",
          body:
            "Drop the merged pair and append the new stick: the subproblem is `[3, 6]`. The outer call pauses while the inner one runs.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "array", label: "rest + [merged]", values: [3, 6] },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "connect", args: "sticks = [3, 6]", state: "active" },
                { name: "connect", args: "sticks = [2, 4, 3]", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Inner call: 3 + 6 = 9",
          body:
            "Inside `[3, 6]` there is only one pair, so the merge is forced: `3 + 6 = 9`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sticks (inner call)",
              values: [3, 6],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "3 + 6", tone: "amber" }],
            },
            { kind: "calc", label: "merged", left: "3", op: "+", right: "6", result: "9" },
          ],
        },
        {
          title: "Branch total: 6 + 9 = 15",
          body:
            "The inner call returns 9, so the whole branch costs `6 + 9 = 15`. `best` was infinity, so it becomes 15.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "branch total", left: "6", op: "+", right: "9", result: "15" },
            { kind: "vars", items: [{ name: "best", value: "15", state: "active" }] },
          ],
        },
        {
          title: "Second pair: 2 + 3 = 5",
          body:
            "Back at the top level, try the next pair: `sticks[0]` and `sticks[2]`. Compute first: `2 + 3 = 5`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "sticks",
              values: [2, 4, 3],
              states: { 0: "active", 1: "muted", 2: "compare" },
              connectors: [{ from: 0, to: 2, label: "2 + 3", tone: "amber" }],
            },
            { kind: "calc", label: "merged", left: "2", op: "+", right: "3", result: "5" },
          ],
        },
        {
          title: "Sub-call [4, 5] returns 9",
          body:
            "The remaining sticks are `[4]` plus the merged `5`, so the inner call merges `4 + 5 = 9`.\n\nThe branch total is then `5 + 9 = 14`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "inner merge", left: "4", op: "+", right: "5", result: "9" },
            { kind: "calc", label: "branch total", left: "5", op: "+", right: "9", result: "14" },
          ],
        },
        {
          title: "14 < 15 → best = 14",
          body:
            "Compare the new branch with the champion before overwriting it: 14 is smaller, so `best` drops to 14.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "calc",
              left: "14",
              op: "<",
              right: "15",
              result: "True",
              verdict: "match",
              verdictText: "cheaper → best = 14",
            },
            { kind: "vars", items: [{ name: "best", value: "14", state: "found" }] },
          ],
        },
        {
          title: "Third pair: 4 + 3 = 7 → 16",
          body:
            "The last pair is `4 + 3 = 7`, leaving `[2, 7]`. That sub-call merges to `2 + 7 = 9`, so the branch costs `7 + 9 = 16`.\n\n16 is not less than 14 - `best` stays 14.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "merged", left: "4", op: "+", right: "3", result: "7" },
            { kind: "calc", label: "sub-call [2, 7]", left: "2", op: "+", right: "7", result: "9" },
            {
              kind: "calc",
              label: "branch total",
              left: "7",
              op: "+",
              right: "9",
              result: "16",
              verdict: "too-big",
              verdictText: "16 > best 14",
            },
          ],
        },
        {
          title: "Return 14",
          body:
            "Every pair order has been explored and 14 is the cheapest. Correct - but the recursion branches at every level, so this is exponential.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "sticks",
              values: [2, 4, 3],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "answer", label: "return", value: "14", sub: "2+3=5, then 4+5=9" },
          ],
        },
      ],
    },
    {
      id: "sort-each-round",
      name: "Sort every round",
      tagline: "Always merge the two shortest sticks, then re-sort - the greedy rule that keeps later costs small.",
      time: "O(n² log n)",
      space: "O(n)",
      pseudocode: [
        "sort sticks ascending",
        "total = 0",
        "while more than one stick:",
        "    a, b = the two smallest",
        "    cost = a + b",
        "    total += cost",
        "    replace a and b by cost; re-sort",
        "return total",
      ],
      code: `def connect_sticks(sticks):
    sticks = sorted(sticks)
    total = 0
    while len(sticks) > 1:
        cost = sticks[0] + sticks[1]
        total += cost
        sticks = sorted(sticks[2:] + [cost])
    return total`,
      steps: [
        {
          title: "Sort first: [2, 3, 4]",
          body:
            "The greedy rule needs the two shortest sticks at the front, so sort once: `[2, 4, 3]` becomes `[2, 3, 4]`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "sticks (sorted)",
              values: [2, 3, 4],
              caption: "smallest on the left",
            },
            { kind: "vars", items: [{ name: "total", value: "0" }] },
          ],
        },
        {
          title: "The two shortest: 2 + 3 = 5",
          body:
            "`sticks[0]` and `sticks[1]` are the cheapest pair to merge - compute their cost first: `2 + 3 = 5`.",
          pseudoLine: 5,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why the two shortest?",
            text: "A merged stick goes back into the pile and may be merged again - its length is paid again each time. Short sticks should therefore be merged early and often, long sticks as late as possible. This is exactly Huffman's algorithm.",
          },
          visual: [
            {
              kind: "array",
              label: "sticks (sorted)",
              values: [2, 3, 4],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "2 + 3", tone: "amber" }],
            },
            { kind: "calc", label: "cost", left: "2", op: "+", right: "3", result: "5" },
          ],
        },
        {
          title: "total = 0 + 5 = 5",
          body: "Add the merge cost to the running total before changing anything else.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "total", left: "0", op: "+", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "total", value: "5", state: "active" }] },
          ],
        },
        {
          title: "Insert 5 and re-sort: [4, 5]",
          body:
            "Remove 2 and 3, put the merged 5 back, and sort again: `[4, 5]`. Re-sorting every round is what makes this version slow.",
          pseudoLine: 7,
          codeLine: 7,
          visual: [{ kind: "array", label: "sticks (sorted)", values: [4, 5] }],
        },
        {
          title: "The two shortest: 4 + 5 = 9",
          body: "Now the cheapest pair is 4 and 5 - compute `4 + 5 = 9`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "sticks (sorted)",
              values: [4, 5],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "4 + 5", tone: "amber" }],
            },
            { kind: "calc", label: "cost", left: "4", op: "+", right: "5", result: "9" },
          ],
        },
        {
          title: "total = 5 + 9 = 14",
          body:
            "Add it: `5 + 9 = 14`. The pile becomes `[9]` - one stick left - so the loop ends.",
          pseudoLine: 6,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "total", left: "5", op: "+", right: "9", result: "14" },
            { kind: "vars", items: [{ name: "total", value: "14", state: "found" }] },
          ],
        },
        {
          title: "Return 14",
          body: "The greedy order merged short sticks early and the long stick only once - the cheapest possible schedule.",
          pseudoLine: 8,
          codeLine: 8,
          visual: [
            { kind: "array", label: "sticks", values: [9], states: { 0: "found" } },
            { kind: "answer", label: "return", value: "14", sub: "O(n² log n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "min-heap",
      name: "Min-heap",
      tagline: "A heap hands back the two smallest sticks in O(log n) - no re-sorting ever.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "heapify sticks into a min-heap",
        "total = 0",
        "while heap has more than one stick:",
        "    a = pop smallest",
        "    b = pop smallest",
        "    cost = a + b",
        "    total += cost",
        "    push cost back",
        "return total",
      ],
      code: `import heapq

def connect_sticks(sticks):
    heapq.heapify(sticks)
    total = 0
    while len(sticks) > 1:
        a = heapq.heappop(sticks)
        b = heapq.heappop(sticks)
        cost = a + b
        total += cost
        heapq.heappush(sticks, cost)
    return total`,
      steps: [
        {
          title: "Heapify [2, 4, 3] → [2, 3, 4]",
          body:
            "A min-heap keeps the smallest element on top, ready to pop in O(1); every push or pop costs O(log n).\n\nHeapify rearranges `[2, 4, 3]` into `[2, 3, 4]` - the two smallest are now trivially available.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "sticks (input)", values: [2, 4, 3], states: { 0: "visited", 1: "visited", 2: "visited" } },
            {
              kind: "hash",
              label: "min-heap (smallest on top)",
              entries: [
                { key: "2", value: "heap[0] · top", state: "active" },
                { key: "3", value: "heap[1]" },
                { key: "4", value: "heap[2]" },
              ],
            },
          ],
        },
        {
          title: "Pop a = 2",
          body: "The smallest stick leaves the heap. The heap re-orders itself: 3 moves to the top.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "hash",
              label: "min-heap after pop",
              entries: [
                { key: "3", value: "heap[0] · top", state: "active" },
                { key: "4", value: "heap[1]" },
              ],
            },
            { kind: "vars", items: [{ name: "a", value: "2", state: "new" }] },
          ],
        },
        {
          title: "Pop b = 3",
          body: "Pop the next smallest. Only 4 is left inside.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "min-heap after pop", entries: [{ key: "4", value: "heap[0] · top", state: "active" }] },
            {
              kind: "vars",
              items: [
                { name: "a", value: "2" },
                { name: "b", value: "3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "cost = 2 + 3 = 5",
          body: "Now that both sticks are out, compute the merge cost.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [{ kind: "calc", label: "cost", left: "2", op: "+", right: "3", result: "5" }],
        },
        {
          title: "total = 0 + 5 = 5",
          body: "Add the cost to the running total.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "total", left: "0", op: "+", right: "5", result: "5" },
            { kind: "vars", items: [{ name: "total", value: "5", state: "active" }] },
          ],
        },
        {
          title: "Push 5 back: heap [4, 5]",
          body: "The merged stick re-enters the heap and will be merged again later - that is why short sticks must be merged early.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "min-heap after push",
              entries: [
                { key: "4", value: "heap[0] · top", state: "active" },
                { key: "5", value: "heap[1]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Pop a = 4",
          body: "Second round: the heap still has two sticks, so pop the smallest.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "min-heap after pop", entries: [{ key: "5", value: "heap[0] · top", state: "active" }] },
            { kind: "vars", items: [{ name: "a", value: "4", state: "new" }, { name: "b", value: "-" }] },
          ],
        },
        {
          title: "Pop b = 5",
          body: "And the last stick. The heap is now empty.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "hash", label: "min-heap after pop", entries: [], emptyHint: "empty" },
            {
              kind: "vars",
              items: [
                { name: "a", value: "4" },
                { name: "b", value: "5", state: "new" },
              ],
            },
          ],
        },
        {
          title: "cost = 4 + 5 = 9",
          body: "Compute the second merge cost.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [{ kind: "calc", label: "cost", left: "4", op: "+", right: "5", result: "9" }],
        },
        {
          title: "total = 5 + 9 = 14",
          body: "Add it to the total.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "total", left: "5", op: "+", right: "9", result: "14" },
            { kind: "vars", items: [{ name: "total", value: "14", state: "found" }] },
          ],
        },
        {
          title: "Push 9 → one stick → return 14",
          body:
            "Pushing 9 leaves a single stick, so the loop stops. Every stick is pushed and popped once with O(log n) heap work: O(n log n) time, O(n) space - optimal.",
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "hash", label: "min-heap", entries: [{ key: "9", value: "heap[0] · only stick", state: "found" }] },
            { kind: "answer", label: "return", value: "14", sub: "O(n log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
