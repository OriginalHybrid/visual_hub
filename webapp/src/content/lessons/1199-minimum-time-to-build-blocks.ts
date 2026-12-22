import type { Lesson } from "../../lib/types";

export const minimumTimeToBuildBlocks: Lesson = {
  question: 1199,
  statement:
    "You are given `blocks`, where `blocks[i]` is the time one worker needs to build block i, and `split`, the time one worker needs to split a block into two. A split creates a second worker, and with unlimited workers all builds and splits run in parallel. Return the minimum time needed to build every block.",
  example: {
    input: "blocks = [1], split = 2",
    output: "1",
    explanation: "A single block never needs a split - just build it (1). For blocks = [1,2,3], split = 1 the answer is 4.",
  },
  tags: ["Array", "Greedy", "Heap (Priority Queue)", "Dynamic Programming"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force over split trees",
      tagline: "Every schedule is a binary tree of splits - try every way to divide the blocks and keep the cheapest.",
      time: "O(3^n)",
      space: "O(2^n)",
      pseudocode: [
        "solve(group):",
        "    if group has one block: return its time",
        "    best = infinity",
        "    for every split of group into A and B:",
        "        best = min(best, split + max(solve(A), solve(B)))",
        "    return best",
      ],
      code: `from functools import lru_cache

def min_build(blocks, split):
    @lru_cache(None)
    def solve(group):
        if len(group) == 1:
            return group[0]
        best = float("inf")
        for mask in range(1, (1 << len(group)) - 1):
            a = tuple(group[k] for k in range(len(group)) if mask >> k & 1)
            b = tuple(group[k] for k in range(len(group)) if not mask >> k & 1)
            best = min(best, split + max(solve(a), solve(b)))
        return best

    return solve(tuple(sorted(blocks)))`,
      steps: [
        {
          title: "A schedule is a split tree",
          body:
            "Every split creates two workers, so a full schedule is a binary tree: leaves are the blocks, each internal node is one split costing `split`.\n\nA block at depth d finishes at `blocks[i] + d·split`, and the whole job finishes when the slowest leaf does. So we search over all ways to divide the group - starting with `solve({1, 2, 3})` and `split = 1`.",
          pseudoLine: 4,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve({1,2,3})", args: "enumerate every partition", state: "active" }],
            },
            {
              kind: "vars",
              items: [
                { name: "split", value: "1" },
                { name: "blocks", value: "3" },
                { name: "splits needed", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Base case: one block",
          body:
            "With a single block there is nothing to divide: return its build time. That is the whole reason `blocks = [1], split = 2` answers 1 - splitting would only add 2 for no gain.",
          pseudoLine: 2,
          codeLine: 7,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve({1})", args: "one block → return 1", state: "returning" }],
            },
            { kind: "vars", items: [{ name: "solve({1})", value: "1" }, { name: "split", value: "2 (not used)" }] },
          ],
        },
        {
          title: "Try {1} | {2,3}",
          body:
            "First partition: one side is the single block 1, the other is `{2,3}`. That smaller group needs one split and then builds 2 and 3 in parallel: `1 + max(2, 3) = 1 + 3 = 4`.\n\nNow the candidate for the whole group: `1 + max(1, 4) = 5`.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve({1,2,3})", args: "trying {1} | {2,3}", state: "active" },
                { name: "solve({2,3})", args: "1 + max(2, 3) = 4", state: "returning" },
              ],
            },
            { kind: "calc", label: "solve({2,3})", left: "1", op: "+", right: "3", result: "4" },
            { kind: "calc", label: "candidate", left: "1", op: "+", right: "4", result: "5" },
            { kind: "vars", items: [{ name: "best", value: "5", state: "active" }] },
          ],
        },
        {
          title: "Try {2} | {1,3}",
          body:
            "Second partition: `solve({1,3}) = 1 + max(1, 3) = 4`, so the candidate is `1 + max(2, 4) = 5`.\n\nSame total as before - `best` stays 5.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve({1,2,3})", args: "trying {2} | {1,3}", state: "active" },
                { name: "solve({1,3})", args: "1 + max(1, 3) = 4", state: "returning" },
              ],
            },
            { kind: "calc", label: "solve({1,3})", left: "1", op: "+", right: "3", result: "4" },
            { kind: "calc", label: "candidate", left: "1", op: "+", right: "4", result: "5" },
            { kind: "vars", items: [{ name: "best", value: "min(5, 5) = 5", state: "active" }] },
          ],
        },
        {
          title: "Try {3} | {1,2}",
          body:
            "Third partition: `solve({1,2}) = 1 + max(1, 2) = 3`, so the candidate is `1 + max(3, 3) = 4`.\n\nThis one is better, so `best` drops to 4.",
          pseudoLine: 5,
          codeLine: 12,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "solve({1,2,3})", args: "trying {3} | {1,2}", state: "active" },
                { name: "solve({1,2})", args: "1 + max(1, 2) = 3", state: "returning" },
              ],
            },
            { kind: "calc", label: "solve({1,2})", left: "1", op: "+", right: "2", result: "3" },
            { kind: "calc", label: "candidate", left: "1", op: "+", right: "3", result: "4" },
            { kind: "vars", items: [{ name: "best", value: "min(5, 4) = 4", state: "found" }] },
          ],
        },
        {
          title: "Best of 5, 5, 4 → 4",
          body:
            "All partitions have been tried, so `solve({1,2,3})` returns the smallest candidate: 4.\n\nThe memo (`lru_cache`) reuses repeated sub-groups, but the number of subsets still grows exponentially - this only works for small inputs.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "solve({1,2,3})", args: "return 4", state: "done" }],
            },
            { kind: "vars", items: [{ name: "candidates", value: "5, 5, 4" }] },
            { kind: "answer", label: "return", value: "4", sub: "blocks = [1,2,3] · split = 1" },
          ],
        },
      ],
    },
    {
      id: "dp-workers",
      name: "DP on (block, workers)",
      tagline: "Sort biggest first, then at each state choose: build the biggest block now, or spend split to double the workers.",
      time: "O(n²)",
      space: "O(n²)",
      pseudocode: [
        "blocks.sort(reverse=True)                        # biggest first",
        "f(i, workers):",
        "    if i == len(blocks): return 0",
        "    if workers == 0: return infinity",
        "    workers = min(workers, blocks left)",
        "    best = max(blocks[i], f(i + 1, workers - 1))       # build",
        "    if workers < blocks left:",
        "        best = min(best, split + f(i, 2 * workers))    # split",
        "    return best",
        "return f(0, 1)",
      ],
      code: `from functools import lru_cache

def min_build(blocks, split):
    blocks = sorted(blocks, reverse=True)
    n = len(blocks)

    @lru_cache(None)
    def f(i, w):
        if i == n:
            return 0
        if w == 0:
            return float("inf")
        w = min(w, n - i)                       # spare workers are useless
        best = max(blocks[i], f(i + 1, w - 1))  # build the biggest block
        if w < n - i:                          # splitting adds capacity
            best = min(best, split + f(i, 2 * w))
        return best

    return f(0, 1)`,
      steps: [
        {
          title: "Biggest block first",
          body:
            "Sort the blocks descending: `[3, 2, 1]`. When a worker is free, giving it to the largest block can never hurt - swapping a bigger block into an earlier slot only lowers the maximum.\n\n`f(i, w)` = minimum time to finish `blocks[i:]` with `w` workers available right now. The answer will be `f(0, 1)`: every block, one worker at the start.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "blocks (sorted)", values: [3, 2, 1], states: { 0: "active" }, pointers: [{ name: "i", index: 0 }] },
            { kind: "vars", items: [{ name: "workers", value: "1" }, { name: "state", value: "f(0, 1)" }] },
          ],
        },
        {
          title: "Base cases",
          body:
            "No blocks left → nothing to do, return 0. No workers left but blocks remain → impossible, return infinity.\n\nThese two lines stop the recursion.",
          pseudoLine: 3,
          codeLine: 9,
          visual: [
            {
              kind: "frames",
              label: "base cases",
              frames: [
                { name: "f(3, w)", args: "no blocks left → 0", state: "done" },
                { name: "f(i, 0)", args: "no workers → ∞", state: "done" },
              ],
            },
          ],
        },
        {
          title: "f(2,1) = 1, then f(1,2) = 2",
          body:
            "One block, one worker: `f(2,1) = max(1, f(3,0)) = max(1, 0) = 1`.\n\nWith two workers and blocks `[2, 1]`: `f(1,2) = max(2, f(2,1)) = max(2, 1) = 2`. No split is worth it when workers already cover the blocks, so the split branch is skipped.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "max(1, 0)", left: "1", op: "≥", right: "0", result: "True", verdictText: "the block decides: 1" },
            { kind: "calc", label: "max(2, 1)", left: "2", op: "≥", right: "1", result: "True", verdictText: "slower block decides: 2" },
            { kind: "vars", items: [{ name: "f(2, 1)", value: "1" }, { name: "f(1, 2)", value: "2", state: "active" }] },
          ],
        },
        {
          title: "f(1,1): build or split?",
          body:
            "Build the biggest block (2) with the only worker: the rest waits forever, so the build branch is `max(2, f(2,0)) = max(2, ∞) = ∞`.\n\nSplit instead: `split + f(1,2) = 1 + 2 = 3`. The minimum is 3 - splitting is mandatory when workers are scarce.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "split branch", left: "1", op: "+", right: "2", result: "3" },
            { kind: "calc", label: "min(∞, 3)", left: "∞", op: ">", right: "3", result: "True", verdictText: "split wins: 3" },
            { kind: "vars", items: [{ name: "f(1, 1)", value: "3", state: "found" }] },
          ],
        },
        {
          title: "f(0,2): build 3 or split?",
          body:
            "Two workers, blocks `[3, 2, 1]`. Build 3 on one worker while the other handles `[2, 1]`: `max(3, f(1,1)) = max(3, 3) = 3`.\n\nSplit instead: `1 + f(0,4) = 1 + 3 = 4` (4 workers cap at 3 blocks, so `f(0,4) = max(3, f(1,2)) = 3`). The build branch wins: 3.",
          pseudoLine: 6,
          codeLine: 14,
          visual: [
            { kind: "calc", label: "split branch", left: "1", op: "+", right: "3", result: "4" },
            { kind: "calc", label: "min(3, 4)", left: "3", op: "<", right: "4", result: "True", verdictText: "build wins: 3" },
            { kind: "vars", items: [{ name: "f(0, 2)", value: "3", state: "found" }] },
          ],
        },
        {
          title: "f(0,1): split first",
          body:
            "Back at the start with one worker. Building 3 immediately leaves nobody for the rest: `max(3, f(1,0)) = ∞`.\n\nSo split: `split + f(0,2) = 1 + 3 = 4`. That is the answer for `blocks = [1,2,3]`, `split = 1`.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            { kind: "calc", label: "split branch", left: "1", op: "+", right: "3", result: "4" },
            { kind: "calc", label: "min(∞, 4)", left: "∞", op: ">", right: "4", result: "True", verdictText: "split wins: 4" },
            { kind: "vars", items: [{ name: "f(0, 1)", value: "4", state: "found" }] },
          ],
        },
        {
          title: "Return f(0,1) = 4",
          body:
            "The DP fills `n × n` states, each in constant time - `O(n²)`, far better than enumerating every tree.\n\nFor `blocks = [1]` the first state already has `i = n - 1`: `f(0,1) = max(1, 0) = 1`, matching the example.",
          pseudoLine: 10,
          codeLine: 19,
          visual: [
            { kind: "array", label: "blocks (sorted)", values: [3, 2, 1], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "4", sub: "O(n²) time · O(n²) space" },
          ],
        },
      ],
    },
    {
      id: "heap-merge",
      name: "Heap merging",
      tagline: "Always merge the two fastest blocks: a split costs split and the slower subtree decides when it finishes.",
      time: "O(n log n)",
      space: "O(n)",
      pseudocode: [
        "heapify blocks                          # min-heap on build time",
        "while more than one block:",
        "    x = pop fastest",
        "    y = pop next fastest",
        "    push y + split                      # max(x, y) + split",
        "return the last remaining time",
      ],
      code: `import heapq

def min_build(blocks, split):
    heapq.heapify(blocks)
    while len(blocks) > 1:
        heapq.heappop(blocks)              # fastest block is absorbed
        y = heapq.heappop(blocks)          # slower one sets the finish
        heapq.heappush(blocks, y + split)
    return blocks[0]`,
      steps: [
        {
          title: "One block: return it",
          body:
            "With `blocks = [1]` the while loop never runs, so the answer is simply 1 - the same reasoning as the base case, now for free.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "bars", label: "blocks", values: [1], states: { 0: "active" } },
            { kind: "vars", items: [{ name: "split", value: "2" }, { name: "loop", value: "0 merges" }] },
          ],
        },
        {
          title: "Heapify [1,2,3]",
          body:
            "For the richer example `blocks = [1,2,3]`, `split = 1`: put the blocks in a min-heap so the two fastest are always on top.\n\nThe final answer is the time when the last subtree finishes - every merge represents one split that lets both halves run in parallel.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "bars", label: "min-heap", values: [1, 2, 3], states: { 0: "active" }, pointers: [{ name: "min", index: 0 }] },
            { kind: "vars", items: [{ name: "size", value: "3" }] },
          ],
        },
        {
          title: "Pop the two fastest: 1 and 2",
          body:
            "The two smallest build times are 1 and 2. After one split they run in parallel, so their combined subtree finishes at `max(1, 2) + split`.\n\nSince 2 is the slower side it decides: `max(1, 2) = 2`, then `2 + 1 = 3`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "max(1, 2)", left: "2", op: "≥", right: "1", result: "True", verdictText: "the slower block decides" },
            { kind: "calc", label: "merge", left: "2", op: "+", right: "1", result: "3" },
            { kind: "bars", label: "min-heap", values: [1, 2, 3], states: { 0: "muted", 1: "muted", 2: "active" }, pointers: [{ name: "x", index: 0 }, { name: "y", index: 1, tone: "mint" }] },
          ],
        },
        {
          title: "Push 3 → heap [3, 3]",
          body:
            "The merged subtree (time 3) goes back into the heap. Now two subtrees remain, both needing 3.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "bars", label: "min-heap", values: [3, 3], states: { 0: "active", 1: "active" } },
            { kind: "vars", items: [{ name: "size", value: "2" }] },
          ],
        },
        {
          title: "Pop 3 and 3",
          body: "Merge the last two subtrees: `max(3, 3) + split = 3 + 1 = 4`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "max(3, 3)", left: "3", op: "≥", right: "3", result: "True", verdictText: "equal - either decides" },
            { kind: "calc", label: "merge", left: "3", op: "+", right: "1", result: "4" },
            { kind: "bars", label: "min-heap", values: [3, 3], states: { 0: "muted", 1: "muted" } },
          ],
        },
        {
          title: "Push 4 → return 4",
          body:
            "One block remains in the heap: 4. The loop ends and `blocks[0]` is returned.\n\nWhy always merge the two fastest? The deepest leaves of the tree can be the two smallest blocks (swapping a small block deeper never increases the maximum), which is exactly Huffman's argument with merge cost `split`.",
          pseudoLine: 6,
          codeLine: 9,
          note: {
            kind: "tip",
            title: "Why n log n",
            text: "Each of the n - 1 merges does two pops and one push, each O(log n) - no DP table needed.",
          },
          visual: [
            { kind: "bars", label: "min-heap", values: [4], states: { 0: "found" } },
            { kind: "answer", label: "return", value: "4", sub: "blocks = [1,2,3] · split = 1" },
          ],
        },
      ],
    },
  ],
};
