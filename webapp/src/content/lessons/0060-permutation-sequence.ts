import type { Lesson } from "../../lib/types";

export const permutationSequence: Lesson = {
  question: 60,
  statement:
    "The set `[1, 2, ..., n]` contains `n!` unique permutations. Given `n` and `k`, return the `k`-th permutation in lexicographic order as a string (counting starts at 1).",
  example: {
    input: "n = 3, k = 3",
    output: '"213"',
    explanation: "The permutations of [1, 2, 3] in order are 123, 132, 213, 231, 312, 321 - the 3rd is 213.",
  },
  tags: ["Math", "Backtracking", "Recursion"],
  approaches: [
    {
      id: "generate-all",
      name: "Generate them all",
      tagline: "List every permutation in order and pick number k. Simple, but there are n! of them.",
      time: "O(n! · n)",
      space: "O(n! · n)",
      pseudocode: [
        "digits = [1, 2, ..., n]",
        "all_perms = sorted(permutations(digits))",
        "target = all_perms[k - 1]      # k is 1-based",
        'return "".join(map(str, target))',
      ],
      code: `from itertools import permutations

def get_permutation(n, k):
    digits = list(range(1, n + 1))
    all_perms = sorted(permutations(digits))
    target = all_perms[k - 1]
    return "".join(map(str, target))`,
      steps: [
        {
          title: "n = 3 → digits 1..3",
          body:
            "Start from the raw material: the digits 1 to n. A permutation is just one ordering of exactly these digits, so the search space is every ordering.\n\nFor the example, n = 3 and k = 3.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "digits", values: [1, 2, 3] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "3" },
                { name: "k", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Count them: 3! = 6",
          body:
            "The number of orderings is n! = n × (n − 1) × ... × 1. Here 3! = 3 × 2 × 1 = 6 - small enough to materialize every permutation.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [{ kind: "calc", label: "count = n!", left: "3 × 2", op: "×", right: "1", result: "6" }],
        },
        {
          title: "Sorted → lexicographic order",
          body:
            "`sorted` puts the tuples in lexicographic order, which is exactly how the problem numbers permutations: index 0 is the smallest (123), index 5 the largest (321).",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "all_perms",
              values: ["123", "132", "213", "231", "312", "321"],
              caption: "6 tuples, smallest first",
            },
          ],
        },
        {
          title: "k = 3 → index 3 − 1 = 2",
          body:
            "The problem counts from 1, Python indexes from 0, so the k-th permutation sits at index `k - 1`: 3 − 1 = 2.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "calc", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "array",
              label: "all_perms",
              values: ["123", "132", "213", "231", "312", "321"],
              states: { 2: "active" },
              pointers: [{ name: "index", index: 2 }],
            },
          ],
        },
        {
          title: "all_perms[2] = (2, 1, 3)",
          body:
            "Index 2 holds the tuple `(2, 1, 3)` - two permutations (123 and 132) came before it.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "all_perms",
              values: ["123", "132", "213", "231", "312", "321"],
              states: { 0: "out", 1: "out", 2: "found" },
              pointers: [{ name: "index", index: 2, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "target", value: "(2, 1, 3)" }] },
          ],
        },
        {
          title: 'Join → "213"',
          body:
            '`"".join(map(str, target))` glues the digits into the final string: "213".\n\nCorrect - but we built all 6 permutations to use one. For n = 9 that is 362,880 tuples; the next approaches avoid the full list.',
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "all_perms",
              values: ["123", "132", "213", "231", "312", "321"],
              states: { 0: "out", 1: "out", 2: "found", 3: "out", 4: "out", 5: "out" },
            },
            { kind: "answer", label: "return", value: '"213"', sub: "3rd of 6 permutations" },
          ],
        },
      ],
    },
    {
      id: "dfs-stop-at-k",
      name: "DFS, stop at k",
      tagline: "Walk the permutations in order but stop the moment the k-th one is finished.",
      time: "O(k · n)",
      space: "O(n)",
      pseudocode: [
        "count = 0",
        "def backtrack(path, used):",
        "    if len(path) == n:                   # a full permutation",
        "        count += 1",
        '        return "".join(path) if count == k else None',
        "    for d in 1..n:",
        "        if used[d]: continue",
        "        used[d] = True; path.append(str(d))",
        "        found = backtrack(path, used)",
        "        path.pop(); used[d] = False",
        "        if found: return found",
        "return backtrack([], [False] * (n + 1))",
      ],
      code: `def get_permutation(n, k):
    count = 0
    def backtrack(path, used):
        nonlocal count
        if len(path) == n:
            count += 1
            return "".join(path) if count == k else None
        for d in range(1, n + 1):
            if used[d]:
                continue
            used[d] = True
            path.append(str(d))
            found = backtrack(path, used)
            path.pop()
            used[d] = False
            if found:
                return found
    return backtrack([], [False] * (n + 1))`,
      steps: [
        {
          title: "count = 0, empty path",
          body:
            "Instead of materializing everything, walk the permutations in lexicographic order with a DFS and count the leaves. The moment `count` reaches `k`, return that path.\n\nInitially: `count = 0`, nothing used, one frame on the call stack.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "1", value: "False" },
                { key: "2", value: "False" },
                { key: "3", value: "False" },
              ],
            },
            { kind: "stack", label: "path", items: [], topLabel: "top" },
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "backtrack([])", args: "path = []", state: "active" }],
            },
          ],
        },
        {
          title: "First leaf: 123 → count = 1",
          body:
            "Taking 1, then 2, then 3 fills the path. `len(path) == 3 == n` hits the base case: `count` becomes 1, and since 1 ≠ k it returns None - the search continues.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "path",
              items: [{ value: "1" }, { value: "2" }, { value: "3" }],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "1", value: "True", state: "found" },
                { key: "2", value: "True", state: "found" },
                { key: "3", value: "True", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack([1, 2, 3])", args: "leaf → returning None", state: "returning" },
                { name: "backtrack([1, 2])", args: "", state: "waiting" },
                { name: "backtrack([1])", args: "", state: "waiting" },
                { name: "backtrack([])", args: "", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "1" }] },
          ],
        },
        {
          title: "Second leaf: 132 → count = 2",
          body:
            "The unwinding frees 3 and 2, and the next choices 1 → 3 → 2 produce the second permutation. `count = 2`, still not k = 3.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "path",
              items: [{ value: "1" }, { value: "3" }, { value: "2" }],
              topLabel: "top",
            },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "1", value: "True", state: "found" },
                { key: "2", value: "True", state: "found" },
                { key: "3", value: "True", state: "found" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack([1, 3, 2])", args: "leaf → returning None", state: "returning" },
                { name: "backtrack([1, 3])", args: "", state: "waiting" },
                { name: "backtrack([1])", args: "", state: "waiting" },
                { name: "backtrack([])", args: "", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "2" }] },
          ],
        },
        {
          title: "Each first digit owns 2! = 2",
          body:
            "Both finished permutations start with 1, and there are exactly `(n − 1)! = 2! = 2` of them. So the 3rd permutation must start with 2, and the root loop moves on to d = 2.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "calc",
              label: "permutations per first digit = (n − 1)!",
              left: "2",
              op: "×",
              right: "1",
              result: "2",
            },
            {
              kind: "array",
              label: "digits",
              values: [1, 2, 3],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "d", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "count", value: "2" },
                { name: "path", value: "[]" },
              ],
            },
          ],
        },
        {
          title: "Descend into 2: path = [2]",
          body:
            "`used[2] = True` and 2 is pushed on the path. Inside this branch the DFS will complete 2 more permutations: 213 and 231.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "stack", label: "path", items: [{ value: "2" }], topLabel: "top" },
            {
              kind: "hash",
              label: "used",
              entries: [
                { key: "1", value: "False", state: "muted" },
                { key: "2", value: "True", state: "active" },
                { key: "3", value: "False", state: "muted" },
              ],
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack([2])", args: "path = [2]", state: "active" },
                { name: "backtrack([])", args: "", state: "waiting" },
              ],
            },
          ],
        },
        {
          title: "Third leaf: 213 → count = 3 = k",
          body:
            'The branch 2 → 1 → 3 completes the 3rd permutation. `count` becomes 3, which equals k, so the base case returns "213" instead of None.',
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "stack",
              label: "path",
              items: [{ value: "2" }, { value: "1" }, { value: "3" }],
              topLabel: "top",
            },
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "backtrack([2, 1, 3])", args: 'leaf → returning "213"', state: "returning" },
                { name: "backtrack([2, 1])", args: "", state: "waiting" },
                { name: "backtrack([2])", args: "", state: "waiting" },
                { name: "backtrack([])", args: "", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "count", value: "3", state: "found" }] },
          ],
        },
        {
          title: "The found value bubbles up",
          body:
            'Every parent frame checks `if found: return found` and passes "213" straight up - no further branch is explored.\n\nThe work is O(k · n): k leaves, each requiring depth n. But k can be n!, so the worst case is still O(n · n!). The factorial approach jumps over whole blocks instead of counting leaves one by one.',
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [{ name: "backtrack([])", args: 'returning "213"', state: "returning" }],
            },
            { kind: "answer", label: "return", value: '"213"', sub: "3rd permutation · O(k · n) time, O(n) space" },
          ],
        },
      ],
    },
    {
      id: "factoradic",
      name: "Factorial number system",
      tagline: "Read k in factorial base: each digit picks one digit out of the remaining pool.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "digits = [1, 2, ..., n]",
        "k -= 1                              # 0-based rank",
        "result = []",
        "for remaining in n down to 1:",
        "    block = (remaining - 1)!         # permutations per digit",
        "    index = k // block",
        "    k = k % block",
        "    result.append(digits.pop(index))",
        'return "".join(result)',
      ],
      code: `import math

def get_permutation(n, k):
    digits = [str(i) for i in range(1, n + 1)]
    k -= 1
    result = []
    for remaining in range(n, 0, -1):
        block = math.factorial(remaining - 1)
        index = k // block
        k %= block
        result.append(digits.pop(index))
    return "".join(result)`,
      steps: [
        {
          title: "0-based rank: k = 3 − 1 = 2",
          body:
            "The rank counts how many permutations come before the target. With 1-based k there are exactly `k − 1` of them: 3 − 1 = 2.\n\nThe pool of digits is still full, and the result is empty.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "digits", values: ["1", "2", "3"] },
            { kind: "calc", label: "rank = k − 1", left: "3", op: "−", right: "1", result: "2" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "result", value: '""' },
              ],
            },
          ],
        },
        {
          title: "remaining = 3 · block = 2! = 2",
          body:
            "Fix the first digit. The other 2 digits can be arranged in `(3 − 1)! = 2! = 2 × 1 = 2` ways, so every candidate first digit owns a block of 2 consecutive permutations.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "remaining − 1", left: "3", op: "−", right: "1", result: "2" },
            { kind: "calc", label: "block = 2!", left: "2!", op: "=", right: "2 × 1", result: "2" },
            { kind: "vars", items: [{ name: "remaining", value: "3" }, { name: "k", value: "2" }] },
          ],
        },
        {
          title: "index = 2 // 2 = 1",
          body:
            "How many whole blocks fit in k = 2? `2 // 2 = 1`, so the first digit is at pool index 1 - block 0 (everything starting with 1) is skipped.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "index = k // block", left: "2", op: "//", right: "2", result: "1" },
            {
              kind: "array",
              label: "digits",
              values: ["1", "2", "3"],
              states: { 0: "out", 1: "active" },
              pointers: [{ name: "index", index: 1 }],
            },
          ],
        },
        {
          title: "k = 2 % 2 = 0",
          body:
            "The offset inside the chosen block is the remainder: `k % block = 2 % 2 = 0` - the target is the very first permutation of block 1.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "k = k % block", left: "2", op: "%", right: "2", result: "0" },
            { kind: "vars", items: [{ name: "k", value: "0", state: "found" }] },
          ],
        },
        {
          title: "Take digits[1] = 2",
          body:
            "Pop index 1: the first digit is 2 and the pool shrinks to [1, 3]. Both permutations starting with 1 are now behind us.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "array", label: "digits", values: ["1", "3"], states: { 0: "muted", 1: "muted" } },
            { kind: "array", label: "result", values: ["2"], states: { 0: "found" } },
          ],
        },
        {
          title: "Next: block = 1! = 1, index = 0",
          body:
            "With 2 digits left, `block = 1! = 1` permutation per digit, and `index = 0 // 1 = 0` - take the first digit still available.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            { kind: "calc", label: "block = 1!", left: "1!", op: "=", right: "1", result: "1" },
            { kind: "calc", label: "index = k // block", left: "0", op: "//", right: "1", result: "0" },
            {
              kind: "array",
              label: "digits",
              values: ["1", "3"],
              states: { 0: "active" },
              pointers: [{ name: "index", index: 0 }],
            },
          ],
        },
        {
          title: "k = 0 % 1 = 0",
          body:
            "The remainder stays 0 - with a single permutation per block there is no offset to carry.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            { kind: "calc", label: "k = k % block", left: "0", op: "%", right: "1", result: "0" },
            { kind: "vars", items: [{ name: "k", value: "0" }] },
          ],
        },
        {
          title: "Take 1 → result 21",
          body:
            "Pop index 0: digit 1. The pool shrinks to [3] and the result grows to 21.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "array", label: "digits", values: ["3"] },
            { kind: "array", label: "result", values: ["2", "1"], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Last digit: block = 0! = 1 → 3",
          body:
            "The final position has `0! = 1` block and index `0 // 1 = 0`: the only digit left is 3, so it must be taken.",
          pseudoLine: 8,
          codeLine: 11,
          visual: [
            { kind: "calc", label: "block = 0!", left: "0!", op: "=", right: "1", result: "1" },
            { kind: "array", label: "digits", values: ["3"], states: { 0: "out" } },
            { kind: "array", label: "result", values: ["2", "1", "3"], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: 'Return "213"',
          body:
            'The loop has consumed every digit, so joining the result gives "213" - the 3rd permutation, found without generating any of the others.\n\nEach pop shifts the rest of the list, which is O(n) per digit: O(n²) total. With a Fenwick tree (order-statistic tree) the indexed pop becomes O(log n), for O(n log n).',
          pseudoLine: 9,
          codeLine: 12,
          visual: [
            { kind: "array", label: "result", values: ["2", "1", "3"], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: '"213"', sub: "O(n²) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
