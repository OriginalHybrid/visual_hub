import type { Lesson } from "../../lib/types";

export const minimumAdjacentSwapsToReachTheKthSmallestNumber: Lesson = {
  question: 1850,
  statement:
    "You are given a string `num` representing a large integer and an integer `k`. A **wonderful** integer is any permutation of `num`'s digits that is strictly greater than `num`. Return the minimum number of adjacent digit swaps needed to turn `num` into the k-th smallest wonderful integer.",
  example: {
    input: 'num = "5489355142", k = 4',
    output: "2",
    explanation: 'The 4th smallest wonderful integer is "5489355421": swap indices 7↔8, then 8↔9.',
  },
  tags: ["String", "Two Pointers", "Greedy"],
  approaches: [
    {
      id: "all-permutations",
      name: "All permutations, sorted",
      tagline: "Generate every arrangement, sort, count k rows forward, then bubble each digit into place.",
      time: "O(n! · n)",
      space: "O(n! · n)",
      pseudocode: [
        "perms = sorted(set(permutations(num)))",
        "target = perms[perms.index(tuple(num)) + k]",
        "s = list(num); swaps = 0",
        "for i in range(len(s)):",
        "    j = i",
        "    while s[j] != target[i]: j += 1",
        "    while j > i:",
        "        swap s[j], s[j-1]",
        "        swaps += 1; j -= 1",
        "return swaps",
      ],
      code: `from itertools import permutations

def min_swaps(num, k):
    perms = sorted(set(permutations(num)))
    target = perms[perms.index(tuple(num)) + k]
    s, swaps = list(num), 0
    for i in range(len(s)):
        j = i
        while s[j] != target[i]:
            j += 1
        while j > i:
            s[j], s[j - 1] = s[j - 1], s[j]
            swaps += 1
            j -= 1
    return swaps`,
      steps: [
        {
          title: "List every permutation",
          body:
            "The definition is literal: collect every distinct arrangement of the digits, sort them, then count forward from `num`. With three 5s and two 4s, `\"5489355142\"` has 10!/(3!·2!) = **302,400** distinct permutations.\n\nThe matrix shows the first five sorted rows - the smallest arrangements.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "matrix",
              label: "perms (first rows)",
              rows: [
                ["1", "2", "3", "4", "4", "5", "5", "5", "8", "9"],
                ["1", "2", "3", "4", "4", "5", "5", "5", "9", "8"],
                ["1", "2", "3", "4", "4", "5", "5", "8", "5", "9"],
                ["1", "2", "3", "4", "4", "5", "5", "8", "9", "5"],
                ["1", "2", "3", "4", "4", "5", "5", "9", "5", "8"],
              ],
              caption: "sorted distinct permutations, smallest first",
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "10" },
                { name: "total perms", value: "302400" },
              ],
            },
          ],
        },
        {
          title: "Find num, jump k rows",
          body:
            "`perms.index(tuple(num))` places `num` at rank **198,895** (0-based). The k-th wonderful integer is exactly k rows later: `perms[198895 + 4]`.\n\nThe excerpt is that slice: `num`, then the 1st, 2nd, 3rd and 4th wonderful integers - the 4th is `\"5489355421\"`.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "matrix",
              label: "perms around num",
              rows: [
                ["5", "4", "8", "9", "3", "5", "5", "1", "4", "2"],
                ["5", "4", "8", "9", "3", "5", "5", "2", "1", "4"],
                ["5", "4", "8", "9", "3", "5", "5", "2", "4", "1"],
                ["5", "4", "8", "9", "3", "5", "5", "4", "1", "2"],
                ["5", "4", "8", "9", "3", "5", "5", "4", "2", "1"],
              ],
              states: {
                "4,0": "found", "4,1": "found", "4,2": "found", "4,3": "found", "4,4": "found",
                "4,5": "found", "4,6": "found", "4,7": "found", "4,8": "found", "4,9": "found",
              },
              caption: "top to bottom: num, 1st, 2nd, 3rd, 4th wonderful",
            },
            {
              kind: "vars",
              items: [
                { name: "index(num)", value: "198895" },
                { name: "k", value: "4" },
                { name: "target", value: "5489355421", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Positions 0-6 already match",
          body:
            "Now morph `s = num` into `target` with adjacent swaps only. For each `i`, find `target[i]` in `s` at some `j >= i`, then bubble it left one swap at a time.\n\n`i = 0..6` already agree, so the first real work happens at `i = 7`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["5", "4", "8", "9", "3", "5", "5", "1", "4", "2"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found" },
              pointers: [{ name: "i", index: 7 }],
            },
            { kind: "vars", items: [{ name: "swaps", value: "0" }] },
          ],
        },
        {
          title: "i = 7: scan for a 4",
          body:
            "`target[7] = '4'`, but `s[7] = '1'`. The inner `while` advances `j` until `s[j]` is the needed digit - it stops at `j = 8`, which holds the 4.\n\nNothing has moved yet: this step only locates the digit.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["5", "4", "8", "9", "3", "5", "5", "1", "4", "2"],
              chars: true,
              states: { 7: "active", 8: "compare" },
              pointers: [
                { name: "i", index: 7 },
                { name: "j", index: 8, tone: "mint" },
              ],
              connectors: [{ from: 7, to: 8, label: "need 4", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "swaps", value: "0" }] },
          ],
        },
        {
          title: "Bubble it left → 1 swap",
          body:
            "Swap `s[8]` and `s[7]`: the pair `'1 4'` becomes `'4 1'`. That is one adjacent swap, so `j` drops to 7 and `swaps = 1`.\n\nThe prefix now matches `target` through index 7.",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["5", "4", "8", "9", "3", "5", "5", "4", "1", "2"],
              chars: true,
              states: { 7: "found", 8: "visited" },
              pointers: [{ name: "i", index: 7 }],
            },
            { kind: "vars", items: [{ name: "swaps", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 8: scan for a 2",
          body:
            "`target[8] = '2'` and the 2 sits at `j = 9`, just after the `1`. The same find-and-bubble runs one position further right.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["5", "4", "8", "9", "3", "5", "5", "4", "1", "2"],
              chars: true,
              states: { 8: "active", 9: "compare" },
              pointers: [
                { name: "i", index: 8 },
                { name: "j", index: 9, tone: "mint" },
              ],
              connectors: [{ from: 8, to: 9, label: "need 2", tone: "amber" }],
            },
          ],
        },
        {
          title: "Second swap → target reached",
          body:
            "Swap `s[9]` and `s[8]` and `s` equals `target`: `\"5489355421\"`. `swaps = 2`, and every position now matches, so the outer loop finishes.",
          pseudoLine: 9,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["5", "4", "8", "9", "3", "5", "5", "4", "2", "1"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found", 9: "found" },
              caption: "s == target",
            },
            { kind: "vars", items: [{ name: "swaps", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "Two adjacent swaps is the answer.\n\nIt is correct, but sorting 302,400 permutations is hopeless as `num` grows. The next approach finds the same target directly, with k calls of an O(n) next-permutation routine.",
          pseudoLine: 10,
          codeLine: 15,
          note: {
            kind: "warn",
            title: "Factorial blow-up",
            text: "n! outgrows any exponential: at n = 12 the sorted list can already hold 479 million rows.",
          },
          visual: [{ kind: "answer", label: "return", value: "2", sub: "two adjacent swaps" }],
        },
      ],
    },
    {
      id: "next-permutation-bubble",
      name: "Next permutation × k + bubble",
      tagline: "Walk k steps of next permutation to build the target, then bubble-match num into it.",
      time: "O(k · n + n²)",
      space: "O(n)",
      pseudocode: [
        "target = list(num)",
        "repeat k times:",
        "    i = rightmost index with target[i] < target[i+1]",
        "    j = rightmost index with target[j] > target[i]",
        "    swap target[i], target[j]; reverse target[i+1:]",
        "s = list(num); swaps = 0",
        "for i in range(len(s)):",
        "    j = i",
        "    while s[j] != target[i]: j += 1",
        "    while j > i:",
        "        swap s[j], s[j-1]; swaps += 1; j -= 1",
        "return swaps",
      ],
      code: `def next_permutation(a):
    i = len(a) - 2
    while i >= 0 and a[i] >= a[i + 1]:
        i -= 1
    j = len(a) - 1
    while a[j] <= a[i]:
        j -= 1
    a[i], a[j] = a[j], a[i]
    a[i + 1:] = reversed(a[i + 1:])

def min_swaps(num, k):
    target = list(num)
    for _ in range(k):
        next_permutation(target)
    s, swaps = list(num), 0
    for i in range(len(s)):
        j = i
        while s[j] != target[i]:
            j += 1
        while j > i:
            s[j], s[j - 1] = s[j - 1], s[j]
            swaps += 1
            j -= 1
    return swaps`,
      steps: [
        {
          title: "target starts as num",
          body:
            "Rather than listing all permutations, walk forward exactly k times with the classic **next permutation** routine - O(n) per call, returning the smallest permutation strictly greater than the current one.\n\n`target = list(num)` is the starting point; k = 4 calls will land on the 4th wonderful integer.",
          pseudoLine: 1,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "target",
              values: ["5", "4", "8", "9", "3", "5", "5", "1", "4", "2"],
              chars: true,
            },
            { kind: "vars", items: [{ name: "k", value: "4" }] },
          ],
        },
        {
          title: "Pivot: 1 < 4 at index 7",
          body:
            "Scan from the right for the first ascent. The tail `'4 2'` is descending, so the walk skips the 4 and stops at index 7: `'1' < '4'` → pivot `i = 7`.\n\nEverything right of the pivot is the largest possible tail, so index 7 is the digit that must grow.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "target",
              values: ["5", "4", "8", "9", "3", "5", "5", "1", "4", "2"],
              chars: true,
              states: { 7: "active", 8: "muted", 9: "muted" },
              pointers: [{ name: "i", index: 7 }],
            },
            { kind: "calc", label: "target[i] < target[i+1]", left: "1", op: "<", right: "4", result: "True" },
          ],
        },
        {
          title: "Successor: rightmost digit > 1",
          body:
            "The tail is descending, so the rightmost digit greater than the pivot is also the smallest one that beats it: `j = 9` holds `'2'`.\n\nSwap 1 with 2 and the prefix becomes just barely larger.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "target",
              values: ["5", "4", "8", "9", "3", "5", "5", "1", "4", "2"],
              chars: true,
              states: { 7: "active", 9: "compare" },
              pointers: [
                { name: "i", index: 7 },
                { name: "j", index: 9, tone: "mint" },
              ],
            },
            { kind: "calc", label: "target[j] > target[i]", left: "2", op: ">", right: "1", result: "True" },
          ],
        },
        {
          title: "Swap 1 ↔ 2, reverse the tail",
          body:
            "After the swap the digits read `'...5 2 4 1'`; the tail `'4 1'` is still descending, so reversing it gives the smallest tail: `'1 4'`.\n\nResult: `\"5489355214\"` - the 1st wonderful integer.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "target after 1 call",
              values: ["5", "4", "8", "9", "3", "5", "5", "2", "1", "4"],
              chars: true,
              states: { 7: "found", 9: "visited" },
            },
            { kind: "vars", items: [{ name: "1st wonderful", value: "5489355214", state: "new" }] },
          ],
        },
        {
          title: "Three more calls → the 4th",
          body:
            "Repeat on the new target: `\"5489355241\"` → `\"5489355412\"` → `\"5489355421\"`. That is the 4th wonderful integer, produced with 4 · 10 basic steps instead of 302,400 permutations.\n\nNow count the swaps that turn `num` into this target.",
          pseudoLine: 2,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "target after 4 calls",
              values: ["5", "4", "8", "9", "3", "5", "5", "4", "2", "1"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found", 9: "found" },
            },
            {
              kind: "hash",
              label: "wonderful integers",
              entries: [
                { key: "1st", value: "5489355214" },
                { key: "2nd", value: "5489355241" },
                { key: "3rd", value: "5489355412" },
                { key: "4th", value: "5489355421", state: "found" },
              ],
            },
          ],
        },
        {
          title: "i = 7: scan for a 4",
          body:
            "Swap-counting phase: `s = num`, and at each `i` we look for `target[i]` at the first `j >= i` that matches.\n\nAt `i = 7`, `s[7] = '1'` but `target[7] = '4'` - the 4 is one step right at `j = 8`.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["5", "4", "8", "9", "3", "5", "5", "1", "4", "2"],
              chars: true,
              states: { 7: "active", 8: "compare" },
              pointers: [
                { name: "i", index: 7 },
                { name: "j", index: 8, tone: "mint" },
              ],
              connectors: [{ from: 7, to: 8, label: "need 4", tone: "amber" }],
            },
            { kind: "vars", items: [{ name: "swaps", value: "0" }] },
          ],
        },
        {
          title: "Bubble → 1 swap",
          body:
            "Swap the pair and `j` reaches `i`: `swaps = 1`, `s = \"5489355412\"`.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["5", "4", "8", "9", "3", "5", "5", "4", "1", "2"],
              chars: true,
              states: { 7: "found", 8: "visited" },
            },
            { kind: "vars", items: [{ name: "swaps", value: "1", state: "new" }] },
          ],
        },
        {
          title: "i = 8: scan for a 2",
          body:
            "`target[8] = '2'` sits at `j = 9`. The same find-and-bubble runs once more.",
          pseudoLine: 9,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["5", "4", "8", "9", "3", "5", "5", "4", "1", "2"],
              chars: true,
              states: { 8: "active", 9: "compare" },
              pointers: [
                { name: "i", index: 8 },
                { name: "j", index: 9, tone: "mint" },
              ],
              connectors: [{ from: 8, to: 9, label: "need 2", tone: "amber" }],
            },
          ],
        },
        {
          title: "Bubble → 2 swaps",
          body: "After the swap `s == target` exactly, and `swaps = 2`.",
          pseudoLine: 11,
          codeLine: 21,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["5", "4", "8", "9", "3", "5", "5", "4", "2", "1"],
              chars: true,
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found", 6: "found", 7: "found", 8: "found", 9: "found" },
            },
            { kind: "vars", items: [{ name: "swaps", value: "2", state: "found" }] },
          ],
        },
        {
          title: "Return 2",
          body:
            "Target in O(k · n), swaps in O(n²) - the whole answer in a fraction of the brute force. The last approach shaves the swap counting to O(n log n) as well.",
          pseudoLine: 12,
          codeLine: 24,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(k · n + n²) time · O(n) space" }],
        },
      ],
    },
    {
      id: "next-permutation-fenwick",
      name: "Next permutation × k + Fenwick",
      tagline: "Same target, but count the swaps as inversions of a position mapping - one Fenwick pass.",
      time: "O(k · n + n log n)",
      space: "O(n)",
      pseudocode: [
        "target = list(num)",
        "repeat k times: next_permutation(target)",
        "pos[ch] = target positions of ch, in order",
        "order[i] = next unused position of num[i]",
        "tree = Fenwick tree over positions; swaps = 0",
        "for seen, p in enumerate(order):",
        "    smaller = tree.count(<= p)",
        "    swaps += seen - smaller",
        "    tree.add(p)",
        "return swaps",
      ],
      code: `def next_perm(a):
    i = len(a) - 2
    while i >= 0 and a[i] >= a[i + 1]:
        i -= 1
    j = len(a) - 1
    while a[j] <= a[i]:
        j -= 1
    a[i], a[j] = a[j], a[i]
    a[i + 1:] = reversed(a[i + 1:])

def min_swaps(num, k):
    target = list(num)
    for _ in range(k):
        next_perm(target)
    pos = {}
    for i, ch in enumerate(target):
        pos.setdefault(ch, []).append(i)
    used, order = {}, []
    for ch in num:
        order.append(pos[ch][used.get(ch, 0)])
        used[ch] = used.get(ch, 0) + 1
    tree, swaps = [0] * (len(num) + 1), 0
    for seen, p in enumerate(order):
        i, smaller = p + 1, 0
        while i:
            smaller += tree[i]
            i -= i & -i
        swaps += seen - smaller
        i = p + 1
        while i <= len(num):
            tree[i] += 1
            i += i & -i
    return swaps`,
      steps: [
        {
          title: "Same target, different counting",
          body:
            "The target is still built by k next-permutation calls - that part is already cheap. The expensive leftover is bubbling, which shifts digits one by one: O(n²).\n\nThe trick: each digit's journey is fully determined by where it must end up. Count how many pairs get reordered instead of simulating them.",
          pseudoLine: 2,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "target",
              values: ["5", "4", "8", "9", "3", "5", "5", "4", "2", "1"],
              chars: true,
            },
            { kind: "vars", items: [{ name: "k", value: "4" }, { name: "target", value: "5489355421" }] },
          ],
        },
        {
          title: "pos: where each digit lands",
          body:
            "For every digit, list the indices it occupies in `target`, in increasing order. Repeated digits get several slots - a 5 appears three times, a 4 twice.\n\nWhen source digits are matched left to right, each one takes the next unused slot of its kind; that stable matching minimizes the swaps.",
          pseudoLine: 3,
          codeLine: 17,
          visual: [
            {
              kind: "hash",
              label: "pos[digit] = target indices",
              entries: [
                { key: "1", value: "9" },
                { key: "2", value: "8" },
                { key: "3", value: "4" },
                { key: "4", value: "1, 7", state: "active" },
                { key: "5", value: "0, 5, 6", state: "active" },
                { key: "8", value: "2" },
                { key: "9", value: "3" },
              ],
            },
          ],
        },
        {
          title: "order: source digit → target slot",
          body:
            "Walk `num` and hand each digit the next slot from its list: the first 5 takes 0, the next takes 5, the last takes 6; the 1 takes 9, then the 4 takes 7 and the 2 takes 8.\n\n`order = [0, 1, 2, 3, 4, 5, 6, 9, 7, 8]`. If it were sorted, zero swaps would be needed.",
          pseudoLine: 4,
          codeLine: 20,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [0, 1, 2, 3, 4, 5, 6, 9, 7, 8],
              indexLabels: ["5", "4", "8", "9", "3", "5", "5", "1", "4", "2"],
              caption: "index i: order[i] = target slot of num[i]",
            },
          ],
        },
        {
          title: "p = 9: query(10) = 7",
          body:
            "Sweep `order` left to right with a Fenwick tree counting already-placed slots. After the first seven entries (0..6), the 8th is 9 - no earlier slot is greater, so it adds 0 inversions.\n\n`query(10)` sums `tree[10] + tree[8] = 0 + 7 = 7`, and `seen - smaller = 7 - 7 = 0`.",
          pseudoLine: 7,
          codeLine: 26,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [0, 1, 2, 3, 4, 5, 6, 9, 7, 8],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "active", 8: "muted", 9: "muted" },
              pointers: [{ name: "p", index: 7 }],
            },
            {
              kind: "array",
              label: "Fenwick tree (1-indexed)",
              values: [1, 2, 1, 4, 1, 2, 1, 7, 0, 0],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 7: "compare", 9: "compare" },
              caption: "query(10) = tree[10] + tree[8] = 0 + 7 = 7",
            },
            {
              kind: "vars",
              items: [
                { name: "seen", value: "7" },
                { name: "smaller", value: "7" },
                { name: "swaps", value: "0" },
              ],
            },
          ],
        },
        {
          title: "p = 7: one slot sits after it",
          body:
            "The next entry is 7, but slot 9 was already placed. `query(8) = tree[8] = 7`, so `seen - smaller = 8 - 7 = 1`: exactly one earlier digit must cross it.\n\n`swaps = 1`, then `tree.add(7)` bumps `tree[8]` to 8.",
          pseudoLine: 8,
          codeLine: 28,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [0, 1, 2, 3, 4, 5, 6, 9, 7, 8],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "active", 9: "muted" },
              pointers: [{ name: "p", index: 8 }],
            },
            {
              kind: "array",
              label: "Fenwick tree (1-indexed)",
              values: [1, 2, 1, 4, 1, 2, 1, 7, 0, 1],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 7: "compare" },
              caption: "query(8) = tree[8] = 7",
            },
            {
              kind: "vars",
              items: [
                { name: "seen", value: "8" },
                { name: "smaller", value: "7" },
                { name: "swaps", value: "1", state: "new" },
              ],
            },
          ],
        },
        {
          title: "p = 8: second inversion",
          body:
            "Last entry 8: `query(9) = tree[9] + tree[8] = 0 + 8 = 8`, and `seen - smaller = 9 - 8 = 1`.\n\n`swaps = 2` - the same count as bubbling, but each step cost O(log n).",
          pseudoLine: 8,
          codeLine: 28,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [0, 1, 2, 3, 4, 5, 6, 9, 7, 8],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited", 6: "visited", 7: "visited", 8: "visited", 9: "active" },
              pointers: [{ name: "p", index: 9 }],
            },
            {
              kind: "array",
              label: "Fenwick tree (1-indexed)",
              values: [1, 2, 1, 4, 1, 2, 1, 8, 0, 1],
              indexLabels: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
              states: { 7: "compare", 8: "compare" },
              caption: "query(9) = tree[9] + tree[8] = 0 + 8 = 8",
            },
            {
              kind: "vars",
              items: [
                { name: "seen", value: "9" },
                { name: "smaller", value: "8" },
                { name: "swaps", value: "2", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "Inversions of `order` = minimum adjacent swaps. With the Fenwick tree the count is O(n log n), so the full solution is O(k · n + n log n) time and O(n) space - the best of the three.",
          pseudoLine: 10,
          codeLine: 33,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(k · n + n log n) time · O(n) space" }],
        },
      ],
    },
  ],
};
