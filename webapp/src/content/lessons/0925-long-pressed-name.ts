import type { Lesson } from "../../lib/types";

export const longPressedName: Lesson = {
  question: 925,
  statement:
    "While typing a name, some keys may be held down, so `typed` can contain extra copies of a character. Given `name` and `typed`, return `true` if `typed` could be `name` with some characters long-pressed.",
  example: {
    input: 'name = "alex", typed = "aaleex"',
    output: "true",
    explanation: "The extra a and e are long presses - the letters still appear in order a, l, e, x.",
  },
  tags: ["String", "Two Pointers"],
  approaches: [
    {
      id: "run-length-groups",
      name: "Run-length groups",
      tagline: "Split both strings into runs of equal letters, then check typed's runs are never shorter.",
      time: "O(n + m)",
      space: "O(n + m)",
      pseudocode: [
        "runs(s): walk s, extend the last [char, count] or start a new one",
        "rn = runs(name)",
        "rt = runs(typed)",
        "if the letters of rn and rt differ: return False",
        "for each pair (name count n, typed count t):",
        "    if t < n: return False",
        "return True",
      ],
      code: `def is_long_pressed_name(name, typed):
    def runs(s):
        out = []
        for ch in s:
            if out and out[-1][0] == ch:
                out[-1][1] += 1
            else:
                out.append([ch, 1])
        return out
    rn, rt = runs(name), runs(typed)
    if [c for c, _ in rn] != [c for c, _ in rt]:
        return False
    return all(t >= n for (_, n), (_, t) in zip(rn, rt))`,
      steps: [
        {
          title: "Compress both strings into runs",
          body:
            "A long press only repeats a letter - it never reorders anything. So `typed` is valid exactly when its runs have the same letters in the same order, and each run is at least as long as the matching run of `name`.\n\nBuild runs `[letter, count]` for both strings and compare them run by run.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "name", chars: true, values: ["a", "l", "e", "x"] },
            { kind: "array", label: "typed", chars: true, values: ["a", "a", "l", "e", "e", "x"] },
            { kind: "vars", items: [{ name: "rn", value: "[]" }, { name: "rt", value: "[]" }] },
          ],
        },
        {
          title: "name: the a run has 1 press",
          body:
            "Walk `name` from the left. `'a'` starts the first run, so it is stored as `[a, 1]`. The next letter decides: same letter extends the run, a different letter starts a new one.",
          pseudoLine: 1,
          codeLine: 8,
          visual: [
            { kind: "array", label: "name", chars: true, values: ["a", "l", "e", "x"], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "a" },
                { name: "last run", value: "[a, 1]", state: "new" },
              ],
            },
          ],
        },
        {
          title: "name runs: a1 l1 e1 x1",
          body: "Every letter differs from the previous one, so no run ever grows: `[[a,1],[l,1],[e,1],[x,1]]`.",
          pseudoLine: 2,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "name",
              chars: true,
              values: ["a", "l", "e", "x"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            {
              kind: "hash",
              label: "rn",
              entries: [
                { key: "a", value: "1" },
                { key: "l", value: "1" },
                { key: "e", value: "1" },
                { key: "x", value: "1" },
              ],
            },
          ],
        },
        {
          title: "typed: the a run is a a → 2",
          body:
            "Now walk `typed`. Its first run is `aa` - two identical cells in a row, so the count is 2.\n\nA long press may only make a run longer, never shorter, so 2 will have to be at least name's 1.",
          pseudoLine: 1,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "typed",
              chars: true,
              values: ["a", "a", "l", "e", "e", "x"],
              states: { 0: "visited", 1: "active" },
              window: { from: 0, to: 1 },
            },
            {
              kind: "vars",
              items: [
                { name: "ch", value: "a" },
                { name: "count", value: "1 + 1 = 2", state: "new" },
              ],
            },
          ],
        },
        {
          title: "typed runs: a2 l1 e2 x1",
          body: "The full run list for `aaleex` is `[[a,2],[l,1],[e,2],[x,1]]`. Note `e` also got an extra press.",
          pseudoLine: 3,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "typed",
              chars: true,
              values: ["a", "a", "l", "e", "e", "x"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited", 4: "visited", 5: "visited" },
            },
            {
              kind: "hash",
              label: "rt",
              entries: [
                { key: "a", value: "2" },
                { key: "l", value: "1" },
                { key: "e", value: "2" },
                { key: "x", value: "1" },
              ],
            },
          ],
        },
        {
          title: "Same letters, same order",
          body: "Compare the letter sequences: `[a, l, e, x]` versus `[a, l, e, x]`. They are equal, so the function does not return False here.",
          pseudoLine: 4,
          codeLine: 11,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "rn letters", value: "a l e x" },
                { name: "rt letters", value: "a l e x" },
                { name: "equal", value: "yes" },
              ],
            },
          ],
        },
        {
          title: "Every typed count is at least name's",
          body:
            "Pair the runs and compare the counts: `a: 2 ≥ 1`, `l: 1 ≥ 1`, `e: 2 ≥ 1`, `x: 1 ≥ 1`. All four pass - each extra press is a legal repeat.",
          pseudoLine: 6,
          codeLine: 13,
          note: {
            kind: "tip",
            title: "Why counts, not equality",
            text: "typed may have more presses than name, so the test is t >= n. A shorter run would mean a letter was skipped.",
          },
          visual: [
            {
              kind: "hash",
              label: "typed ≥ name",
              entries: [
                { key: "a", value: "2 ≥ 1", state: "found" },
                { key: "l", value: "1 ≥ 1", state: "found" },
                { key: "e", value: "2 ≥ 1", state: "found" },
                { key: "x", value: "1 ≥ 1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Return True",
          body: "Letter order matches and no run is shorter, so `typed` is `name` with long presses: `true`.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            { kind: "answer", label: "return", value: "true", sub: "alex → aaleex is a valid long press" },
          ],
        },
      ],
    },
    {
      id: "regex-runs",
      name: "Regex from runs",
      tagline: "Each run of the name becomes c+, then the whole pattern must match typed.",
      time: "O(n + m)",
      space: "O(n)",
      pseudocode: [
        "pattern = ''",
        "for each run of letter c in name:",
        "    pattern += c + '+'",
        "if pattern does not fully match typed: return False",
        "return True",
      ],
      code: `import re
from itertools import groupby

def is_long_pressed_name(name, typed):
    pattern = "".join(c + "+" for c, _ in groupby(name))
    return re.fullmatch(pattern, typed) is not None`,
      steps: [
        {
          title: "Turn the name into a pattern",
          body:
            "Each run of a letter `c` in `name` is allowed to appear as `c+` in `typed` - one or more copies. So the whole name can be compiled into a regular expression.\n\nStart with an empty pattern.",
          pseudoLine: 1,
          codeLine: 5,
          visual: [
            { kind: "array", label: "name", chars: true, values: ["a", "l", "e", "x"] },
            { kind: "vars", items: [{ name: "pattern", value: '""' }] },
          ],
        },
        {
          title: 'First run a → pattern "a+"',
          body: "`groupby(name)` yields the first run: letter `a`, one character. Append `a+`, meaning \"at least one a\".",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            { kind: "array", label: "name", chars: true, values: ["a", "l", "e", "x"], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "run", value: "a" },
                { name: "pattern", value: '"a+"', state: "new" },
              ],
            },
          ],
        },
        {
          title: "All runs → a+l+e+x+",
          body: "The remaining runs `l`, `e`, `x` are appended the same way. The final pattern is `a+l+e+x+`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "name",
              chars: true,
              values: ["a", "l", "e", "x"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "visited" },
            },
            { kind: "vars", items: [{ name: "pattern", value: '"a+l+e+x+"', state: "found" }] },
          ],
        },
        {
          title: "a+ consumes aa → 2 ≥ 1",
          body:
            "`a+` matches greedily at the start of `aaleex`: it eats both `a`s. Count them first: 2 presses. The pattern needs at least 1, and `2 ≥ 1` - accepted.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "typed",
              chars: true,
              values: ["a", "a", "l", "e", "e", "x"],
              states: { 0: "visited", 1: "active" },
              window: { from: 0, to: 1 },
            },
            { kind: "vars", items: [{ name: "consumed", value: "2" }, { name: "needs", value: "≥ 1" }] },
            { kind: "hash", label: "match", entries: [{ key: "a+", value: "2 ≥ 1 ✓", state: "found" }] },
          ],
        },
        {
          title: "e+ consumes ee → 2 ≥ 1",
          body:
            "After `l`, the `e+` part eats both `e`s: 2 presses against a minimum of 1. Accepted too.\n\n`l+` and `x+` each consume exactly one letter.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "typed",
              chars: true,
              values: ["a", "a", "l", "e", "e", "x"],
              states: { 3: "visited", 4: "active" },
              window: { from: 3, to: 4 },
            },
            { kind: "vars", items: [{ name: "consumed", value: "2" }, { name: "needs", value: "≥ 1" }] },
            {
              kind: "hash",
              label: "match",
              entries: [
                { key: "a+", value: "2 ≥ 1", state: "found" },
                { key: "l+", value: "1 ≥ 1", state: "found" },
                { key: "e+", value: "2 ≥ 1", state: "found" },
                { key: "x+", value: "1 ≥ 1", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Full match → True",
          body: "`re.fullmatch` requires the entire string to match: the pattern consumed every character of `typed` and nothing is left over. Return `true`.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "typed",
              chars: true,
              values: ["a", "a", "l", "e", "e", "x"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
            },
            { kind: "answer", label: "return", value: "true" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers",
      tagline: "Walk typed once, advancing in name on a match and allowing repeats only of the previous typed letter.",
      time: "O(n + m)",
      space: "O(1)",
      pseudocode: [
        "i = 0    # how much of name is matched",
        "for j in 0..len(typed)-1:",
        "    if i < len(name) and name[i] == typed[j]:",
        "        i += 1",
        "    elif j == 0 or typed[j] != typed[j - 1]:",
        "        return False",
        "return i == len(name)",
      ],
      code: `def is_long_pressed_name(name, typed):
    i = 0
    for j in range(len(typed)):
        if i < len(name) and name[i] == typed[j]:
            i += 1
        elif j == 0 or typed[j] != typed[j - 1]:
            return False
    return i == len(name)`,
      steps: [
        {
          title: "One pointer in each string",
          body:
            "`i` marks how much of `name` is matched, `j` walks `typed` once. A match advances `i`; a repeat of the previous typed letter is allowed; anything else fails.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "name",
              chars: true,
              values: ["a", "l", "e", "x"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "typed",
              chars: true,
              values: ["a", "a", "l", "e", "e", "x"],
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "i", value: "0" }, { name: "j", value: "0" }] },
          ],
        },
        {
          title: "j = 0: a vs a",
          body: "Compare `name[0] = 'a'` with `typed[0] = 'a'` - equal. The condition `i < len(name) and name[i] == typed[j]` is true.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "name",
              chars: true,
              values: ["a", "l", "e", "x"],
              states: { 0: "compare" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "typed",
              chars: true,
              values: ["a", "a", "l", "e", "e", "x"],
              states: { 0: "compare" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "name[i]", value: "a" }, { name: "typed[j]", value: "a" }, { name: "equal", value: "yes" }] },
          ],
        },
        {
          title: "Equal → i advances to 1",
          body: "Consume the match: `i = 1`. `j` moves on automatically with the loop.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "name",
              chars: true,
              values: ["a", "l", "e", "x"],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "typed",
              chars: true,
              values: ["a", "a", "l", "e", "e", "x"],
              states: { 0: "visited" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
          ],
        },
        {
          title: "j = 1: a vs l → mismatch",
          body: "`typed[1] = 'a'` but `name[1] = 'l'`. Not equal, so the first branch fails. Before rejecting, check whether this `a` is just a long press.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "name",
              chars: true,
              values: ["a", "l", "e", "x"],
              states: { 0: "found", 1: "compare" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "typed",
              chars: true,
              values: ["a", "a", "l", "e", "e", "x"],
              states: { 0: "visited", 1: "compare" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "name[i]", value: "l" }, { name: "typed[j]", value: "a" }, { name: "equal", value: "no" }] },
          ],
        },
        {
          title: "typed[1] == typed[0] → repeat, skip",
          body:
            "Compare with the previous typed letter: `'a' == 'a'`. It repeats a letter already handled, so the `elif` is false too - skip it without touching `i`.\n\nIf it had been a brand-new letter, the function would return false here.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "name",
              chars: true,
              values: ["a", "l", "e", "x"],
              states: { 0: "found", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "typed",
              chars: true,
              values: ["a", "a", "l", "e", "e", "x"],
              states: { 0: "found", 1: "found" },
              pointers: [{ name: "j", index: 1, tone: "mint" }],
              connectors: [{ from: 0, to: 1, label: "repeat", tone: "muted" }],
            },
          ],
        },
        {
          title: "j = 2: l == l → i = 2",
          body: "Now `typed[2] = 'l'` matches `name[1] = 'l'`, so `i` moves to 2.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "name",
              chars: true,
              values: ["a", "l", "e", "x"],
              states: { 0: "found", 1: "found", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "typed",
              chars: true,
              values: ["a", "a", "l", "e", "e", "x"],
              states: { 0: "visited", 1: "visited", 2: "found" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
          ],
        },
        {
          title: "j = 3: e == e → i = 3",
          body: "`typed[3] = 'e'` matches `name[2] = 'e'`, so `i` moves to 3.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "name",
              chars: true,
              values: ["a", "l", "e", "x"],
              states: { 0: "found", 1: "found", 2: "found", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "typed",
              chars: true,
              values: ["a", "a", "l", "e", "e", "x"],
              states: { 0: "visited", 1: "visited", 2: "visited", 3: "found" },
              pointers: [{ name: "j", index: 3, tone: "mint" }],
            },
          ],
        },
        {
          title: "j = 4: e vs x → mismatch",
          body: "`typed[4] = 'e'` but `name[3] = 'x'`. Mismatch again - check the previous typed letter before failing.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "name",
              chars: true,
              values: ["a", "l", "e", "x"],
              states: { 3: "compare" },
              pointers: [{ name: "i", index: 3 }],
            },
            {
              kind: "array",
              label: "typed",
              chars: true,
              values: ["a", "a", "l", "e", "e", "x"],
              states: { 3: "visited", 4: "compare" },
              pointers: [{ name: "j", index: 4, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "name[i]", value: "x" }, { name: "typed[j]", value: "e" }, { name: "equal", value: "no" }] },
          ],
        },
        {
          title: "typed[4] == typed[3] → repeat, skip",
          body: "`'e' == 'e'`, so this is the second press of the earlier `e` - allowed. Skip it.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "typed",
              chars: true,
              values: ["a", "a", "l", "e", "e", "x"],
              states: { 3: "found", 4: "found" },
              pointers: [{ name: "j", index: 4, tone: "mint" }],
              connectors: [{ from: 3, to: 4, label: "repeat", tone: "muted" }],
            },
            {
              kind: "array",
              label: "name",
              chars: true,
              values: ["a", "l", "e", "x"],
              states: { 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
          ],
        },
        {
          title: "j = 5: x == x → i = 4",
          body: "The last typed letter `x` matches `name[3] = 'x'`, so `i = 4` - the entire name is matched.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "name",
              chars: true,
              values: ["a", "l", "e", "x"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: "typed",
              chars: true,
              values: ["a", "a", "l", "e", "e", "x"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found", 5: "found" },
              pointers: [{ name: "j", index: 5, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "i", value: "4" }, { name: "j", value: "5" }] },
          ],
        },
        {
          title: "Loop ends: i == len(name) → True",
          body: "After the last character, check `i == len(name)`: `4 == 4` → true. Every letter was matched and every extra press was a legal repeat.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "i", value: "4" },
                { name: "len(name)", value: "4" },
                { name: "4 == 4", value: "yes" },
              ],
            },
            { kind: "answer", label: "return", value: "true", sub: "O(n + m) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
