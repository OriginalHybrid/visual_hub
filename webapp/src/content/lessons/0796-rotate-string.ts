import type { Lesson } from "../../lib/types";

export const rotateString: Lesson = {
  question: 796,
  statement:
    "Given two strings `s` and `goal`, return `true` if `s` can become `goal` after some number of shifts - a shift moves the leftmost character of `s` to the end. Otherwise return `false`.",
  example: {
    input: 's = "abcde", goal = "cdeab"',
    output: "true",
    explanation: "Shift twice: abcde → bcdea → cdeab.",
  },
  tags: ["String", "String Matching"],
  approaches: [
    {
      id: "brute",
      name: "Try every shift",
      tagline: "For each shift k, compare goal with s read from index k, wrapping around.",
      time: "O(n²)",
      space: "O(1)",
      pseudocode: [
        "n = len(s)",
        "if n != len(goal): return False",
        "for k in 0..n-1:",
        "    ok = True",
        "    for i in 0..n-1:",
        "        if s[(i + k) % n] != goal[i]:",
        "            ok = False, break",
        "    if ok: return True",
        "return False",
      ],
      code: `def rotate_string(s, goal):
    n = len(s)
    if n != len(goal):
        return False
    for k in range(n):
        ok = True
        for i in range(n):
            if s[(i + k) % n] != goal[i]:
                ok = False
                break
        if ok:
            return True
    return False`,
      steps: [
        {
          title: "Same length or stop",
          body:
            "A shift only reorders characters, so different lengths can never match: check `n == len(goal)` first.\n\nHere both are 5. `k` will be the number of shifts to try, from 0 to 4.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c", "d", "e"] },
            { kind: "array", label: "goal", chars: true, values: ["c", "d", "e", "a", "b"] },
            {
              kind: "vars",
              items: [
                { name: "n", value: "5" },
                { name: "len(goal)", value: "5" },
                { name: "same length", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "k = 0: 'a' vs 'c' → mismatch",
          body:
            "With 0 shifts, compare `s[(i + 0) % 5]` with `goal[i]` starting at `i = 0`.\n\n`s[0] = 'a'` but `goal[0] = 'c'` - different, so `ok = False` and we break out.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "compare" },
              pointers: [{ name: "i + k", index: 0 }],
            },
            {
              kind: "array",
              label: "goal",
              chars: true,
              values: ["c", "d", "e", "a", "b"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "'a'", op: "==", right: "'c'", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "0" },
                { name: "ok", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "k = 1: 'b' vs 'c' → mismatch",
          body:
            "Shift by 1: read `s` from index 1. `s[1] = 'b'` against `goal[0] = 'c'`.\n\nMismatch again - the first character alone rejects this shift.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 1: "compare" },
              pointers: [{ name: "i + k", index: 1 }],
            },
            {
              kind: "array",
              label: "goal",
              chars: true,
              values: ["c", "d", "e", "a", "b"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "'b'", op: "==", right: "'c'", result: "False" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "1" },
                { name: "ok", value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: "k = 2: 'c' vs 'c' → match",
          body:
            "Shift by 2: `s[2] = 'c'` equals `goal[0] = 'c'`.\n\nNo break this time - `i` moves to 1 and the comparison continues.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 2: "compare" },
              pointers: [{ name: "i + k", index: 2 }],
            },
            {
              kind: "array",
              label: "goal",
              chars: true,
              values: ["c", "d", "e", "a", "b"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "'c'", op: "==", right: "'c'", result: "True" },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "ok", value: "True" },
              ],
            },
          ],
        },
        {
          title: "k = 2: the whole pattern matches",
          body:
            "Wrapping with `% 5`, the remaining comparisons are `s[3]='d'` vs `goal[1]='d'`, `s[4]='e'` vs `goal[2]='e'`, `s[0]='a'` vs `goal[3]='a'`, `s[1]='b'` vs `goal[4]='b'`.\n\nAll equal, so the inner loop ends with `ok = True`.",
          pseudoLine: 5,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "read from index 2: c d e a b",
            },
            {
              kind: "array",
              label: "goal",
              chars: true,
              values: ["c", "d", "e", "a", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "k", value: "2" },
                { name: "ok", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body:
            "`ok` is True, so return `True`: shifting \"abcde\" twice gives \"cdeab\".\n\nWorst case (no shift matches) this compares n shifts × n characters = O(n²).",
          pseudoLine: 8,
          codeLine: 12,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c", "d", "e"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "True", sub: "2 shifts: abcde → bcdea → cdeab" },
          ],
        },
      ],
    },
    {
      id: "double-string",
      name: "s + s contains goal",
      tagline: "Every shift of s is a length-n window of s + s, so one substring search checks them all.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if len(s) != len(goal): return False",
        "doubled = s + s",
        "return goal in doubled",
      ],
      code: `def rotate_string(s, goal):
    if len(s) != len(goal):
        return False
    return goal in s + s`,
      steps: [
        {
          title: "Check the lengths first",
          body:
            "If the lengths differ no rotation can match - and the check also protects the trick: with `s = \"aa\"` and `goal = \"aaa\"`, `goal` would be found in `s + s = \"aaaa\"` even though no shift can add a character.\n\nHere both lengths are 5, so continue.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c", "d", "e"] },
            { kind: "array", label: "goal", chars: true, values: ["c", "d", "e", "a", "b"] },
            {
              kind: "vars",
              items: [
                { name: "len(s)", value: "5" },
                { name: "len(goal)", value: "5" },
                { name: "same length", value: "True", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Double the string: s + s",
          body:
            "Every shift of `s` is a length-5 window of `s + s`. Reading 5 characters of `\"abcdeabcde\"` starting at index `k` gives exactly the k-th shift of `s`.\n\nSo one substring search replaces n separate rotations.",
          pseudoLine: 2,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s + s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "a", "b", "c", "d", "e"],
              indexLabels: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
              states: { 0: "active", 5: "active" },
              caption: "positions 0-4 are s, positions 5-9 are s again",
            },
          ],
        },
        {
          title: 'Window at 0: "abcde" ≠ goal',
          body:
            "Check the window `[0..4]`: `\"abcde\"` - compare it with `goal = \"cdeab\"`.\n\nFirst characters `'a'` vs `'c'` already differ, so slide right.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s + s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "a", "b", "c", "d", "e"],
              states: { 0: "compare" },
              window: { from: 0, to: 4 },
            },
            { kind: "array", label: "goal", chars: true, values: ["c", "d", "e", "a", "b"] },
            { kind: "calc", left: '"abcde"', op: "==", right: '"cdeab"', result: "False" },
          ],
        },
        {
          title: 'Window at 1: "bcdea" ≠ goal',
          body:
            "Window `[1..5]` is `\"bcdea\"` - that is `s` shifted once.\n\n`'b'` vs `'c'` at the front → no match, slide again.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s + s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "a", "b", "c", "d", "e"],
              states: { 1: "compare" },
              window: { from: 1, to: 5 },
            },
            { kind: "array", label: "goal", chars: true, values: ["c", "d", "e", "a", "b"] },
            { kind: "calc", left: '"bcdea"', op: "==", right: '"cdeab"', result: "False" },
          ],
        },
        {
          title: 'Window at 2: "cdeab" = goal ✓',
          body:
            "Window `[2..6]` is `\"cdeab\"` - compare with `goal`: every character equal.\n\nThe substring search found `goal` inside `s + s`, so `s` shifted twice equals `goal`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s + s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "a", "b", "c", "d", "e"],
              states: { 2: "found", 3: "found", 4: "found", 5: "found", 6: "found" },
              window: { from: 2, to: 6 },
            },
            {
              kind: "array",
              label: "goal",
              chars: true,
              values: ["c", "d", "e", "a", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "calc", left: '"cdeab"', op: "==", right: '"cdeab"', result: "True", verdict: "match" },
          ],
        },
        {
          title: "Return True",
          body:
            "`goal` occurs inside `s + s`, so the function returns `True`.\n\nBuilding the doubled string costs O(n) space and the search is linear with an efficient matcher - much less code than trying each shift.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s + s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "a", "b", "c", "d", "e"],
              states: { 2: "found", 3: "found", 4: "found", 5: "found", 6: "found" },
              window: { from: 2, to: 6 },
            },
            { kind: "answer", label: "return", value: "True", sub: "goal = s shifted by 2" },
          ],
        },
      ],
    },
    {
      id: "kmp",
      name: "KMP search",
      tagline: "Search goal in s + s without ever re-reading a text character - linear even in the worst case.",
      time: "O(n)",
      space: "O(n)",
      pseudocode: [
        "if len(s) != len(goal): return False",
        "fail = [0] * len(goal)",
        "j = 0",
        "for i in 1..len(goal)-1:",
        "    while j > 0 and goal[i] != goal[j]: j = fail[j-1]",
        "    if goal[i] == goal[j]: j += 1",
        "    fail[i] = j",
        "j = 0",
        "for ch in s + s:",
        "    while j > 0 and ch != goal[j]: j = fail[j-1]",
        "    if ch == goal[j]: j += 1",
        "    if j == len(goal): return True",
        "return False",
      ],
      code: `def rotate_string(s, goal):
    if len(s) != len(goal):
        return False
    fail, j = [0] * len(goal), 0
    for i in range(1, len(goal)):
        while j and goal[i] != goal[j]:
            j = fail[j - 1]
        if goal[i] == goal[j]:
            j += 1
        fail[i] = j
    j = 0
    for ch in s + s:
        while j and ch != goal[j]:
            j = fail[j - 1]
        if ch == goal[j]:
            j += 1
        if j == len(goal):
            return True
    return False`,
      steps: [
        {
          title: "Search goal inside s + s",
          body:
            "Same trick as before - `goal` must be a substring of `s + s` - but now with a search that never re-reads text characters.\n\nLengths match (5 = 5), so build the prefix table for `goal` and then scan `s + s`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "goal (pattern)", chars: true, values: ["c", "d", "e", "a", "b"] },
            {
              kind: "vars",
              items: [
                { name: "text", value: "s + s" },
                { name: "text length", value: "10" },
                { name: "pattern length", value: "5" },
              ],
            },
          ],
        },
        {
          title: 'Prefix table for "cdeab"',
          body:
            "`fail[i]` is the length of the longest proper prefix of `goal[0..i]` that is also a suffix - it says where to resume when a match fails.\n\nFor \"cdeab\" every character is new: d≠c, e≠c, a≠c, b≠c, so `fail = [0, 0, 0, 0, 0]`.",
          pseudoLine: 7,
          codeLine: 10,
          visual: [
            {
              kind: "matrix",
              label: "goal / fail",
              rows: [
                ["goal", "c", "d", "e", "a", "b"],
                ["fail", 0, 0, 0, 0, 0],
              ],
              caption: "no proper prefix repeats as a suffix",
            },
          ],
        },
        {
          title: 'text[0..1] = "ab" → j stays 0',
          body:
            "`j = 0`, so read the first two characters: `'a'` ≠ `'c'` and `'b'` ≠ `'c'`.\n\nWith `j = 0` there is no fallback - the while loop only runs when `j > 0` - so `j` stays 0.",
          pseudoLine: 11,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "text = s + s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "a", "b", "c", "d", "e"],
              states: { 0: "muted", 1: "compare" },
              pointers: [{ name: "ch", index: 1 }],
            },
            {
              kind: "array",
              label: "goal",
              chars: true,
              values: ["c", "d", "e", "a", "b"],
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "'b'", op: "==", right: "'c'", result: "False" },
            { kind: "vars", items: [{ name: "j", value: "0" }] },
          ],
        },
        {
          title: "text[2] = 'c' matches → j = 1",
          body: "`'c' == goal[0]` → `j = 0 + 1 = 1`. The first character of the pattern is matched.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "text = s + s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "a", "b", "c", "d", "e"],
              states: { 2: "compare" },
              pointers: [{ name: "ch", index: 2 }],
            },
            {
              kind: "array",
              label: "goal",
              chars: true,
              values: ["c", "d", "e", "a", "b"],
              states: { 0: "found" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "'c'", op: "==", right: "'c'", result: "True" },
            { kind: "vars", items: [{ name: "j", value: "1", state: "new" }] },
          ],
        },
        {
          title: "text[3..5] = 'd', 'e', 'a' → j = 4",
          body:
            "Each next character matches the next pattern character: `'d' == goal[1]` → j = 2, `'e' == goal[2]` → j = 3, `'a' == goal[3]` → j = 4.\n\nFour of the five pattern characters are matched, with no backtracking needed.",
          pseudoLine: 11,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "text = s + s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "a", "b", "c", "d", "e"],
              states: { 2: "found", 3: "found", 4: "found", 5: "found" },
              window: { from: 2, to: 5 },
              pointers: [{ name: "ch", index: 5 }],
            },
            {
              kind: "array",
              label: "goal",
              chars: true,
              values: ["c", "d", "e", "a", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
              window: { from: 0, to: 3 },
            },
            { kind: "calc", label: "last compare", left: "'a'", op: "==", right: "'a'", result: "True" },
            { kind: "vars", items: [{ name: "j", value: "4", state: "new" }] },
          ],
        },
        {
          title: "text[6] = 'b' completes the match",
          body:
            "`'b' == goal[4]` → `j = 5 = len(goal)`: the whole pattern matched inside `s + s`.\n\nReturn `True`. No character of the text was ever compared twice, which is what makes KMP linear in the worst case.",
          pseudoLine: 12,
          codeLine: 18,
          visual: [
            {
              kind: "array",
              label: "text = s + s",
              chars: true,
              values: ["a", "b", "c", "d", "e", "a", "b", "c", "d", "e"],
              states: { 2: "found", 3: "found", 4: "found", 5: "found", 6: "found" },
              window: { from: 2, to: 6 },
            },
            {
              kind: "array",
              label: "goal",
              chars: true,
              values: ["c", "d", "e", "a", "b"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "calc", left: "'b'", op: "==", right: "'b'", result: "True", verdict: "match" },
            { kind: "answer", label: "return", value: "True", sub: "O(n) time · O(n) space" },
          ],
        },
      ],
    },
  ],
};
