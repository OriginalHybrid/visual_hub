import type { Lesson } from "../../lib/types";

export const maximumFrequencyStack: Lesson = {
  question: 895,
  statement:
    "Design a stack-like data structure `FreqStack` with two operations: `push(x)` adds `x`, and `pop()` removes and returns the **most frequent** element. If several elements tie for the highest frequency, pop returns the one closest to the top of the stack (the most recently pushed).",
  example: {
    input:
      'ops = ["FreqStack","push","push","push","push","push","push","pop","pop","pop","pop"], args = [[],[5],[7],[5],[7],[4],[5],[],[],[],[]]',
    output: "[null,null,null,null,null,null,null,5,7,5,4]",
    explanation:
      "After pushes the counts are 5:3, 7:2, 4:1 - so the pops are 5, then 7, then 5, and finally 4 wins the frequency-1 tie as the most recent.",
  },
  tags: ["Hash Table", "Stack", "Design", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "scan-and-count",
      name: "List + scan",
      tagline: "Keep a plain list; on every pop recount everything and take the rightmost most-frequent value.",
      time: "O(1) push · O(n) pop",
      space: "O(n)",
      pseudocode: [
        "class FreqStack:",
        "    __init__: items = []",
        "    push(x): items.append(x)",
        "    pop():",
        "        freq = Counter(items)",
        "        best = max frequency in freq",
        "        scan i from the end:",
        "            if freq[items[i]] == best:",
        "                return items.pop(i)",
      ],
      code: `class FreqStack:
    def __init__(self):
        self.items = []
    def push(self, x):
        self.items.append(x)
    def pop(self):
        freq = Counter(self.items)
        best = max(freq.values())
        for i in range(len(self.items) - 1, -1, -1):
            if freq[self.items[i]] == best:
                return self.items.pop(i)`,
      steps: [
        {
          title: "The stack is just a list",
          body:
            "The most literal design: keep every pushed value in a plain list. `push` is a single append - all the intelligence must live in `pop`.\n\n`pop` has no shortcut: it must count every value in the list before it can decide which one to remove.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "stack", label: "items", items: [], topLabel: "top" },
            { kind: "vars", items: [{ name: "cost of pop", value: "O(n)" }] },
          ],
        },
        {
          title: "push 5, 7, 5, 7",
          body:
            "Four pushes append four values: `[5, 7, 5, 7]`. The counts are already uneven - 5 appears twice, 7 appears twice.\n\nBut the list stores no counts, so `pop` will have to recount them from scratch.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "stack", label: "items", items: [{ value: "5" }, { value: "7" }, { value: "5" }, { value: "7", state: "active" }], topLabel: "top" },
            { kind: "hash", label: "actual counts", entries: [{ key: "5", value: "2" }, { key: "7", value: "2" }] },
          ],
        },
        {
          title: "push 4, 5 → six items",
          body:
            "Two more pushes: 4 once and 5 a third time. The list is now `[5, 7, 5, 7, 4, 5]` and 5 is the most frequent value.\n\nNothing about that is stored - it is only a fact we can see.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "stack",
              label: "items",
              items: [{ value: "5" }, { value: "7" }, { value: "5" }, { value: "7" }, { value: "4" }, { value: "5", state: "active" }],
              topLabel: "top",
            },
            { kind: "hash", label: "actual counts", entries: [{ key: "5", value: "3" }, { key: "7", value: "2" }, { key: "4", value: "1" }] },
          ],
        },
        {
          title: "pop 1: count everything first",
          body:
            "`Counter(items)` walks all six values: `{5: 3, 7: 2, 4: 1}`. Then `best = max(3, 2, 1) = 3`.\n\nOnly after that computation can we look for a value whose frequency equals `best`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            { kind: "hash", label: "freq = Counter(items)", entries: [{ key: "5", value: "3", state: "active" }, { key: "7", value: "2" }, { key: "4", value: "1" }] },
            { kind: "vars", items: [{ name: "best", value: "3", state: "found" }] },
          ],
        },
        {
          title: "pop 1: scan from the right → 5",
          body:
            "Walk `i` from the last index down. `items[5] = 5` has frequency 3 = best, so pop index 5 and return 5.\n\nScanning from the right is what implements the tie-break: the most recent element is met first.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [5, 7, 5, 7, 4, 5],
              states: { 5: "active", 4: "muted" },
              pointers: [{ name: "i", index: 5 }],
              caption: "freq[5] = 3 = best → pop here",
            },
            { kind: "vars", items: [{ name: "returned", value: "5", state: "found" }] },
          ],
        },
        {
          title: "pop 2: best = 2, take 7",
          body:
            "The list is `[5, 7, 5, 7, 4]`. Recount: `{5: 2, 7: 2, 4: 1}`, so `best = 2`. Scanning from the right: 4 has 1 (skip), 7 has 2 → pop and return 7.\n\n5 also has frequency 2, but it sits further left, so 7 wins the tie.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "items",
              values: [5, 7, 5, 7, 4],
              states: { 4: "muted", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
              caption: "scan starts at the right end",
            },
            { kind: "hash", label: "freq", entries: [{ key: "5", value: "2" }, { key: "7", value: "2", state: "active" }, { key: "4", value: "1", state: "muted" }] },
          ],
        },
        {
          title: "pop 3: best = 2 again → 5",
          body:
            "Now `[5, 7, 5, 4]`: counts `{5: 2, 7: 1, 4: 1}` → `best = 2`. From the right: 4 (1), 5 at index 2 (2) → pop and return 5.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "items", values: [5, 7, 5, 4], states: { 3: "muted", 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "hash", label: "freq", entries: [{ key: "5", value: "2", state: "active" }, { key: "7", value: "1" }, { key: "4", value: "1" }] },
          ],
        },
        {
          title: "pop 4: all tied at 1 → 4",
          body:
            "Left with `[5, 7, 4]`, every count is 1, so `best = 1`. The first value met from the right - 4 - wins the tie and is returned.\n\nThat is four pops done, each one a full recount plus a scan.",
          pseudoLine: 8,
          codeLine: 10,
          visual: [
            { kind: "array", label: "items", values: [5, 7, 4], states: { 2: "active" }, pointers: [{ name: "i", index: 2 }] },
            { kind: "hash", label: "freq", entries: [{ key: "5", value: "1" }, { key: "7", value: "1" }, { key: "4", value: "1", state: "active" }] },
          ],
        },
        {
          title: "Pops: [5, 7, 5, 4]",
          body:
            "The output is correct, but every pop recounted the whole list: O(n) per operation, O(n²) for n pops.\n\nCan the counts - and the ordering inside each frequency - be remembered instead of recomputed?",
          pseudoLine: 9,
          codeLine: 11,
          visual: [{ kind: "answer", label: "returned by the pops", value: "[5, 7, 5, 4]", sub: "O(n) per pop" }],
        },
      ],
    },
    {
      id: "max-heap-lazy",
      name: "Max-heap with lazy deletion",
      tagline: "Order entries by (-frequency, -push order); discard entries whose frequency is stale.",
      time: "O(log n) push · O(log n) pop",
      space: "O(n)",
      pseudocode: [
        "heap key = (-freq, -seq, value)   # smallest tuple pops first",
        "push(x):",
        "    freq[x] += 1",
        "    seq += 1",
        "    heappush(heap, (-freq[x], -seq, x))",
        "pop():",
        "    while True:",
        "        neg_freq, neg_seq, x = heappop(heap)",
        "        if -neg_freq == freq[x]:      # entry is still fresh",
        "            freq[x] -= 1",
        "            return x",
      ],
      code: `import heapq
class FreqStack:
    def __init__(self):
        self.freq = Counter()
        self.heap = []
        self.seq = 0
    def push(self, x):
        self.freq[x] += 1
        self.seq += 1
        heapq.heappush(self.heap, (-self.freq[x], -self.seq, x))
    def pop(self):
        while True:
            neg_freq, neg_seq, x = heapq.heappop(self.heap)
            if -neg_freq == self.freq[x]:
                self.freq[x] -= 1
                return x`,
      steps: [
        {
          title: "The key: (-freq, -seq)",
          body:
            "Python's heap is a min-heap, so the key is negated: the smallest tuple is the one we want first.\n\n`-freq` puts the most frequent value first. `-seq` (a global push counter) breaks ties: a larger seq becomes more negative, i.e. smaller, so the most recently pushed value is popped first - exactly the stack tie-break.",
          pseudoLine: 1,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "two entries with equal freq",
              values: ["(-1, -2, 7)", "(-1, -1, 5)"],
              states: { 0: "active", 1: "muted" },
              caption: "7 has the larger seq → smaller key → popped first",
            },
            {
              kind: "vars",
              items: [
                { name: "key", value: "(-freq, -seq, value)" },
                { name: "tie-break", value: "bigger seq wins" },
              ],
            },
          ],
        },
        {
          title: "push 5 → key (-1, -1, 5)",
          body:
            "Compute the frequency first: `freq[5] = 0 + 1 = 1`. Then bump `seq` to 1 and push `(-1, -1, 5)`.\n\nThe heap has a single entry, so it is trivially the top.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "freq[5]", left: "0", op: "+", right: "1", result: "1" },
            { kind: "array", label: "heap", values: ["(-1,-1,5)"], states: { 0: "active" }, caption: "index 0 = top" },
            { kind: "hash", label: "freq", entries: [{ key: "5", value: "1", state: "new" }] },
          ],
        },
        {
          title: "push 7 → (-1, -2, 7) overtakes",
          body:
            "Both values have frequency 1, so the first component ties: `1 = 1`. But `seq` is now 2, so `-2 < -1` and 7 is the smaller key.\n\n7 moves to the top of the heap even though 5 was pushed first - the LIFO tie-break is encoded right in the key.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "compare", left: "1", op: "=", right: "1", result: "tie", verdictText: "then -seq: -2 < -1 → 7 first" },
            { kind: "array", label: "heap", values: ["(-1,-2,7)", "(-1,-1,5)"], states: { 0: "active", 1: "muted" } },
          ],
        },
        {
          title: "push 5 again → freq 1 + 1 = 2",
          body:
            "`freq[5]` was 1, so the new count is 2. The new key `(-2, -3, 5)` beats every frequency-1 entry - 5 is back on top.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "freq[5]", left: "1", op: "+", right: "1", result: "2" },
            { kind: "hash", label: "freq", entries: [{ key: "5", value: "2", state: "active" }, { key: "7", value: "1" }] },
            { kind: "vars", items: [{ name: "top of heap", value: "(-2, -3, 5)" }] },
          ],
        },
        {
          title: "Six pushes → the heap array",
          body:
            "After pushing 7, 4 and 5, the heap holds six entries. 5 has frequency 3, so `(-3, -6, 5)` sits at index 0.\n\nThe array is not sorted - only parent-before-child order is guaranteed - but index 0 is always the smallest key.",
          pseudoLine: 5,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "heap (internal array)",
              values: ["(-3,-6,5)", "(-2,-3,5)", "(-2,-4,7)", "(-1,-1,5)", "(-1,-5,4)", "(-1,-2,7)"],
              states: { 0: "active" },
              caption: "index 0 = top · the rest is only heap-ordered",
            },
            { kind: "hash", label: "freq", entries: [{ key: "5", value: "3" }, { key: "7", value: "2" }, { key: "4", value: "1" }] },
          ],
        },
        {
          title: "pop 1: (-3, -6, 5) is fresh → 5",
          body:
            "Pop the root: `neg_freq = -3` and `freq[5] = 3`, so `-neg_freq == freq[5]` is True - the entry is still fresh. Return 5 and lower `freq[5]` to 2.\n\nThe heap restores itself and the next root becomes `(-2, -4, 7)`.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "freshness check", left: "3", op: "=", right: "freq[5] = 3", result: "True", verdict: "match", verdictText: "valid → return 5" },
            { kind: "hash", label: "freq", entries: [{ key: "5", value: "2", state: "active" }, { key: "7", value: "2" }, { key: "4", value: "1" }] },
          ],
        },
        {
          title: "pop 2: 7 beats the older 5 entry",
          body:
            "The root is `(-2, -4, 7)` - frequency 2, pushed after 5's level-2 entry `(-2, -3, 5)`, because `-4 < -3`.\n\nCheck validity: `freq[7] = 2` matches → return 7. If the older 5 entry had been on top, the tie-break would have returned the wrong value - this is why `-seq` matters.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "array", label: "competing level-2 entries", values: ["(-2,-4,7)", "(-2,-3,5)"], states: { 0: "active", 1: "muted" }, caption: "-4 < -3 → the newer 7 comes first" },
            { kind: "calc", left: "2", op: "=", right: "freq[7] = 2", result: "True", verdict: "match", verdictText: "valid → return 7" },
          ],
        },
        {
          title: "pop 3: (-2, -3, 5) → 5",
          body:
            "Now the root is `(-2, -3, 5)`: `freq[5]` is 2, matching, so 5 is returned and its frequency drops to 1.\n\nOlder entries for 5 stay in the heap - they will be checked against the current freq when they surface.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "2", op: "=", right: "freq[5] = 2", result: "True", verdict: "match", verdictText: "valid → return 5" },
            { kind: "hash", label: "freq", entries: [{ key: "5", value: "1" }, { key: "7", value: "1" }, { key: "4", value: "1" }] },
          ],
        },
        {
          title: "pop 4: (-1, -5, 4) → 4",
          body:
            "Every remaining value has frequency 1, so the tie-break decides: 4 was pushed last, its key `(-1, -5, 4)` is the smallest, and it is valid → return 4.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "calc", left: "1", op: "=", right: "freq[4] = 1", result: "True", verdict: "match", verdictText: "valid → return 4" },
            { kind: "vars", items: [{ name: "top of heap", value: "(-1, -5, 4)" }, { name: "returned", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Pops: [5, 7, 5, 4]",
          body:
            "The heap produced the same output as the brute-force scan, but each operation costs O(log n) instead of O(n).\n\nThe optimal approach removes even that log factor.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [{ kind: "answer", label: "returned by the pops", value: "[5, 7, 5, 4]", sub: "O(log n) per operation" }],
        },
      ],
    },
    {
      id: "frequency-levels",
      name: "Per-frequency stacks",
      tagline: "One stack per frequency level plus maxfreq: every push and pop is O(1).",
      time: "O(1) push · O(1) pop",
      space: "O(n)",
      pseudocode: [
        "class FreqStack:",
        "    __init__: freq = Counter(), group = defaultdict(list), maxfreq = 0",
        "    push(x):",
        "        freq[x] += 1",
        "        if freq[x] > maxfreq: maxfreq = freq[x]",
        "        group[freq[x]].append(x)",
        "    pop():",
        "        x = group[maxfreq].pop()",
        "        if group[maxfreq] is empty: maxfreq -= 1",
        "        freq[x] -= 1",
        "        return x",
      ],
      code: `class FreqStack:
    def __init__(self):
        self.freq = Counter()
        self.group = defaultdict(list)
        self.maxfreq = 0
    def push(self, x):
        self.freq[x] += 1
        if self.freq[x] > self.maxfreq:
            self.maxfreq = self.freq[x]
        self.group[self.freq[x]].append(x)
    def pop(self):
        x = self.group[self.maxfreq].pop()
        if not self.group[self.maxfreq]:
            self.maxfreq -= 1
        self.freq[x] -= 1
        return x`,
      steps: [
        {
          title: "Three structures, one job",
          body:
            "`freq` counts how often each value has been pushed. `group[f]` is a stack of every value that has reached frequency f - one level per frequency. `maxfreq` remembers the highest non-empty level, so pop never has to search.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "hash", label: "freq", entries: [], emptyHint: "no pushes yet" },
            { kind: "hash", label: "group", entries: [], emptyHint: "no levels yet" },
            { kind: "vars", items: [{ name: "maxfreq", value: "0" }] },
          ],
        },
        {
          title: "push 5 → freq 0 + 1 = 1",
          body:
            "Compute the new frequency first: `freq[5]` was 0, so it becomes 1.\n\nThen `1 > maxfreq = 0`, so maxfreq becomes 1, and 5 is appended to `group[1]`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "calc", label: "freq[5]", left: "0", op: "+", right: "1", result: "1" },
            { kind: "hash", label: "freq", entries: [{ key: "5", value: "1", state: "new" }] },
          ],
        },
        {
          title: "5 enters group[1]; maxfreq = 1",
          body:
            "`max(0, 1) = 1`, so maxfreq is raised, and the append puts 5 on level 1.\n\nA level is a stack: values are appended bottom-to-top, so the newest entry is always on top.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "maxfreq", left: "1", op: ">", right: "0", result: "True", verdictText: "new maxfreq = 1" },
            { kind: "stack", label: "group[1]", items: [{ value: "5", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "maxfreq", value: "1", state: "active" }] },
          ],
        },
        {
          title: "push 7 → freq 1, level 1 grows",
          body:
            "`freq[7] = 0 + 1 = 1`. Is `1 > maxfreq = 1`? No - maxfreq stays 1, and 7 is appended on top of `group[1]`, which becomes `[5, 7]`.\n\nOrder inside a level matters: the most recent entry is on top.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "compare", left: "1", op: ">", right: "1", result: "False", verdictText: "maxfreq stays 1" },
            { kind: "stack", label: "group[1]", items: [{ value: "5" }, { value: "7", state: "active" }], topLabel: "top" },
          ],
        },
        {
          title: "push 5 again → freq 1 + 1 = 2",
          body:
            "`freq[5]` is 1, so the new count is 2. Now `2 > maxfreq = 1`, so maxfreq rises to 2 and 5 opens a brand-new level: `group[2] = [5]`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "freq[5]", left: "1", op: "+", right: "1", result: "2" },
            { kind: "hash", label: "group", entries: [{ key: "1", value: "[5, 7]" }, { key: "2", value: "[5]", state: "new" }] },
            { kind: "vars", items: [{ name: "maxfreq", value: "2", state: "active" }] },
          ],
        },
        {
          title: "Six pushes → three levels",
          body:
            "Repeat the recipe: 7 goes to level 2, 4 stays at level 1, and 5 climbs to level 3 - the new tallest.\n\n`group[3]` holds only 5, exactly what the first pop must return.",
          pseudoLine: 6,
          codeLine: 10,
          visual: [
            {
              kind: "hash",
              label: "freq",
              entries: [{ key: "5", value: "3" }, { key: "7", value: "2" }, { key: "4", value: "1" }],
            },
            {
              kind: "hash",
              label: "group",
              entries: [
                { key: "1", value: "[5, 7, 4]" },
                { key: "2", value: "[5, 7]" },
                { key: "3", value: "[5]", state: "active" },
              ],
            },
            { kind: "vars", items: [{ name: "maxfreq", value: "3", state: "active" }] },
          ],
        },
        {
          title: "pop 1: top of group[3] is 5",
          body:
            "`x = group[maxfreq].pop()`: maxfreq is 3 and the top of level 3 is 5, so 5 is removed and returned.\n\nAfter the removal `group[3]` is empty, so the check on line 13 lowers maxfreq to 2, and `freq[5]` drops from 3 to 2.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "stack", label: "group[3]", items: [{ value: "5", state: "active" }], topLabel: "top" },
            { kind: "hash", label: "group after", entries: [{ key: "1", value: "[5, 7, 4]" }, { key: "2", value: "[5, 7]" }, { key: "3", value: "[] → popped", state: "muted" }] },
            { kind: "vars", items: [{ name: "returned", value: "5", state: "found" }, { name: "maxfreq", value: "3 → 2" }, { name: "freq[5]", value: "3 → 2" }] },
          ],
        },
        {
          title: "pop 2: 7 from group[2]",
          body:
            "maxfreq is 2 now. The top of `group[2]` is 7 (pushed after 5), so 7 is returned and `freq[7]` becomes 1.\n\nThis time `group[2]` still contains `[5]` after the pop, so maxfreq stays 2 - that is the `if` on line 13 saying no.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            { kind: "stack", label: "group[2]", items: [{ value: "5" }, { value: "7", state: "active" }], topLabel: "top" },
            { kind: "calc", label: "group[2] after pop", left: "[5]", op: "≠", right: "[]", result: "True", verdictText: "not empty → maxfreq stays 2" },
            { kind: "hash", label: "freq", entries: [{ key: "5", value: "2" }, { key: "7", value: "1" }, { key: "4", value: "1" }] },
          ],
        },
        {
          title: "pop 3: 5 empties group[2] → maxfreq 1",
          body:
            "The top of `group[2]` is now 5. After popping it, level 2 is empty, so `2 - 1 = 1` becomes the new maxfreq, and `freq[5]` falls from 2 to 1.",
          pseudoLine: 9,
          codeLine: 14,
          visual: [
            { kind: "stack", label: "group[2]", items: [{ value: "5", state: "active" }], topLabel: "top" },
            { kind: "calc", label: "maxfreq", left: "2", op: "−", right: "1", result: "1", verdictText: "level 2 is empty" },
            { kind: "hash", label: "group", entries: [{ key: "1", value: "[5, 7, 4]" }, { key: "2", value: "[] → popped", state: "muted" }, { key: "3", value: "[]", state: "muted" }] },
          ],
        },
        {
          title: "pop 4: 4 from group[1]",
          body:
            "maxfreq is 1. The top of `group[1]` is 4 - the most recent value at frequency 1, even though 5 and 7 also sit on level 1.\n\nAfter the pop `group[1] = [5, 7]` is not empty, so maxfreq stays 1.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            { kind: "stack", label: "group[1]", items: [{ value: "5" }, { value: "7" }, { value: "4", state: "active" }], topLabel: "top" },
            { kind: "hash", label: "freq after", entries: [{ key: "5", value: "1" }, { key: "7", value: "1" }, { key: "4", value: "0", state: "muted" }] },
          ],
        },
        {
          title: "Pops: [5, 7, 5, 4]",
          body:
            "Four pops produced exactly the expected output: 5 (freq 3), 7 (freq 2), 5 (freq 2), 4 (freq 1).\n\nEvery operation touched only the top of one level - O(1) per push and pop, with O(n) memory for the levels.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [{ kind: "answer", label: "returned by the pops", value: "[5, 7, 5, 4]", sub: "matches the expected output · O(1) per operation" }],
        },
      ],
    },
  ],
};
