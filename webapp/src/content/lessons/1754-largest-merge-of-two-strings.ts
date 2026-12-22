import type { Lesson } from "../../lib/types";

export const largestMergeOfTwoStrings: Lesson = {
  question: 1754,
  statement:
    "You are given two strings `word1` and `word2`. A merge is built by repeatedly taking the first character of either word (only from a word that still has characters) and appending it. Return the lexicographically largest merge you can build.",
  example: {
    input: 'word1 = "cabaa", word2 = "bcaaa"',
    output: '"cbcabaaaaa"',
    explanation: "Each pick comes from the word whose remaining suffix is larger: c, b, c, a, b, then all the a's.",
  },
  tags: ["String", "Greedy", "Two Pointers"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force recursion",
      tagline: "Try both choices at every step and keep the bigger merge.",
      time: "O(2^(n+m))",
      space: "O(n + m) call stack",
      pseudocode: [
        "if word1 or word2 is empty:",
        "    return the other word",
        "take1 = word1[0] + solve(word1[1:], word2)",
        "take2 = word2[0] + solve(word1, word2[1:])",
        "return max(take1, take2)",
      ],
      code: `def largest_merge(word1, word2):
    if not word1 or not word2:
        return word1 + word2
    take1 = word1[0] + largest_merge(word1[1:], word2)
    take2 = word2[0] + largest_merge(word1, word2[1:])
    return max(take1, take2)`,
      steps: [
        {
          title: "Two choices, every call",
          body:
            "The function receives the two remaining suffixes. At each call we may take the first character of either word - the rest is the same problem on shorter strings.\n\nThis is the most literal solution: it never tries to guess which choice is better.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "word1",
              values: ["c", "a", "b", "a", "a"],
              chars: true,
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "word2",
              values: ["b", "c", "a", "a", "a"],
              chars: true,
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "vars", items: [{ name: "call", value: "largest_merge(cabaa, bcaaa)" }] },
          ],
        },
        {
          title: "Base case: one word empties",
          body:
            "If either word is empty there is nothing to choose - the merge is forced to be the other word.\n\nThis is what stops the recursion.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "largest_merge", args: "empty · bcaaa", state: "returning" },
                { name: "largest_merge", args: "cabaa · bcaaa", state: "waiting" },
              ],
            },
            { kind: "vars", items: [{ name: "returns", value: "bcaaa" }] },
          ],
        },
        {
          title: "Branch 1: take c",
          body:
            "Take `word1[0]` and recurse on `(abaa, bcaaa)` - the parent frame waits for that call to return.\n\nWhatever comes back is prefixed with `c`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "largest_merge", args: "abaa · bcaaa", state: "active" },
                { name: "largest_merge", args: "cabaa · bcaaa", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "word1",
              values: ["c", "a", "b", "a", "a"],
              chars: true,
              states: { 0: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "word2",
              values: ["b", "c", "a", "a", "a"],
              chars: true,
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "vars", items: [{ name: "take1 starts with", value: "c" }] },
          ],
        },
        {
          title: "Branch 2: take b",
          body:
            "Then the other choice: take `word2[0]` and recurse on `(cabaa, caaa)`.\n\nThe two branches are explored one after the other, both all the way down.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "frames",
              label: "call stack",
              frames: [
                { name: "largest_merge", args: "cabaa · caaa", state: "active" },
                { name: "largest_merge", args: "cabaa · bcaaa", state: "waiting" },
              ],
            },
            {
              kind: "array",
              label: "word1",
              values: ["c", "a", "b", "a", "a"],
              chars: true,
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "word2",
              values: ["b", "c", "a", "a", "a"],
              chars: true,
              states: { 0: "found" },
              pointers: [{ name: "j", index: 1 }],
            },
            { kind: "vars", items: [{ name: "take2 starts with", value: "b" }] },
          ],
        },
        {
          title: "Compare the two results",
          body:
            "When both calls return, `max(take1, take2)` keeps the larger string. `take1` starts with `c` and `take2` with `b`, so `take1` wins at the top level no matter what follows.\n\nThe recursion still had to finish both branches to find that out.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "take1 starts with", value: "c" },
                { name: "take2 starts with", value: "b" },
                { name: "max picks", value: "take1", state: "found" },
              ],
            },
            { kind: "calc", label: "first character decides", left: "c…", op: ">", right: "b…", result: "True" },
          ],
        },
        {
          title: "Count the work",
          body:
            "A merge of length 10 is 10 picks, 5 from each word: C(10, 5) = 252 leaves, and every call builds new strings on the way back.\n\nCorrect - but exponential. We need a way to choose without exploring everything.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "picks", value: "10" },
                { name: "leaves", value: "252" },
                { name: "worst case", value: "2^(n+m) calls" },
              ],
            },
          ],
        },
        {
          title: "The largest merge",
          body: "After comparing every leaf, the biggest string survives.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [{ kind: "answer", label: "return", value: '"cbcabaaaaa"', sub: "the largest merge" }],
        },
      ],
    },
    {
      id: "greedy-suffix",
      name: "Greedy suffix comparison",
      tagline: "Always take from the word whose remaining suffix is lexicographically larger.",
      time: "O((n + m)²)",
      space: "O(n + m)",
      pseudocode: [
        'i = j = 0, result = ""',
        "while both words still have characters:",
        "    if word1[i:] > word2[j:]:",
        "        take word1[i], i += 1",
        "    else:",
        "        take word2[j], j += 1",
        "result += word1[i:] + word2[j:]",
        "return result",
      ],
      code: `def largest_merge(word1, word2):
    i = j = 0
    result = []
    while i < len(word1) and j < len(word2):
        if word1[i:] > word2[j:]:
            result.append(word1[i])
            i += 1
        else:
            result.append(word2[j])
            j += 1
    return "".join(result) + word1[i:] + word2[j:]`,
      steps: [
        {
          title: "Two pointers, one result",
          body:
            "`i` and `j` record how much of each word has been consumed; `result` collects the characters taken.\n\nAt every step the only decision is: take from word1 or word2?",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "word1",
              values: ["c", "a", "b", "a", "a"],
              chars: true,
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "word2",
              values: ["b", "c", "a", "a", "a"],
              chars: true,
              pointers: [{ name: "j", index: 0 }],
            },
            { kind: "vars", items: [{ name: "result", value: "empty" }] },
          ],
        },
        {
          title: "cabaa vs bcaaa → take c",
          body:
            "Compare the whole remaining suffixes: `cabaa` against `bcaaa`. Their first characters already differ (`c` vs `b`), so the comparison is decided - `cabaa` is bigger.\n\nTake word1's `c`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word1",
              values: ["c", "a", "b", "a", "a"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "word2",
              values: ["b", "c", "a", "a", "a"],
              chars: true,
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "word1[i:]", value: "cabaa" },
                { name: "word2[j:]", value: "bcaaa" },
                { name: "winner", value: "word1", state: "found" },
                { name: "result", value: "c" },
              ],
            },
          ],
        },
        {
          title: "abaa vs bcaaa → take b",
          body:
            "`i` moved past the `c`, so word1's suffix is now `abaa`. Comparing with `bcaaa`, the first characters differ: `a < b`, so word2 wins this round.\n\nTake `b`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word1",
              values: ["c", "a", "b", "a", "a"],
              chars: true,
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "word2",
              values: ["b", "c", "a", "a", "a"],
              chars: true,
              states: { 0: "active" },
              pointers: [{ name: "j", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "word1[i:]", value: "abaa" },
                { name: "word2[j:]", value: "bcaaa" },
                { name: "winner", value: "word2", state: "found" },
                { name: "result", value: "cb" },
              ],
            },
          ],
        },
        {
          title: "abaa vs caaa → take c",
          body:
            "After taking `b`, word2's suffix is `caaa`. Now `abaa < caaa` because `a < c`.\n\nTake `c` from word2.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word1",
              values: ["c", "a", "b", "a", "a"],
              chars: true,
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "word2",
              values: ["b", "c", "a", "a", "a"],
              chars: true,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "j", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "word1[i:]", value: "abaa" },
                { name: "word2[j:]", value: "caaa" },
                { name: "winner", value: "word2", state: "found" },
                { name: "result", value: "cbc" },
              ],
            },
          ],
        },
        {
          title: "abaa vs aaa → take a",
          body:
            "Both suffixes start with `a` - the first character is a tie. Keep comparing: the second characters are `b` and `a`, and `b > a` decides it. `abaa` is bigger.\n\nTake `a` from word1.",
          pseudoLine: 4,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Why not just compare the fronts?",
            text:
              "With word1 = ab and word2 = aa both fronts are a. Taking from word1 gives abaa, but taking from word2 gives aaba - the larger merge. You have to look past a tie.",
          },
          visual: [
            {
              kind: "array",
              label: "word1",
              values: ["c", "a", "b", "a", "a"],
              chars: true,
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "word2",
              values: ["b", "c", "a", "a", "a"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "word1[i:]", value: "abaa" },
                { name: "word2[j:]", value: "aaa" },
                { name: "winner", value: "word1", state: "found" },
                { name: "result", value: "cbca" },
              ],
            },
          ],
        },
        {
          title: "baa vs aaa → take b",
          body:
            "`b` beats `a` at the front, so word1's suffix wins outright.\n\nTake `b`.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word1",
              values: ["c", "a", "b", "a", "a"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "word2",
              values: ["b", "c", "a", "a", "a"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "word1[i:]", value: "baa" },
                { name: "word2[j:]", value: "aaa" },
                { name: "winner", value: "word1", state: "found" },
                { name: "result", value: "cbcab" },
              ],
            },
          ],
        },
        {
          title: "aa vs aaa → take from word2",
          body:
            "Every character of `aa` matches the start of `aaa`, and then word1 runs out. A shorter prefix is the smaller string, so word2 wins.\n\nIn Python `aa > aaa` is False, so the else branch takes word2's `a`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word1",
              values: ["c", "a", "b", "a", "a"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "word2",
              values: ["b", "c", "a", "a", "a"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "j", index: 2 }],
            },
            {
              kind: "vars",
              items: [
                { name: "word1[i:]", value: "aa" },
                { name: "word2[j:]", value: "aaa" },
                { name: "winner", value: "word2 (prefix rule)", state: "found" },
                { name: "result", value: "cbcaba" },
              ],
            },
          ],
        },
        {
          title: "aa vs aa → tie goes to word2",
          body:
            "The suffixes are identical, so `word1[i:] > word2[j:]` is False and the else branch runs. Either pick is safe here - equal suffixes are interchangeable.\n\nTake `a` from word2.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word1",
              values: ["c", "a", "b", "a", "a"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "word2",
              values: ["b", "c", "a", "a", "a"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "j", index: 3 }],
            },
            {
              kind: "vars",
              items: [
                { name: "word1[i:]", value: "aa" },
                { name: "word2[j:]", value: "aa" },
                { name: "winner", value: "equal → else", state: "muted" },
                { name: "result", value: "cbcabaa" },
              ],
            },
          ],
        },
        {
          title: "aa vs a → word1 is longer",
          body:
            "Now word1's suffix is the longer one and `a` is its prefix, so word1 wins.\n\nTake `a` from word1.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "word1",
              values: ["c", "a", "b", "a", "a"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "word2",
              values: ["b", "c", "a", "a", "a"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "compare" },
              pointers: [{ name: "j", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "word1[i:]", value: "aa" },
                { name: "word2[j:]", value: "a" },
                { name: "winner", value: "word1", state: "found" },
                { name: "result", value: "cbcabaaa" },
              ],
            },
          ],
        },
        {
          title: "a vs a → last pick from word2",
          body:
            "Equal again, so the else branch takes word2's final `a`.\n\nword2 is now empty and the while loop ends.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "word1",
              values: ["c", "a", "b", "a", "a"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "compare" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "word2",
              values: ["b", "c", "a", "a", "a"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "j", index: 4 }],
            },
            {
              kind: "vars",
              items: [
                { name: "word1[i:]", value: "a" },
                { name: "word2[j:]", value: "a" },
                { name: "winner", value: "equal → else", state: "muted" },
                { name: "result", value: "cbcabaaaa" },
              ],
            },
          ],
        },
        {
          title: "Append the leftovers",
          body:
            "The loop stops as soon as one word is empty; the rest of the other word is appended as-is. word1 still has one `a`.\n\n`result = cbcabaaaa + a = cbcabaaaaa`.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "array",
              label: "word1",
              values: ["c", "a", "b", "a", "a"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "i", index: 4 }],
            },
            {
              kind: "array",
              label: "word2",
              values: ["b", "c", "a", "a", "a"],
              chars: true,
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" },
            },
            { kind: "vars", items: [{ name: "leftover", value: "word1[4:] = a" }] },
            { kind: "answer", label: "return", value: '"cbcabaaaaa"', sub: "one pass of suffix comparisons" },
          ],
        },
      ],
    },
  ],
};
