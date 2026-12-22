import type { Lesson } from "../../lib/types";

export const breakAPalindrome: Lesson = {
  question: 1328,
  statement:
    "Given a palindromic string `palindrome`, replace exactly one character with any lowercase English letter so the result is the lexicographically smallest possible **non-palindrome**. If no such string exists, return `\"\"`.",
  example: {
    input: 'palindrome = "abccba"',
    output: '"aaccba"',
    explanation: "Changing the 'b' at index 1 to 'a' gives \"aaccba\", the smallest string that is no longer a palindrome.",
  },
  tags: ["String", "Greedy"],
  approaches: [
    {
      id: "brute",
      name: "Brute force",
      tagline: "Try every index with every letter and keep the smallest result that is not a palindrome.",
      time: "O(26·n²)",
      space: "O(n)",
      pseudocode: [
        "best = None",
        "for i in 0..n-1:",
        "    for c in 'a'..'z':",
        "        t = s[:i] + c + s[i+1:]",
        "        if t != s and t is not a palindrome:",
        "            best = min(best, t)",
        "return best or \"\"",
      ],
      code: `def break_palindrome(s):
    best = None
    for i in range(len(s)):
        for c in "abcdefghijklmnopqrstuvwxyz":
            t = s[:i] + c + s[i + 1:]
            if t != s and t != t[::-1]:
                if best is None or t < best:
                    best = t
    return best or ""`,
      steps: [
        {
          title: "Try every replacement",
          body:
            "The most literal solution: for every index `i` and every one of the 26 letters `c`, build the string `t` that has only `s[i]` changed, then keep the smallest `t` that is not a palindrome.\n\n`best` starts as `None` - nothing has qualified yet.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "c", "b", "a"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "n", value: "6" },
                { name: "best", value: "None" },
              ],
            },
          ],
        },
        {
          title: "i = 0, c = 'a': no change",
          body:
            "`t = s[:0] + 'a' + s[1:]` = `\"abccba\"` - identical to `s`, because the cell already holds `'a'`.\n\nThe problem demands exactly one real replacement, so the test `t != s` fails and nothing is recorded.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "c", "b", "a"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "t vs s", left: "t", op: "==", right: "s", result: "True", verdictText: "still the original → skip" },
          ],
        },
        {
          title: "i = 0, c = 'b': first candidate",
          body:
            "`t = \"bbccba\"`. It differs from `s`, and its reverse is `\"abccbb\"` - not a palindrome.\n\n`best` is still `None`, so `t` is stored immediately.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "c", "b", "a"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "t", value: '"bbccba"' },
                { name: "t[::-1]", value: '"abccbb"', state: "muted" },
                { name: "best", value: '"bbccba"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 0, c = 'c': valid but larger",
          body:
            "`t = \"cbccba\"` is also a non-palindrome. But lexicographic order compares character by character: `'c' > 'b'` at index 0, so it loses to `\"bbccba\"`.\n\nThe test `best is None or t < best` is False, so `best` is untouched.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "c", "b", "a"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "t < best", left: '"cbccba"', op: "<", right: '"bbccba"', result: "False", verdict: "too-big", verdictText: "keep the old best" },
          ],
        },
        {
          title: "i = 1, c = 'a': new best",
          body:
            "`t = \"aaccba\"` is a non-palindrome, and `\"aaccba\" < \"bbccba\"` because `'a' < 'b'` at index 0.\n\nNow `best = \"aaccba\"`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "c", "b", "a"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "t < best", left: '"aaccba"', op: "<", right: '"bbccba"', result: "True", verdict: "match", verdictText: "smaller → update" },
            { kind: "vars", items: [{ name: "best", value: '"aaccba"', state: "new" }] },
          ],
        },
        {
          title: "i = 2, c = 'a': starts with \"ab\"",
          body:
            "`t = \"abacba\"` is a non-palindrome too, but it keeps the prefix `\"ab\"` - and `\"ab...\"` is always greater than `\"aa...\"`.\n\nThe same holds for every later index, so `\"aaccba\"` survives the whole loop.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "c", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "t < best", left: '"abacba"', op: "<", right: '"aaccba"', result: "False", verdict: "too-big" },
          ],
        },
        {
          title: "Return the smallest found",
          body:
            "All `6 × 26` replacements were tried and `best` holds `\"aaccba\"`.\n\nCorrect by construction, but expensive: 26·n candidates, each built and reversed in O(n) - about O(26·n²) time.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "c", "b", "a"],
              states: { 0: "muted", 1: "found", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            { kind: "answer", label: "return", value: '"aaccba"', sub: "the smallest non-palindrome" },
          ],
        },
      ],
    },
    {
      id: "one-candidate-per-index",
      name: "One candidate per index",
      tagline: "At each index only 'a' (or 'b' if it is already 'a') can ever be the best replacement.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "best = None",
        "for i in 0..n-1:",
        "    c = 'b' if s[i] == 'a' else 'a'",
        "    t = s[:i] + c + s[i+1:]",
        "    if t is not a palindrome:",
        "        best = min(best, t)",
        "return best or \"\"",
      ],
      code: `def break_palindrome(s):
    best = None
    for i in range(len(s)):
        c = "b" if s[i] == "a" else "a"
        t = s[:i] + c + s[i + 1:]
        if t != t[::-1]:
            if best is None or t < best:
                best = t
    return best or ""`,
      steps: [
        {
          title: "One letter per index is enough",
          body:
            "At index `i`, if the cell is not `'a'`, replacing it with `'a'` is the smallest possible change. If that still leaves a palindrome, the mirrored cell must also be `'a'` - and then `'b'` is guaranteed to break it.\n\nSo each index needs only one candidate: `'a'`, or `'b'` when the cell already holds `'a'`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "c", "b", "a"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "s[0]", value: "'a'" },
                { name: "c", value: "'b'" },
              ],
            },
          ],
        },
        {
          title: "i = 0: build t with 'b'",
          body:
            "`s[0] = 'a'`, so `c = 'b'` and `t = \"bbccba\"` - only index 0 changed.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "c", "b", "a"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "'b'" },
                { name: "t", value: '"bbccba"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 0: t is not a palindrome",
          body:
            "`t[::-1] = \"abccbb\"`, which differs from `\"bbccba\"` - the candidate survives the filter.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "c", "b", "a"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "t vs t[::-1]", left: '"bbccba"', op: "!=", right: '"abccbb"', result: "True", verdict: "match", verdictText: "not a palindrome" },
          ],
        },
        {
          title: "i = 0: best = \"bbccba\"",
          body: "`best` is `None`, so the first survivor is stored.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "vars", items: [{ name: "best", value: '"bbccba"', state: "new" }] },
          ],
        },
        {
          title: "i = 1: 'b' becomes 'a'",
          body:
            "`s[1] = 'b'`, so `c = 'a'` and `t = \"aaccba\"` - again not a palindrome.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "c", "b", "a"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "vars",
              items: [
                { name: "c", value: "'a'" },
                { name: "t", value: '"aaccba"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "i = 1: smaller → update best",
          body:
            "`\"aaccba\" < \"bbccba\"`, so `best` becomes `\"aaccba\"`.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "calc", label: "t < best", left: '"aaccba"', op: "<", right: '"bbccba"', result: "True", verdict: "match", verdictText: "update" },
            { kind: "vars", items: [{ name: "best", value: '"aaccba"', state: "new" }] },
          ],
        },
        {
          title: "i = 2: valid, but not smaller",
          body:
            "`c = 'a'` (the cell is `'c'`), so `t = \"abacba\"` - a non-palindrome. But it starts with `\"ab\"`, so it loses to `\"aa...\"`: `best` stays.\n\nAt index 5 the candidate would be `\"abccbb\"` - also worse. Nothing beats `\"aaccba\"`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "c", "b", "a"],
              states: { 0: "visited", 1: "visited", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            { kind: "calc", label: "t < best", left: '"abacba"', op: "<", right: '"aaccba"', result: "False", verdict: "too-big" },
          ],
        },
        {
          title: "Return \"aaccba\"",
          body:
            "One candidate per index instead of 26 - still O(n²) because each candidate is built and checked in O(n), but with a far smaller constant.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "c", "b", "a"],
              states: { 0: "muted", 1: "found", 2: "muted", 3: "muted", 4: "muted", 5: "muted" },
            },
            { kind: "answer", label: "return", value: '"aaccba"', sub: "best candidate" },
          ],
        },
      ],
    },
    {
      id: "greedy",
      name: "Greedy scan",
      tagline: "The first left-half letter that is not 'a' becomes 'a' and we are done; otherwise patch the last letter.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "half = len(s) // 2",
        "for i in 0..half-1:",
        "    if s[i] != 'a':",
        "        return s[:i] + 'a' + s[i+1:]",
        "if len(s) >= 2:",
        "    return s[:-1] + 'b'",
        "return \"\"",
      ],
      code: `def break_palindrome(s):
    half = len(s) // 2
    for i in range(half):
        if s[i] != "a":
            return s[:i] + "a" + s[i + 1:]
    if len(s) >= 2:
        return s[:-1] + "b"
    return ""`,
      steps: [
        {
          title: "Only the left half can improve",
          body:
            "In a palindrome `s[i] == s[n-1-i]`. Changing the left copy of a pair always beats changing the right copy, so scan `i` from 0 to `half - 1`.\n\n`half = 6 // 2 = 3` - indices 0, 1, 2 are the only ones worth touching.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "c", "b", "a"],
              pointers: [
                { name: "i", index: 0 },
                { name: "mirror", index: 5, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "half", value: "3" }] },
          ],
        },
        {
          title: "i = 0: already 'a'",
          body:
            "`s[0] = 'a'` is the smallest letter there is - any replacement would make the string larger. Skip it.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "c", "b", "a"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", label: "s[i] != 'a'", left: "'a'", op: "!=", right: "'a'", result: "False" },
          ],
        },
        {
          title: "i = 1: first improvable cell",
          body:
            "`s[1] = 'b' != 'a'`. This is the earliest index where a smaller letter fits, so putting `'a'` here gives the smallest possible prefix `\"aa\"`.\n\nNo later change can beat that - return immediately.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "c", "b", "a"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            { kind: "calc", label: "s[i] != 'a'", left: "'b'", op: "!=", right: "'a'", result: "True", verdict: "match", verdictText: "improvable" },
          ],
        },
        {
          title: "Build the answer: \"aaccba\"",
          body:
            "`s[:1] + 'a' + s[2:]` = `\"a\" + \"a\" + \"ccba\"` = `\"aaccba\"`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "a", "c", "c", "b", "a"],
              states: { 1: "found" },
            },
            { kind: "vars", items: [{ name: "result", value: '"aaccba"', state: "new" }] },
          ],
        },
        {
          title: "Why it is not a palindrome",
          body:
            "Index 1 now holds `'a'`, but its mirror index 4 still holds `'b'` - the pair no longer matches, so the string is not a palindrome.\n\nThat is exactly why `s[i] != 'a'` guarantees success: in a palindrome, the mirror of a non-`'a'` cell cannot be `'a'`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["a", "a", "c", "c", "b", "a"],
              states: { 1: "found", 4: "compare" },
              connectors: [{ from: 1, to: 4, label: "'a' ≠ 'b'", tone: "amber" }],
            },
          ],
        },
        {
          title: "Fallback: left half is all 'a'",
          body:
            "Suppose the loop finds nothing, e.g. `s = \"aba\"`. Then `'a'` replacements are useless and anything bigger is worse - the smallest remaining option is to raise the **last** character to `'b'`: `\"aba\" → \"abb\"`.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "a"],
              states: { 2: "active" },
              pointers: [{ name: "last", index: 2 }],
            },
            { kind: "vars", items: [{ name: "result", value: '"abb"', state: "new" }] },
          ],
        },
        {
          title: "Single character: impossible",
          body:
            "For `s = \"a\"` there is no valid replacement at all - every one-letter string is a palindrome. Return `\"\"`.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a"] },
            { kind: "vars", items: [{ name: "result", value: '""', state: "muted" }] },
          ],
        },
        {
          title: "Answer: \"aaccba\"",
          body:
            "One pass over half the string, O(1) extra space - the first non-`'a'` cell decides everything.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "answer", label: "return", value: '"aaccba"', sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
