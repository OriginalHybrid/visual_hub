import type { Lesson } from "../../lib/types";

export const findPermutation: Lesson = {
  question: 484,
  statement:
    "A permutation of `1..n` can be encoded as a string `s` of length `n - 1`: `s[i] = 'I'` when `perm[i] < perm[i+1]` and `s[i] = 'D'` when `perm[i] > perm[i+1]`. Given `s`, return the lexicographically smallest permutation that encodes to it.",
  example: {
    input: 's = "DI"',
    output: "[2, 1, 3]",
    explanation: "2 > 1 matches D and 1 < 3 matches I - and no lexicographically smaller permutation does.",
  },
  tags: ["Array", "Greedy", "Stack"],
  approaches: [
    {
      id: "try-every-permutation",
      name: "Try every permutation",
      tagline: "Generate candidates in lexicographic order and return the first one that matches s.",
      time: "O(n! · n)",
      space: "O(n)",
      pseudocode: [
        "for perm in permutations(1 .. len(s)+1):   # lexicographic order",
        "    ok = True",
        "    for i in 0 .. len(s)-1:",
        "        want_up = (s[i] == 'I')",
        "        if (perm[i] < perm[i+1]) != want_up: ok = False",
        "    if ok: return list(perm)",
      ],
      code: `from itertools import permutations

def find_permutation(s):
    for perm in permutations(range(1, len(s) + 2)):
        if all((perm[i] < perm[i + 1]) == (s[i] == 'I') for i in range(len(s))):
            return list(perm)`,
      steps: [
        {
          title: "Enumerate permutations in lex order",
          body:
            '`itertools.permutations` over a sorted range yields candidates in lexicographic order: `(1,2,3)`, `(1,3,2)`, `(2,1,3)`, ... The first candidate that matches `s` is automatically the lexicographically smallest.\n\nFor `s = "DI"` there are `3! = 6` candidates in total.',
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            { kind: "array", label: "candidate 1", values: [1, 2, 3], pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "s", chars: true, values: ["D", "I"] },
            { kind: "vars", items: [{ name: "checked", value: "0 / 6" }] },
          ],
        },
        {
          title: "(1,2,3): 2 − 1 = 1 → looks like I",
          body:
            "Check the first pair: `perm[1] - perm[0] = 2 - 1 = 1`. A positive difference means the pair increases, so it would encode as `I`.\n\nBut `s[0] = 'D'` needs a decreasing pair, so this candidate is rejected.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candidate 1",
              values: [1, 2, 3],
              states: { 0: "compare", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 1, label: "2 − 1", tone: "amber" }],
            },
            { kind: "array", label: "s", chars: true, values: ["D", "I"], states: { 0: "active" } },
            {
              kind: "calc",
              left: "2",
              op: "−",
              right: "1",
              result: "1",
              verdict: "too-big",
              verdictText: "1 > 0 → I, but s[0] = D",
            },
          ],
        },
        {
          title: "(1,3,2): 3 − 1 = 2 → still I",
          body:
            "The next candidate keeps 1 in front: `3 - 1 = 2`, again positive - again `I` where `D` is required.\n\nTwo candidates rejected. The next one in lex order is `(2,1,3)`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candidate 2",
              values: [1, 3, 2],
              states: { 0: "compare", 1: "compare" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 1, label: "3 − 1", tone: "amber" }],
            },
            { kind: "array", label: "s", chars: true, values: ["D", "I"], states: { 0: "active" } },
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "1",
              result: "2",
              verdict: "too-big",
              verdictText: "2 > 0 → I, but s[0] = D",
            },
          ],
        },
        {
          title: "(2,1,3): 1 − 2 = −1 → D",
          body:
            "Now `perm[1] - perm[0] = 1 - 2 = -1`, which is negative - a decreasing pair, exactly what `s[0] = 'D'` asks for.\n\nThe first pair matches, so the check moves to `i = 1`.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candidate 3",
              values: [2, 1, 3],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "i", index: 0 }],
              connectors: [{ from: 0, to: 1, label: "1 − 2", tone: "mint" }],
            },
            { kind: "array", label: "s", chars: true, values: ["D", "I"], states: { 0: "active" } },
            {
              kind: "calc",
              left: "1",
              op: "−",
              right: "2",
              result: "−1",
              verdict: "match",
              verdictText: "−1 < 0 → D, matches s[0]",
            },
          ],
        },
        {
          title: "i = 1: 3 − 1 = 2 → I",
          body:
            "Second pair: `3 - 1 = 2`, positive → `I`, and `s[1] = 'I'` - it matches too.\n\nEvery pair of `(2,1,3)` passes, so the `all(...)` check is true.",
          pseudoLine: 5,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "candidate 3",
              values: [2, 1, 3],
              states: { 0: "found", 1: "found", 2: "compare" },
              pointers: [{ name: "i", index: 1 }],
              connectors: [{ from: 1, to: 2, label: "3 − 1", tone: "mint" }],
            },
            { kind: "array", label: "s", chars: true, values: ["D", "I"], states: { 1: "active" } },
            {
              kind: "calc",
              left: "3",
              op: "−",
              right: "1",
              result: "2",
              verdict: "match",
              verdictText: "2 > 0 → I, matches s[1]",
            },
          ],
        },
        {
          title: "Return [2,1,3]",
          body:
            "The candidate is returned: `[2, 1, 3]`. Because candidates were generated in lex order, the first match is guaranteed to be the lexicographically smallest - no comparison between valid candidates is needed.\n\nStill, generating up to n! permutations is hopeless for n beyond ~10, which motivates the greedy solutions.",
          pseudoLine: 6,
          codeLine: 6,
          note: {
            kind: "warn",
            title: "The cost of trying everything",
            text: "n! grows brutally: n = 10 already gives 3.6 million candidates, n = 15 gives 1.3 trillion. The greedy approaches below get O(n).",
          },
          visual: [
            { kind: "array", label: "candidate 3", values: [2, 1, 3], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "[2, 1, 3]", sub: "first match in lexicographic order" },
          ],
        },
      ],
    },
    {
      id: "stack-greedy",
      name: "Greedy with a stack",
      tagline: "Push consecutive numbers and flush the stack whenever an I appears - each D-run comes out reversed.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "stack, res = [], []",
        "for i in 0 .. len(s):",
        "    stack.append(i + 1)",
        "    if i == len(s) or s[i] == 'I':",
        "        while stack:",
        "            res.append(stack.pop())",
        "return res",
      ],
      code: `def find_permutation(s):
    stack, res = [], []
    for i in range(len(s) + 1):
        stack.append(i + 1)
        if i == len(s) or s[i] == 'I':
            while stack:
                res.append(stack.pop())
    return res`,
      steps: [
        {
          title: "i = 0: push 1, s[0] is D",
          body:
            "The idea: push consecutive numbers, and flush only when an `I` (or the end) appears. A run of `D`s then leaves the stack in decreasing order - exactly what that run needs.\n\n`i = 0` pushes 1. `s[0] = 'D'` is not `I`, so nothing is popped yet.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["D", "I"], states: { 0: "active" } },
            { kind: "stack", label: "stack", items: [{ value: "1", state: "active" }], topLabel: "top" },
            { kind: "vars", items: [{ name: "res", value: "[]" }] },
          ],
        },
        {
          title: "i = 1: push 2, I flushes",
          body:
            "`i = 1` pushes 2, so the stack is `[1, 2]` with 2 on top. Then `s[1] = 'I'` is true, so the flush condition fires.\n\nEverything pushed since the last flush belongs to a `D`-run, and popping reverses it.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["D", "I"], states: { 0: "visited", 1: "active" } },
            { kind: "stack", label: "stack", items: [{ value: "1" }, { value: "2", state: "active" }], topLabel: "top" },
            {
              kind: "vars",
              items: [{ name: "res", value: "[]" }, { name: "flush?", value: "yes (I)", state: "active" }],
            },
          ],
        },
        {
          title: "Pop 2, then 1 → res [2,1]",
          body:
            "The while loop empties the stack: `res.append(2)`, then `res.append(1)`. The pair that sat increasing in the stack (1, 2) comes out decreasing (2, 1) - one `D` satisfied.\n\nThe stack is empty again.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            {
              kind: "array",
              label: "res",
              values: [2, 1],
              states: { 0: "found", 1: "found" },
              caption: "2 > 1 → the D at position 0 is satisfied",
            },
          ],
        },
        {
          title: "i = 2: push 3, the end flushes",
          body:
            "The last index pushes 3, so the stack holds just `[3]`. Since `i == len(s)`, the flush condition is true as well - the end of the string behaves exactly like an `I`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "stack", label: "stack", items: [{ value: "3", state: "active" }], topLabel: "top" },
            {
              kind: "vars",
              items: [{ name: "i", value: "2 = len(s)" }, { name: "res", value: "[2, 1]" }],
            },
          ],
        },
        {
          title: "Pop 3 → res [2,1,3]",
          body:
            "The while loop pops 3 and appends it: `res = [2, 1, 3]`. Every number was pushed once and popped once.",
          pseudoLine: 6,
          codeLine: 7,
          note: {
            kind: "tip",
            title: "Why I is the flush trigger",
            text: "The block between two I's is all D's, so it is forced to be descending. The stack produces exactly that, using the smallest unused numbers first.",
          },
          visual: [
            { kind: "stack", label: "stack", items: [], topLabel: "top" },
            { kind: "array", label: "res", values: [2, 1, 3], states: { 0: "found", 1: "found", 2: "found" } },
          ],
        },
        {
          title: "Return [2,1,3]",
          body:
            "Every index was visited once and each number was pushed and popped once: O(n) time. The stack grows to the longest `D`-run: O(n) space.\n\nCheck: 2 > 1 (D) and 1 < 3 (I) - the permutation reproduces `\"DI\"`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "res", values: [2, 1, 3], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "[2, 1, 3]", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
    {
      id: "reverse-d-runs",
      name: "Reverse the D-runs",
      tagline: "Start from the identity permutation and reverse each maximal run of D in place - one pass, no stack.",
      time: "O(n)",
      space: "O(1) extra",
      pseudocode: [
        "n = len(s)",
        "res = [1, 2, ..., n+1]                  # identity permutation",
        "i = 0",
        "while i < n:",
        "    if s[i] == 'D':",
        "        j = i",
        "        while j < n and s[j] == 'D':",
        "            j += 1",
        "        reverse res[i .. j]",
        "        i = j",
        "    else:",
        "        i += 1",
        "return res",
      ],
      code: `def find_permutation(s):
    n = len(s)
    res = list(range(1, n + 2))
    i = 0
    while i < n:
        if s[i] == 'D':
            j = i
            while j < n and s[j] == 'D':
                j += 1
            res[i:j + 1] = res[i:j + 1][::-1]
            i = j
        else:
            i += 1
    return res`,
      steps: [
        {
          title: "Start from the identity [1,2,3]",
          body:
            "The identity permutation is already increasing everywhere - every `I` position is satisfied for free. Only the `D` positions need fixing.\n\n`i = 0` and `s[0] = 'D'`, so a decreasing run starts here.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "res", values: [1, 2, 3], pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "s", chars: true, values: ["D", "I"], states: { 0: "active" } },
          ],
        },
        {
          title: "Scan the D-run: j 0 → 1",
          body:
            "`j` starts at `i = 0`. `s[0] = 'D'` so `j` becomes 1; `s[1] = 'I'` stops the inner loop.\n\nThe run covers one `D`, so `res[0..1]` - two numbers - must be reversed: `j - i + 1 = 2`.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [1, 2, 3],
              states: { 0: "active", 1: "active" },
              pointers: [{ name: "i", index: 0 }, { name: "j", index: 1, tone: "mint" }],
              window: { from: 0, to: 1 },
            },
            { kind: "array", label: "s", chars: true, values: ["D", "I"], states: { 0: "visited", 1: "compare" } },
            { kind: "calc", label: "run length = j − i + 1", left: "1 − 0", op: "+", right: "1", result: "2" },
          ],
        },
        {
          title: "Reverse res[0..1]: [2,1,3]",
          body:
            "`res[0:2] = [1, 2]` becomes `[2, 1]`, so `res = [2, 1, 3]`. A run of `D`s must be strictly decreasing, and the descending order of those values is the smallest fill that can satisfy it.\n\n`i` jumps to `j = 1`, past everything already handled.",
          pseudoLine: 9,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [2, 1, 3],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "i", index: 1 }],
              window: { from: 0, to: 1 },
            },
            { kind: "vars", items: [{ name: "i", value: "1 (= j)" }] },
          ],
        },
        {
          title: "s[1] = I → skip",
          body:
            "At `i = 1`, `s[1] = 'I'` is not a `D`, so the else branch simply advances `i` to 2.\n\nThe value 3 at index 2 already increases after 1 - no work needed.",
          pseudoLine: 11,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "res",
              values: [2, 1, 3],
              states: { 2: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "array", label: "s", chars: true, values: ["D", "I"], states: { 1: "active" } },
          ],
        },
        {
          title: "Return [2,1,3]",
          body:
            "`i = 2 = n`, so the loop ends and `res` is returned. Every `D` run was reversed once and every `I` was left alone - O(n) time, and the only array is the output itself.\n\nFor comparison: `\"DDI\"` has one run of two `D`s, so `[1,2,3,4]` becomes `[3,2,1,4]`.",
          pseudoLine: 13,
          codeLine: 14,
          note: {
            kind: "tip",
            title: "Why this is the smallest answer",
            text: "Each maximal D-run is forced to be descending, and starting from the identity gives every run the smallest values it could possibly use. I positions stay ascending with no gaps.",
          },
          visual: [
            { kind: "array", label: "res", values: [2, 1, 3], states: { 0: "found", 1: "found", 2: "found" } },
            { kind: "answer", label: "return", value: "[2, 1, 3]", sub: "O(n) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
