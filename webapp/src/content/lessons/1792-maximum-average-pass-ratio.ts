import type { Lesson } from "../../lib/types";

export const maximumAveragePassRatio: Lesson = {
  question: 1792,
  statement:
    "There are `n` classes, where `classes[i] = [passi, totali]` means `passi` of the `totali` students pass. You are given `extraStudents` extra students who are guaranteed to pass, and each must be assigned to exactly one class. Return the maximum possible average pass ratio - the mean of `pass / total` over all classes.",
  example: {
    input: "classes = [[1, 2], [3, 5], [2, 2]], extraStudents = 2",
    output: "0.78333",
    explanation: "Give both students to class 0: the ratios become 3/4, 3/5 and 2/2, which average to 0.78333.",
  },
  tags: ["Array", "Greedy", "Heap (Priority Queue)"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force",
      tagline: "Try every possible split of the extra students and keep the best average.",
      time: "O(n^m · n)",
      space: "O(n)",
      pseudocode: [
        "best = 0",
        "def dfs(i, left, ratios):",
        "    if i == len(classes) - 1:      # last class takes the rest",
        "        a, b = classes[i]",
        "        r = ratios + [(a + left) / (b + left)]",
        "        best = max(best, sum(r) / len(r))",
        "        return",
        "    a, b = classes[i]",
        "    for add in range(left + 1):",
        "        dfs(i + 1, left - add, ratios + [(a + add) / (b + add)])",
        "dfs(0, extra_students, [])",
        "return best",
      ],
      code: `def max_average_ratio(classes, extra_students):
    best = 0.0
    def dfs(i, left, ratios):
        nonlocal best
        if i == len(classes) - 1:
            a, b = classes[i]
            r = ratios + [(a + left) / (b + left)]
            best = max(best, sum(r) / len(r))
            return
        a, b = classes[i]
        for add in range(left + 1):
            dfs(i + 1, left - add, ratios + [(a + add) / (b + add)])
    dfs(0, extra_students, [])
    return best`,
      steps: [
        {
          title: "Try every distribution",
          body:
            "Each student must go somewhere, so the literal solution tries **all** distributions. For 3 classes and 2 students that is `C(2 + 3 - 1, 2) = 6` possibilities.\n\n`dfs` walks class by class (`i`), carrying how many students are left (`left`) and the ratios chosen so far. The last class simply takes whatever remains.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "matrix",
              label: "classes",
              rows: [
                [1, 2],
                [3, 5],
                [2, 2],
              ],
              caption: "each row is [pass, total]",
            },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0" },
                { name: "students left", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Class 0 keeps 0 → 0.5",
          body:
            "At class 0 try `add = 0`: its ratio is `1 / 2 = 0.5`. Recurse with one class done and both students still available.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "classes",
              rows: [
                [1, 2],
                [3, 5],
                [2, 2],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            { kind: "calc", label: "class 0", left: "1", op: "/", right: "2", result: "0.5" },
            {
              kind: "vars",
              items: [
                { name: "ratios", value: "[0.5]" },
                { name: "left", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Class 1 keeps 0 → 0.6",
          body:
            "At class 1 also try `add = 0`: `3 / 5 = 0.6`. The ratios list grows to `[0.5, 0.6]`.",
          pseudoLine: 10,
          codeLine: 12,
          visual: [
            {
              kind: "matrix",
              label: "classes",
              rows: [
                [1, 2],
                [3, 5],
                [2, 2],
              ],
              states: { "0,0": "visited", "0,1": "visited", "1,0": "active", "1,1": "active" },
            },
            { kind: "calc", label: "class 1", left: "3", op: "/", right: "5", result: "0.6" },
            {
              kind: "vars",
              items: [
                { name: "ratios", value: "[0.5, 0.6]" },
                { name: "left", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Last class takes both → 1.0",
          body:
            "Class 2 is the last one, so the 2 remaining students are forced onto it: `(2 + 2) / (2 + 2) = 4 / 4 = 1.0`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "matrix",
              label: "classes",
              rows: [
                [1, 2],
                [3, 5],
                [2, 2],
              ],
              states: {
                "0,0": "visited",
                "0,1": "visited",
                "1,0": "visited",
                "1,1": "visited",
                "2,0": "active",
                "2,1": "active",
              },
            },
            { kind: "calc", label: "class 2", left: "2 + 2", op: "/", right: "2 + 2", result: "1.0" },
            {
              kind: "vars",
              items: [{ name: "ratios", value: "[0.5, 0.6, 1.0]" }],
            },
          ],
        },
        {
          title: "Leaf average: 2.1 / 3 = 0.7",
          body:
            "A complete distribution is scored by the average ratio: `(0.5 + 0.6 + 1.0) / 3 = 2.1 / 3 = 0.7`. That beats the initial `best = 0`, so `best` becomes 0.7.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", left: "2.1", op: "/", right: "3", result: "0.7" },
            {
              kind: "vars",
              items: [
                { name: "best", value: "0.7", state: "new" },
                { name: "distribution", value: "(0, 0, 2)" },
              ],
            },
          ],
        },
        {
          title: "All six distributions",
          body:
            "Backtracking visits every remaining split. Each row is a full distribution with its ratios and average - the best is `(2, 0, 0)`, giving both students to class 0.",
          pseudoLine: 9,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "all distributions",
              rows: [
                ["adds", "ratios", "average"],
                ["(0,0,2)", "0.5 + 0.6 + 1.0", "0.7000"],
                ["(0,1,1)", "0.5 + 0.6667 + 1.0", "0.7222"],
                ["(0,2,0)", "0.5 + 0.7143 + 1.0", "0.7381"],
                ["(1,0,1)", "0.6667 + 0.6 + 1.0", "0.7556"],
                ["(1,1,0)", "0.6667 + 0.6667 + 1.0", "0.7778"],
                ["(2,0,0)", "0.75 + 0.6 + 1.0", "0.7833"],
              ],
              states: {
                "0,0": "muted",
                "0,1": "muted",
                "0,2": "muted",
                "1,2": "visited",
                "6,2": "found",
              },
            },
          ],
        },
        {
          title: "Return 0.78333",
          body:
            "The best distribution scores 0.78333.\n\nBrute force is correct but hopeless at scale: with 100 classes and 100 students the number of splits is astronomical. Greedy will fix that.",
          pseudoLine: 12,
          codeLine: 14,
          visual: [{ kind: "answer", label: "return", value: "0.78333", sub: "best distribution: (2, 0, 0)" }],
        },
      ],
    },
    {
      id: "greedy-scan",
      name: "Greedy + linear scan",
      tagline: "Give each student to the class that gains the most, rescanning every time.",
      time: "O(m · n)",
      space: "O(n)",
      pseudocode: [
        "repeat extra_students times:",
        "    best_i, best_gain = 0, -1",
        "    for i, (a, b) in enumerate(classes):",
        "        gain = (a + 1) / (b + 1) - a / b",
        "        if gain > best_gain:",
        "            best_i, best_gain = i, gain",
        "    classes[best_i] += 1 pass and 1 total",
        "return mean(a / b for a, b in classes)",
      ],
      code: `def max_average_ratio(classes, extra_students):
    classes = [list(c) for c in classes]
    for _ in range(extra_students):
        best_i, best_gain = 0, -1.0
        for i, (a, b) in enumerate(classes):
            gain = (a + 1) / (b + 1) - a / b
            if gain > best_gain:
                best_i, best_gain = i, gain
        classes[best_i][0] += 1
        classes[best_i][1] += 1
    return sum(a / b for a, b in classes) / len(classes)`,
      steps: [
        {
          title: "The average is just a sum",
          body:
            "The average ratio is `(sum of a / b) / n`, so improving one class always improves the average. Maximizing the average is the same as maximizing the sum of ratios.\n\nStart from the given classes: 0.5, 0.6, 1.0 → average 0.7.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            {
              kind: "matrix",
              label: "classes",
              rows: [
                [1, 2],
                [3, 5],
                [2, 2],
              ],
            },
            { kind: "calc", label: "current average", left: "2.1", op: "/", right: "3", result: "0.7" },
          ],
        },
        {
          title: "Gain of one student per class",
          body:
            "Giving a student to class `(a, b)` changes its ratio from `a / b` to `(a + 1) / (b + 1)`. The difference is the **gain**:\n\nclass 0: 0.6667 − 0.5 = 0.1667 · class 1: 0.6667 − 0.6 = 0.0667 · class 2: 1.0 − 1.0 = 0",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "gain[0]", value: "2/3 − 1/2 = 0.1667" },
                { name: "gain[1]", value: "4/6 − 3/5 = 0.0667" },
                { name: "gain[2]", value: "3/3 − 2/2 = 0.0000" },
              ],
            },
          ],
        },
        {
          title: "Class 0 wins → assign",
          body:
            "`0.1667 > 0.0667 > 0`, so `best_i = 0`. Class 0 becomes `[2, 3]`.\n\nWhy is the biggest gain always safe? As a class receives students its gain only shrinks, so taking the current maximum never wastes a student.",
          pseudoLine: 6,
          codeLine: 8,
          note: {
            kind: "tip",
            title: "Greedy works here",
            text: "Each class's gain is non-increasing, so the best current choice is part of an optimal assignment.",
          },
          visual: [
            {
              kind: "matrix",
              label: "classes",
              rows: [
                [2, 3],
                [3, 5],
                [2, 2],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "best_i", value: "0", state: "found" },
                { name: "best_gain", value: "0.1667", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Recompute: class 0 drops to 0.0833",
          body:
            "After the update class 0 is `(2, 3)`, so its gain is `3/4 − 2/3 = 0.0833`. Class 1 is unchanged at 0.0667 and class 2 at 0.\n\nRecomputing after every assignment is exactly why the scan sits inside the outer loop.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "matrix",
              label: "classes",
              rows: [
                [2, 3],
                [3, 5],
                [2, 2],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            { kind: "calc", label: "new gain of class 0", left: "3/4", op: "−", right: "2/3", result: "0.0833" },
            {
              kind: "vars",
              items: [
                { name: "gain[1]", value: "0.0667" },
                { name: "gain[2]", value: "0.0000" },
              ],
            },
          ],
        },
        {
          title: "Second student → class 0 again",
          body:
            "`0.0833` is still the largest gain, so class 0 receives the second student too: `[2, 3] → [3, 4]`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "matrix",
              label: "classes",
              rows: [
                [3, 4],
                [3, 5],
                [2, 2],
              ],
              states: { "0,0": "active", "0,1": "active" },
            },
            {
              kind: "vars",
              items: [
                { name: "best_i", value: "0", state: "found" },
                { name: "students left", value: "0" },
              ],
            },
          ],
        },
        {
          title: "Final ratios sum to 2.35",
          body:
            "The final classes are `[3, 4]`, `[3, 5]` and `[2, 2]` → ratios 0.75, 0.6, 1.0. Their sum is `0.75 + 0.6 + 1.0 = 2.35`.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            {
              kind: "matrix",
              label: "classes",
              rows: [
                [3, 4],
                [3, 5],
                [2, 2],
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "3/4", value: "0.75" },
                { name: "3/5", value: "0.60" },
                { name: "2/2", value: "1.00" },
                { name: "sum", value: "2.35", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Average: 2.35 / 3 = 0.78333",
          body:
            "Divide by the number of classes: `2.35 / 3 = 0.78333` - the same optimum brute force found, but reached greedily.\n\nCost: for each of `m` students we scan all `n` classes, O(m · n). The heap makes each pick O(log n).",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "2.35", op: "/", right: "3", result: "0.78333" },
            { kind: "answer", label: "return", value: "0.78333", sub: "O(m · n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "max-heap",
      name: "Max-heap of gains",
      tagline: "Keep every class in a heap keyed by −gain so the best class is always on top.",
      time: "O((n + m) log n)",
      space: "O(n)",
      pseudocode: [
        "import heapq",
        "def solve(classes, extra):",
        "    gain(a, b) = (a + 1) / (b + 1) - a / b",
        "    heap = [(-gain(a, b), a, b) for each class]",
        "    heapq.heapify(heap)",
        "    repeat extra times:",
        "        _, a, b = heapq.heappop(heap)",
        "        a, b = a + 1, b + 1",
        "        heapq.heappush(heap, (-gain(a, b), a, b))",
        "    return mean(a / b)",
      ],
      code: `import heapq
def max_average_ratio(classes, extra_students):
    def gain(a, b):
        return (a + 1) / (b + 1) - a / b
    heap = [(-gain(a, b), a, b) for a, b in classes]
    heapq.heapify(heap)
    for _ in range(extra_students):
        _, a, b = heapq.heappop(heap)
        a, b = a + 1, b + 1
        heapq.heappush(heap, (-gain(a, b), a, b))
    return sum(a / b for _, a, b in heap) / len(heap)`,
      steps: [
        {
          title: "Score every class by gain",
          body:
            "Same gain as before: `(a + 1) / (b + 1) - a / b`.\n\nFor our classes: class 0 → 0.1667, class 1 → 0.0667, class 2 → 0.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "gain(1, 2)", value: "0.1667" },
                { name: "gain(3, 5)", value: "0.0667" },
                { name: "gain(2, 2)", value: "0.0000" },
              ],
            },
          ],
        },
        {
          title: "Build the heap with −gain",
          body:
            "Python's `heapq` is a **min**-heap, so store `-gain`: the class with the largest gain gets the smallest (most negative) key and rises to the top.\n\nEach entry is `(-gain, a, b)`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "heap (array form)",
              values: ["−0.1667", "−0.0667", "0.0000"],
              indexLabels: ["1/2", "3/5", "2/2"],
              states: { 0: "active" },
              pointers: [{ name: "top", index: 0 }],
              caption: "index 0 is the top of the heap",
            },
          ],
        },
        {
          title: "Heapify in O(n)",
          body:
            "`heapq.heapify` rearranges the list in place into a valid heap. Here it is already ordered, so the array does not change - but the guarantee now holds: the top is always the class with the best gain.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "heap (array form)",
              values: ["−0.1667", "−0.0667", "0.0000"],
              indexLabels: ["1/2", "3/5", "2/2"],
              states: { 0: "active" },
              pointers: [{ name: "top", index: 0 }],
            },
          ],
        },
        {
          title: "Student 1: pop the top",
          body:
            "`heappop` removes and returns `(-0.1667, 1, 2)` - class 0, the largest gain. The remaining heap is `[(-0.0667, 3, 5), (0.0, 2, 2)]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "heap (array form)",
              values: ["−0.0667", "0.0000"],
              indexLabels: ["3/5", "2/2"],
              states: { 0: "active" },
              pointers: [{ name: "top", index: 0 }],
            },
            {
              kind: "vars",
              items: [{ name: "popped", value: "class 0 · (1, 2)" }],
            },
          ],
        },
        {
          title: "Assign and push the new gain",
          body:
            "Give the student to class 0: `(1, 2) → (2, 3)`. Its new gain is `3/4 − 2/3 = 0.0833`, pushed as `(-0.0833, 2, 3)`.\n\nThe heap sifts it up: `[(-0.0833, 2, 3), (0.0, 2, 2), (-0.0667, 3, 5)]`.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "heap (array form)",
              values: ["−0.0833", "0.0000", "−0.0667"],
              indexLabels: ["2/3", "2/2", "3/5"],
              states: { 0: "active" },
              pointers: [{ name: "top", index: 0 }],
            },
            { kind: "calc", label: "new gain of class 0", left: "3/4", op: "−", right: "2/3", result: "0.0833" },
          ],
        },
        {
          title: "Student 2: pop again",
          body:
            "The top is `(-0.0833, 2, 3)` - still class 0, because 0.0833 > 0.0667. Pop it; the heap becomes `[(-0.0667, 3, 5), (0.0, 2, 2)]`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "heap (array form)",
              values: ["−0.0667", "0.0000"],
              indexLabels: ["3/5", "2/2"],
              states: { 0: "active" },
              pointers: [{ name: "top", index: 0 }],
            },
            {
              kind: "vars",
              items: [{ name: "popped", value: "class 0 · (2, 3)" }],
            },
          ],
        },
        {
          title: "Assign and push: class 0 → (3, 4)",
          body:
            "`(2, 3) → (3, 4)`, new gain `4/5 − 3/4 = 0.05`, so push `(-0.05, 3, 4)`. The heap is now `[(-0.0667, 3, 5), (-0.05, 3, 4), (0.0, 2, 2)]`: class 1 would be next.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "heap (array form)",
              values: ["−0.0667", "−0.0500", "0.0000"],
              indexLabels: ["3/5", "3/4", "2/2"],
              states: { 0: "active" },
              pointers: [{ name: "top", index: 0 }],
            },
            { kind: "calc", label: "new gain of class 0", left: "4/5", op: "−", right: "3/4", result: "0.05" },
          ],
        },
        {
          title: "Average: 2.35 / 3 = 0.78333",
          body:
            "Read the final pairs out of the heap: `(3, 5)`, `(3, 4)`, `(2, 2)` → 0.6 + 0.75 + 1.0 = 2.35. Average: `2.35 / 3 = 0.78333`.\n\nEach student costs one pop and one push: O((n + m) log n) in total.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "2.35", op: "/", right: "3", result: "0.78333" },
            { kind: "answer", label: "return", value: "0.78333", sub: "O((n + m) log n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
