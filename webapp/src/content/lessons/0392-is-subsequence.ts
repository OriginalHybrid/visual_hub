import type { Lesson } from "../../lib/types";

export const isSubsequence: Lesson = {
  question: 392,
  statement:
    "Given two strings `s` and `t`, return `true` if `s` is a subsequence of `t` - that is, if `s` can be obtained from `t` by deleting some characters without reordering the rest.",
  example: {
    input: 's = "abc", t = "ahbgdc"',
    output: "true",
    explanation: "a, b and c appear in t in order at indices 0, 2 and 5.",
  },
  tags: ["Two Pointers", "String", "Greedy"],
  approaches: [
    {
      id: "all-position-combos",
      name: "Try every position choice",
      tagline: "A subsequence is t with positions deleted - so test every way of keeping len(s) positions.",
      time: "O(C(m, n) · n)",
      space: "O(n)",
      pseudocode: [
        "for every choice of len(s) positions in t:",
        "    pick t at those positions",
        "    if the picked string equals s: return True",
        "return False",
      ],
      code: `from itertools import combinations

def is_subsequence(s, t):
    for idx in combinations(range(len(t)), len(s)):
        if "".join(t[i] for i in idx) == s:
            return True
    return False`,
      steps: [
        {
          title: "A subsequence is a position choice",
          body:
            "Keeping a subsequence means choosing some positions of `t` and discarding the rest - order is preserved automatically. With `len(s) = 3` and `len(t) = 6` there are C(6,3) = 20 choices.\n\nThe brute force tests every one of them.",
          pseudoLine: 1,
          codeLine: 4,
          note: {
            kind: "warn",
            title: "The cost explodes",
            text: "C(m, n) grows fast: C(10,5) = 252 already, and for a long t with a long s it is astronomically many choices.",
          },
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c"] },
            { kind: "array", label: "t", chars: true, values: ["a", "h", "b", "g", "d", "c"] },
            {
              kind: "vars",
              items: [
                { name: "len(s)", value: "3" },
                { name: "len(t)", value: "6" },
                { name: "choices", value: "C(6,3) = 20" },
              ],
            },
          ],
        },
        {
          title: "Try (0, 1, 2): picked ahb",
          body:
            "First choice: keep `t[0], t[1], t[2]` → `\"ahb\"`. Compare with `\"abc\"` position by position: `a = a` matches, then `h` vs `b` fails.\n\nOne mismatch rejects the whole choice - move on to the next.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "h", "b", "g", "d", "c"],
              states: { 0: "found", 1: "compare", 2: "active" },
              pointers: [
                { name: "keep0", index: 0 },
                { name: "keep1", index: 1 },
                { name: "keep2", index: 2 },
              ],
            },
            {
              kind: "array",
              label: "picked",
              chars: true,
              values: ["a", "h", "b"],
              states: { 1: "compare" },
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 1: "compare" },
            },
            { kind: "calc", left: "h", op: "==", right: "b", result: "False" },
          ],
        },
        {
          title: "Try (0, 2, 3): picked abg",
          body:
            "A later choice: `t[0], t[2], t[3]` → `\"abg\"`. Now `a = a` and `b = b` match, but the last one fails: `g` vs `c`.\n\nSo close - but a subsequence needs every character, in order.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "h", "b", "g", "d", "c"],
              states: { 0: "found", 1: "out", 2: "found", 3: "compare" },
              pointers: [
                { name: "keep0", index: 0 },
                { name: "keep2", index: 2 },
                { name: "keep3", index: 3 },
              ],
            },
            {
              kind: "array",
              label: "picked",
              chars: true,
              values: ["a", "b", "g"],
              states: { 2: "compare" },
            },
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 2: "compare" },
            },
            { kind: "calc", left: "g", op: "==", right: "c", result: "False" },
          ],
        },
        {
          title: "Try (0, 2, 4): picked abc ✓",
          body:
            "`t[0], t[2], t[4]` → `\"a\", \"b\", \"c\"`. Compare: `a = a`, `b = b`, `c = c` - all three match, so return `True` immediately; the remaining choices are never tried.\n\nFor `s = \"axc\"` no choice could ever match (`x` is not even in `t`), yet the loop would still try all 20 before returning `False`.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "h", "b", "g", "d", "c"],
              states: { 0: "found", 1: "out", 2: "found", 3: "out", 4: "found" },
              pointers: [
                { name: "keep0", index: 0, tone: "mint" },
                { name: "keep2", index: 2, tone: "mint" },
                { name: "keep4", index: 4, tone: "mint" },
              ],
            },
            { kind: "array", label: "picked", chars: true, values: ["a", "b", "c"], states: { 0: "found", 1: "found", 2: "found" } },
            {
              kind: "calc",
              left: "abc",
              op: "==",
              right: "abc",
              result: "True",
              verdict: "match",
              verdictText: "return True",
            },
            { kind: "answer", label: "return", value: "true", sub: "first matching choice found" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers",
      tagline: "Walk t once with j; advance i only when the characters match. If i reaches the end, s is a subsequence.",
      time: "O(m)",
      space: "O(1)",
      pseudocode: [
        "i = 0",
        "for j in range(len(t)):",
        "    if i < len(s) and t[j] == s[i]:",
        "        i += 1",
        "return i == len(s)",
      ],
      code: `def is_subsequence(s, t):
    i = 0
    for j in range(len(t)):
        if i < len(s) and t[j] == s[i]:
            i += 1
    return i == len(s)`,
      steps: [
        {
          title: "i watches s, j walks t",
          body:
            "`i` is the next character of `s` we still need; `j` scans `t` once from left to right. The rule: advance `i` only when the current characters are equal.\n\nStart with both at 0.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c"], pointers: [{ name: "i", index: 0 }] },
            { kind: "array", label: "t", chars: true, values: ["a", "h", "b", "g", "d", "c"], pointers: [{ name: "j", index: 0, tone: "mint" }] },
          ],
        },
        {
          title: "j = 0: a == a → i = 1",
          body:
            "Compare first: `t[0] = 'a'` with `s[0] = 'a'` - equal. The needed character is found, so `i` moves to 1.\n\n`j` moves on regardless; it never goes back.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "found" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "h", "b", "g", "d", "c"],
              states: { 0: "found" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "a", op: "==", right: "a", result: "True", verdict: "match", verdictText: "advance i" },
          ],
        },
        {
          title: "j = 1: h != b → i stays",
          body:
            "`t[1] = 'h'` vs `s[1] = 'b'`: not equal, so `i` stays at 1. `h` is skipped forever.\n\nThat is the greedy rule - a character that does not match the next needed one is useless.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "h", "b", "g", "d", "c"],
              states: { 0: "found", 1: "out" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "h", op: "==", right: "b", result: "False", verdictText: "keep i" },
          ],
        },
        {
          title: "j = 2: b == b → i = 2",
          body:
            "`t[2] = 'b'` matches `s[1] = 'b'`, so `i` becomes 2 - now waiting for `c`.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "h", "b", "g", "d", "c"],
              states: { 0: "found", 1: "out", 2: "found" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
            { kind: "calc", left: "b", op: "==", right: "b", result: "True", verdict: "match", verdictText: "advance i" },
          ],
        },
        {
          title: "j = 3, 4: g and d are skipped",
          body:
            "Both differ from the needed `c`, so `i` stays at 2. Two iterations, zero progress - but `j` keeps moving.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "found", 1: "found", 2: "compare" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "h", "b", "g", "d", "c"],
              states: { 0: "found", 1: "out", 2: "found", 3: "out", 4: "out" },
              pointers: [{ name: "j", index: 4, tone: "mint" }],
            },
            { kind: "calc", left: "d", op: "==", right: "c", result: "False", verdictText: "keep i" },
          ],
        },
        {
          title: "j = 5: c == c → i = 3 = len(s)",
          body:
            "The last character matches the last needed one: `i` becomes 3, which equals `len(s)`.\n\nLine 6 returns `3 == 3` → `True`.",
          pseudoLine: 5,
          codeLine: 6,
          note: {
            kind: "tip",
            title: "Why the i < len(s) guard?",
            text: "Once i == len(s) every character is found - without the guard s[i] would index past the end. The loop could also break early at that moment.",
          },
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "found", 1: "found", 2: "found" },
              pointers: [{ name: "i", index: 2, tone: "mint" }],
            },
            {
              kind: "vars",
              items: [
                { name: "i", value: "3 = len(s)", state: "found" },
                { name: "j", value: "5" },
              ],
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "h", "b", "g", "d", "c"],
              states: { 0: "found", 1: "out", 2: "found", 3: "out", 4: "out", 5: "found" },
              pointers: [{ name: "j", index: 5, tone: "mint" }],
            },
            {
              kind: "calc",
              left: "i = 3",
              op: "==",
              right: "len(s) = 3",
              result: "True",
              verdict: "match",
              verdictText: "s is a subsequence",
            },
            { kind: "answer", label: "return", value: "true", sub: "all of s matched in order" },
          ],
        },
      ],
    },
    {
      id: "iterator-scan",
      name: "Iterator scan",
      tagline: "`c in iter(t)` consumes t up to the next match - so s is a subsequence exactly when every character is found.",
      time: "O(m)",
      space: "O(1)",
      pseudocode: [
        "it = iterator over t",
        "for c in s:",
        "    if c not in it: return False",
        "return True",
      ],
      code: `def is_subsequence(s, t):
    it = iter(t)
    return all(c in it for c in s)`,
      steps: [
        {
          title: "iter(t) is a one-way cursor",
          body:
            "`iter(t)` gives a cursor over `t` that only moves forward. The trick: `c in it` scans from the cursor until it finds `c`, consuming everything it passes - including the match.\n\nChecking every character of `s` that way is exactly a subsequence check.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["a", "b", "c"] },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "h", "b", "g", "d", "c"],
              pointers: [{ name: "it", index: 0, tone: "mint" }],
              caption: "the cursor starts at the left",
            },
          ],
        },
        {
          title: "c = a: found at index 0",
          body:
            "`'a' in it` looks at `t[0] = 'a'` - a match. The cursor moves past it to index 1.\n\nEverything before the cursor is consumed and gone.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "found" },
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "h", "b", "g", "d", "c"],
              states: { 0: "found" },
              pointers: [{ name: "it", index: 1, tone: "mint" }],
            },
            { kind: "calc", left: "a", op: "==", right: "a", result: "True", verdict: "match", verdictText: "consumed through 0" },
          ],
        },
        {
          title: "c = b: skip h, find b at 2",
          body:
            "`'b' in it` scans `h` (not b, consumed) and then finds `b` at index 2. The cursor moves to 3.\n\n`h` was skipped automatically - the greedy part is written for us.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "h", "b", "g", "d", "c"],
              states: { 0: "visited", 1: "out", 2: "found" },
              pointers: [{ name: "it", index: 3, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "skipped", value: "h" }, { name: "matched", value: "b at 2", state: "found" }] },
          ],
        },
        {
          title: "c = c: skip g, d, find c at 5",
          body:
            "`'c' in it` consumes `g` and `d`, then matches `c` at index 5. The cursor is now at the end of `t`.\n\nAll three characters were found, so `all(...)` is `True`.",
          pseudoLine: 3,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["a", "b", "c"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "h", "b", "g", "d", "c"],
              states: { 0: "visited", 1: "out", 2: "visited", 3: "out", 4: "out", 5: "found" },
              pointers: [{ name: "it", index: 5, tone: "mint" }],
            },
            { kind: "calc", left: "c", op: "==", right: "c", result: "True", verdict: "match", verdictText: "consumed through 5" },
          ],
        },
        {
          title: "Return True",
          body:
            "Three `True`s, so `all` returns `True`.\n\nFor `s = \"axc\"` the `'x' in it` would consume the rest of `t` without finding `x` and return `False` - the iterator is exhausted and never refills.",
          pseudoLine: 4,
          codeLine: 3,
          note: {
            kind: "tip",
            title: "Many queries? Binary search.",
            text: "The LeetCode follow-up: with k incoming s strings, precompute positions = {char: sorted indices in t} once, then for each char bisect for the first index after the previous match - O(len(s) · log len(t)) per query.",
          },
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "h", "b", "g", "d", "c"],
              states: { 0: "visited", 1: "out", 2: "visited", 3: "out", 4: "out", 5: "visited" },
            },
            { kind: "answer", label: "return", value: "true", sub: "O(m) time · O(1) extra space" },
          ],
        },
      ],
    },
  ],
};
