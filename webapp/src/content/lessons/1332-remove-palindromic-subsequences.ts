import type { Lesson } from "../../lib/types";

export const removePalindromicSubsequences: Lesson = {
  question: 1332,
  statement:
    "You are given a string `s` consisting only of the letters `a` and `b`. In one step you may remove one palindromic subsequence from `s`. Return the minimum number of steps to make `s` empty.",
  example: {
    input: 's = "baabb"',
    output: "2",
    explanation:
      'Remove "baab" (a palindrome), leaving "b", then remove "b". Two steps - and one step is impossible because "baabb" is not a palindrome.',
  },
  tags: ["String", "Two Pointers"],
  approaches: [
    {
      id: "simulate-removals",
      name: "Simulate removals",
      tagline: "Do literally what the statement says: remove a big palindromic subsequence, count the step, repeat until empty.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "steps = 0",
        "while s:",
        "    if s == s[::-1]:",
        "        s = ''            # the whole string is a palindrome",
        "    else:",
        "        s = s.replace('a', '')   # all a's form a palindrome",
        "    steps += 1",
        "return steps",
      ],
      code: `def remove_palindrome_sub(s):
    steps = 0
    while s:
        if s == s[::-1]:
            s = ""
        else:
            s = s.replace("a", "")
        steps += 1
    return steps`,
      steps: [
        {
          title: "One removal per round",
          body:
            "Each step may delete a palindromic **subsequence** - not necessarily a contiguous block. The most literal solution keeps removing the largest palindrome it can see and counts the rounds.\n\nWe trace `s = baabb` with `steps` starting at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", values: ["b", "a", "a", "b", "b"], chars: true },
            { kind: "vars", items: [{ name: "steps", value: "0" }] },
          ],
        },
        {
          title: "Is baabb a palindrome?",
          body:
            "Compare the string with its reverse: `baabb` vs `bbaab`. They differ, so the whole string is not a palindrome and the `if` branch is skipped.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", values: ["b", "a", "a", "b", "b"], chars: true },
            { kind: "array", label: "s[::-1]", values: ["b", "b", "a", "a", "b"], chars: true },
            { kind: "calc", left: "baabb", op: "==", right: "bbaab", result: "false" },
          ],
        },
        {
          title: "No → remove all a's",
          body:
            "The a's, in order, spell `aa` - a palindrome - so deleting every `a` is one legal step. What remains is `bb`.\n\nThis works because the alphabet is only `a` and `b`: one letter's occurrences always form a palindrome.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "a", "a", "b", "b"],
              chars: true,
              states: { 0: "muted", 1: "found", 2: "found", 3: "muted", 4: "muted" },
            },
            {
              kind: "vars",
              items: [
                { name: "removed", value: "aa", state: "found" },
                { name: "s now", value: "bb" },
              ],
            },
          ],
        },
        {
          title: "steps = 1, loop again",
          body:
            "One round is done: `steps = 1` and `s = bb` is still non-empty, so the `while` body runs again.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", values: ["b", "b"], chars: true },
            { kind: "vars", items: [{ name: "steps", value: "1" }] },
          ],
        },
        {
          title: "Is bb a palindrome?",
          body:
            "Now `bb` equals its reverse `bb` - true. A one-letter string is trivially a palindrome too, so any leftover block of identical letters always passes this test.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", values: ["b", "b"], chars: true, states: { 0: "found", 1: "found" } },
            {
              kind: "calc",
              left: "bb",
              op: "==",
              right: "bb",
              result: "true",
              verdict: "match",
              verdictText: "palindrome",
            },
          ],
        },
        {
          title: "Yes → clear the string",
          body:
            "The whole remaining string is a palindrome, so it can be removed in a single step: `s` becomes empty.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "s before", values: ["b", "b"], chars: true, states: { 0: "out", 1: "out" } },
            { kind: "vars", items: [{ name: "s", value: '"" (empty)' }] },
          ],
        },
        {
          title: "steps = 2, loop ends",
          body:
            "The counter is bumped one last time, and `while s` now sees an empty string and stops.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [{ kind: "vars", items: [{ name: "steps", value: "2", state: "found" }] }],
        },
        {
          title: "Return 2",
          body:
            "The loop stops on the empty string and returns 2. This is also the worst case: any non-empty binary string needs at most 2 steps, so the simulation is really just checking whether 1 is enough.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "baabb → bb → empty" }],
        },
      ],
    },
    {
      id: "reverse-slice",
      name: "Reverse slice check",
      tagline: "Two lines of insight: if the string is a palindrome the answer is 1, otherwise 2 - because a's then b's always works.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if not s:",
        "    return 0",
        "if s == s[::-1]:",
        "    return 1",
        "return 2        # remove all a's, then all b's",
      ],
      code: `def remove_palindrome_sub(s):
    if not s:
        return 0
    if s == s[::-1]:
        return 1
    return 2`,
      steps: [
        {
          title: "Empty string costs 0",
          body:
            "If there is nothing to remove, no step is needed. Our string `baabb` has 5 characters, so this early return is skipped.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", values: ["b", "a", "a", "b", "b"], chars: true },
            { kind: "vars", items: [{ name: "len(s)", value: "5" }] },
          ],
        },
        {
          title: "Build the reverse",
          body:
            "`s[::-1]` walks the string backwards and builds a new one: `bbaab`. This copy is what makes the test so short - and what costs O(n) extra space.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            { kind: "array", label: "s", values: ["b", "a", "a", "b", "b"], chars: true },
            { kind: "array", label: "s[::-1]", values: ["b", "b", "a", "a", "b"], chars: true, states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited" } },
          ],
        },
        {
          title: "baabb ≠ bbaab",
          body:
            "The two strings differ, so `s` is not a palindrome and neither `return 0` nor `return 1` fires. Only the final `return 2` is left.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "calc",
              left: "baabb",
              op: "==",
              right: "bbaab",
              result: "false",
              verdict: "too-big",
              verdictText: "not a palindrome",
            },
          ],
        },
        {
          title: "Contrast: ababa → 1",
          body:
            "For comparison, `ababa` reversed is `ababa` - equal. That string is removed entirely in one step, so the function would return 1 there.\n\nEverything hinges on this single test.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "ababa",
              values: ["a", "b", "a", "b", "a"],
              chars: true,
              states: { 0: "found", 1: "compare", 2: "active", 3: "compare", 4: "found" },
              connectors: [
                { from: 0, to: 4, label: "a = a", tone: "mint" },
                { from: 1, to: 3, label: "b = b", tone: "mint" },
              ],
            },
            {
              kind: "calc",
              left: "ababa",
              op: "==",
              right: "ababa",
              result: "true",
              verdict: "match",
              verdictText: "palindrome → would return 1",
            },
          ],
        },
        {
          title: "Why 2 is always enough",
          body:
            "When the string is not a palindrome, two steps always suffice: delete every `a` (they form `aaa...`, a palindrome), then delete every `b` (the remainder is `bbb...`, also a palindrome).\n\nOne step is impossible - that would mean the string itself was a palindrome - so 2 is exactly the minimum.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "The whole trick",
            text: "The answer is never more than 2 because the alphabet is only {a, b}. The only real question is whether it is 1.",
          },
          visual: [
            {
              kind: "array",
              label: "step 1: remove the a's",
              values: ["b", "a", "a", "b", "b"],
              chars: true,
              states: { 1: "found", 2: "found", 0: "muted", 3: "muted", 4: "muted" },
            },
            { kind: "array", label: "left: bb", values: ["b", "b"], chars: true },
            {
              kind: "vars",
              items: [
                { name: "step 1", value: "remove aa" },
                { name: "step 2", value: "remove bb" },
              ],
            },
          ],
        },
        {
          title: "Return 2",
          body:
            "Both early returns failed, so the fall-through answer is 2. O(n) time, and the only extra memory is the reversed copy.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [{ kind: "answer", label: "return", value: "2", sub: "O(n) time · O(n) space" }],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers",
      tagline: "Check the palindrome in place: walk pointers inward and stop at the first mismatch. O(1) extra space.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "left, right = 0, len(s) - 1",
        "while left < right:",
        "    if s[left] != s[right]:",
        "        return 2        # not a palindrome",
        "    left, right = left + 1, right - 1",
        "return 1 if s else 0    # palindrome (or empty)",
      ],
      code: `def remove_palindrome_sub(s):
    left, right = 0, len(s) - 1
    while left < right:
        if s[left] != s[right]:
            return 2
        left, right = left + 1, right - 1
    return 1 if s else 0`,
      steps: [
        {
          title: "Pointers at both ends",
          body:
            "Instead of building the reversed copy, compare the string with itself from the outside in: `left` starts at the first character, `right` at the last.\n\nSame trace, `s = baabb`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "a", "a", "b", "b"],
              chars: true,
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Loop check: 0 < 4",
          body:
            "The pointers have not crossed yet, so there is still a pair to compare. Once `left >= right` every pair has matched.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "a", "a", "b", "b"],
              chars: true,
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
            },
            {
              kind: "vars",
              items: [
                { name: "left", value: "0" },
                { name: "right", value: "4" },
                { name: "left < right", value: "true", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Compare b with b",
          body:
            "Look at the two characters under the pointers: `s[0] = b` and `s[4] = b`. They match, so nothing is returned yet.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "a", "a", "b", "b"],
              chars: true,
              states: { 0: "active", 4: "compare" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 4, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 4, label: "b = b", tone: "mint" }],
            },
            { kind: "calc", left: "b", op: "==", right: "b", result: "true", verdict: "match", verdictText: "outer pair matches" },
          ],
        },
        {
          title: "Move inward",
          body:
            "The outer pair is settled, so shrink the window: `left = 1`, `right = 3`. The cells we just checked fade out.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "a", "a", "b", "b"],
              chars: true,
              states: { 0: "out", 4: "out" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Loop check: 1 < 3",
          body: "Still `1 < 3`, so compare the next inner pair.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "a", "a", "b", "b"],
              chars: true,
              states: { 0: "out", 4: "out" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
            },
          ],
        },
        {
          title: "Compare a with b → mismatch",
          body:
            "`s[1] = a` but `s[3] = b`. A single mismatched pair proves the string is not a palindrome - and we can stop immediately, without looking at the rest.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              values: ["b", "a", "a", "b", "b"],
              chars: true,
              states: { 0: "out", 1: "active", 3: "compare", 4: "out" },
              pointers: [
                { name: "left", index: 1 },
                { name: "right", index: 3, tone: "mint" },
              ],
              connectors: [{ from: 1, to: 3, label: "a ≠ b", tone: "amber" }],
            },
            { kind: "calc", left: "a", op: "==", right: "b", result: "false", verdict: "too-big", verdictText: "mismatch - not a palindrome" },
          ],
        },
        {
          title: "Return 2",
          body:
            "The mismatch returns 2 right away. Had the pointers met without a mismatch, the string would be a palindrome and line 7 would return 1 (or 0 for the empty string).\n\nEvery character is compared at most once, and no copy is made.",
          pseudoLine: 4,
          codeLine: 5,
          note: {
            kind: "tip",
            title: "Why this is optimal",
            text: "O(n) time is unavoidable - you must look at the characters - and O(1) space is the best possible, beating the reversed-slice version.",
          },
          visual: [{ kind: "answer", label: "return", value: "2", sub: "first mismatch at s[1] vs s[3]" }],
        },
      ],
    },
  ],
};
