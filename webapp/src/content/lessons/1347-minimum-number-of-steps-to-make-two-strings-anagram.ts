import type { Lesson } from "../../lib/types";

export const minimumNumberOfStepsToMakeTwoStringsAnagram: Lesson = {
  question: 1347,
  statement:
    "You are given two strings of the same length, `s` and `t`. In one step you can choose any character of `t` and replace it with another character. Return the minimum number of steps to make `t` an anagram of `s`.",
  example: {
    input: 's = "bab", t = "aba"',
    output: "1",
    explanation: "Replace the first 'a' of t with b: t becomes 'bba', an anagram of 'bab'.",
  },
  tags: ["Hash Table", "String", "Counting"],
  approaches: [
    {
      id: "brute-force",
      name: "Brute force matching",
      tagline: "For each character of s, pull an equal character out of a copy of t and count the ones that find no partner.",
      time: "O(n²)",
      space: "O(n)",
      pseudocode: [
        "remaining = list(t)",
        "steps = 0",
        "for ch in s:",
        "    if ch in remaining:",
        "        remaining.remove(ch)",
        "    else:",
        "        steps += 1",
        "return steps",
      ],
      code: `def min_steps(s, t):
    remaining = list(t)
    steps = 0
    for ch in s:
        if ch in remaining:
            remaining.remove(ch)
        else:
            steps += 1
    return steps`,
      steps: [
        {
          title: "Pair s against a copy of t",
          body:
            "An anagram has the same characters with the same counts. The literal plan: for each character of `s`, take an equal character out of `t`.\n\n`remaining` is a mutable copy of `t`, and `steps` counts characters of `s` that find no partner - each one forces a replacement in `t`.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["b", "a", "b"] },
            { kind: "array", label: "remaining = list(t)", chars: true, values: ["a", "b", "a"] },
            { kind: "vars", items: [{ name: "steps", value: "0" }] },
          ],
        },
        {
          title: "ch = b: look it up",
          body:
            "The first character is `s[0] = 'b'`. Scan `remaining` for an equal character: the `b` sits at index 1.\n\nThe membership test is true - but nothing is removed yet.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "b"],
              states: { 0: "active" },
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "remaining",
              chars: true,
              values: ["a", "b", "a"],
              states: { 1: "compare" },
              caption: "b found at index 1",
            },
            { kind: "vars", items: [{ name: "'b' in remaining", value: "true", state: "found" }] },
          ],
        },
        {
          title: "Found → remove one b",
          body:
            "`remaining.remove('b')` deletes that occurrence: `remaining` becomes `['a', 'a']`. The pair `s[0]` with that `b` is settled, so no step is charged.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["b", "a", "b"], states: { 0: "visited" } },
            { kind: "array", label: "remaining", chars: true, values: ["a", "a"], caption: "one b taken out" },
            {
              kind: "vars",
              items: [
                { name: "steps", value: "0" },
                { name: "len(remaining)", value: "2" },
              ],
            },
          ],
        },
        {
          title: "ch = a: look again",
          body:
            "Next character is `s[1] = 'a'`. `remaining` still holds two `a`s, so the membership test succeeds again.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "b"],
              states: { 0: "visited", 1: "active" },
              pointers: [{ name: "i", index: 1 }],
            },
            {
              kind: "array",
              label: "remaining",
              chars: true,
              values: ["a", "a"],
              states: { 0: "compare" },
              caption: "the first a will be removed",
            },
            { kind: "vars", items: [{ name: "'a' in remaining", value: "true", state: "found" }] },
          ],
        },
        {
          title: "Remove that a",
          body:
            "Remove one `a`: `remaining` shrinks to `['a']`. Two characters of `s` are now matched, still with zero replacements.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "b"],
              states: { 0: "visited", 1: "visited" },
            },
            { kind: "array", label: "remaining", chars: true, values: ["a"] },
            {
              kind: "vars",
              items: [
                { name: "steps", value: "0" },
                { name: "len(remaining)", value: "1" },
              ],
            },
          ],
        },
        {
          title: "ch = b: no b left",
          body:
            "Third character is `s[2] = 'b'`, but `remaining` is `['a']` - there is no `b` to pair with. The `if` fails and control moves to the `else` branch.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "b"],
              states: { 0: "visited", 1: "visited", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "remaining",
              chars: true,
              values: ["a"],
              states: { 0: "muted" },
              caption: "no b here",
            },
            { kind: "vars", items: [{ name: "'b' in remaining", value: "false", state: "muted" }] },
          ],
        },
        {
          title: "Charge one replacement",
          body:
            "This `b` of `s` has no partner in `t`, so one character of `t` must be replaced by a `b`: `steps = 0 + 1 = 1`.\n\nThe leftover `a` is exactly the character that gets overwritten.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            { kind: "array", label: "s", chars: true, values: ["b", "a", "b"], states: { 2: "found" } },
            {
              kind: "array",
              label: "remaining",
              chars: true,
              values: ["a"],
              states: { 0: "out" },
              caption: "leftover - will be replaced",
            },
            { kind: "calc", left: "0", op: "+", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "steps", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Return steps = 1",
          body:
            "The loop is over - every character either found a partner or was charged. `return steps` gives **1**.\n\n`in` and `remove` rescan the list each time, so this is O(n²): the next approach counts instead of searching.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "b"],
              states: { 0: "visited", 1: "visited", 2: "visited" },
            },
            { kind: "array", label: "remaining", chars: true, values: ["a"], states: { 0: "out" } },
            { kind: "answer", label: "return", value: "1", sub: "one character of t must become b" },
          ],
        },
      ],
    },
    {
      id: "counter-difference",
      name: "Counter difference",
      tagline: "Count both strings, subtract the maps: every positive leftover is one replacement.",
      time: "O(n)",
      space: "O(k)",
      pseudocode: [
        "count_s = Counter(s)",
        "count_t = Counter(t)",
        "diff = count_s - count_t      # only positive leftovers survive",
        "return sum(diff.values())",
      ],
      code: `from collections import Counter

def min_steps(s, t):
    count_s = Counter(s)
    count_t = Counter(t)
    diff = count_s - count_t
    return sum(diff.values())`,
      steps: [
        {
          title: "Count s: b×2, a×1",
          body:
            "`Counter(s)` tallies every character of `s`: `b` twice, `a` once. A replacement changes which character occupies a slot, never how many slots exist - so these counts are the target `t` must reach.",
          pseudoLine: 1,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["b", "a", "b"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "hash", label: "count_s", entries: [{ key: "b", value: "2" }, { key: "a", value: "1" }] },
          ],
        },
        {
          title: "Count t: a×2, b×1",
          body:
            "The same tally for `t = 'aba'`: `a` twice, `b` once. Compared with `count_s`, `t` has one `a` too many and one `b` too few.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "t",
              chars: true,
              values: ["a", "b", "a"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            {
              kind: "hash",
              label: "count_s",
              entries: [
                { key: "b", value: "2", state: "muted" },
                { key: "a", value: "1", state: "muted" },
              ],
            },
            { kind: "hash", label: "count_t", entries: [{ key: "a", value: "2" }, { key: "b", value: "1" }] },
          ],
        },
        {
          title: "Subtract b: 2 − 1 = 1",
          body:
            "`count_s - count_t` works letter by letter: for `b`, `2 − 1 = 1`. A positive difference means `s` wants more `b`s than `t` has - each surplus needs one replacement.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            { kind: "calc", label: "b", left: "2", op: "−", right: "1", result: "1" },
            { kind: "hash", label: "diff so far", entries: [{ key: "b", value: "1", state: "new" }] },
          ],
        },
        {
          title: "Subtract a: 1 − 2 = −1",
          body:
            "For `a`: `1 − 2 = −1`. Negative means `t` has an extra `a` - and that surplus is exactly what gets overwritten. `Counter` subtraction drops non-positive results, so `a` vanishes from the difference.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              label: "a",
              left: "1",
              op: "−",
              right: "2",
              result: "−1",
              verdict: "too-small",
              verdictText: "negative → dropped",
            },
            { kind: "hash", label: "diff so far", entries: [{ key: "b", value: "1", state: "found" }] },
            { kind: "vars", items: [{ name: "diff[a]", value: "−1 → dropped", state: "muted" }] },
          ],
        },
        {
          title: "Why the positives are enough",
          body:
            "The strings have equal length, so the positive surplus and the negative deficit always balance: `1 + (−1) = 0`.\n\nEvery surplus `b` is paid for by some surplus `a` on the other side - summing the positives counts the replacements exactly.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "calc",
              left: "1",
              op: "+",
              right: "−1",
              result: "0",
              verdict: "match",
              verdictText: "surpluses and deficits cancel",
            },
            { kind: "vars", items: [{ name: "positive total", value: "1", state: "found" }] },
          ],
        },
        {
          title: "Sum → 1 step",
          body:
            "`sum(diff.values()) = 1`. Time is O(n) for counting, space O(k) for the maps - k distinct letters, at most 26.\n\nThe next approach keeps the same idea but pins it into 26 fixed slots.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "vars", items: [{ name: "sum(diff.values())", value: "1", state: "found" }] },
            { kind: "answer", label: "return", value: "1", sub: "one b missing in t" },
          ],
        },
      ],
    },
    {
      id: "fixed-count-array",
      name: "Fixed 26-slot count array",
      tagline: "Same difference idea, but indexed by ord(ch) - ord('a') in a constant-size list.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "diff = [0] * 26",
        "for ch in s:",
        "    diff[ord(ch) - ord('a')] += 1",
        "for ch in t:",
        "    diff[ord(ch) - ord('a')] -= 1",
        "return sum(d for d in diff if d > 0)",
      ],
      code: `def min_steps(s, t):
    diff = [0] * 26
    for ch in s:
        diff[ord(ch) - ord('a')] += 1
    for ch in t:
        diff[ord(ch) - ord('a')] -= 1
    return sum(d for d in diff if d > 0)`,
      steps: [
        {
          title: "26 slots, one per letter",
          body:
            "Replace the dictionary with a fixed list of 26 counters: index 0 is `a`, 1 is `b`, ... 25 is `z`.\n\nEverything starts at 0, and memory stays constant no matter how long the strings are.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [
                0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
              ],
              indexLabels: [
                "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m",
                "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
              ],
              caption: "one counter per letter",
            },
          ],
        },
        {
          title: "Map 'b' to slot 1",
          body:
            "A character's slot is `ord(ch) - ord('a')`: compute `ord('b') - ord('a') = 98 - 97 = 1`.\n\nThis arithmetic replaces the hash lookup entirely - the index is computed, not searched.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [
                0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
              ],
              indexLabels: [
                "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m",
                "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
              ],
              states: { 1: "active" },
              caption: "slot of 'b'",
            },
            { kind: "calc", label: "ord(ch) − ord('a')", left: "'b'", op: "−", right: "'a'", result: "1" },
          ],
        },
        {
          title: "Add s = 'bab' → a:1, b:2",
          body:
            "Walk `s` and bump each slot: `b` → 1, `a` → 1, `b` → 2. Afterwards `diff[0] = 1` and `diff[1] = 2`; every other slot is untouched.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [
                1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
              ],
              indexLabels: [
                "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m",
                "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
              ],
              states: { 0: "found", 1: "found" },
              caption: "counts of s",
            },
            {
              kind: "vars",
              items: [
                { name: "diff[a]", value: "1" },
                { name: "diff[b]", value: "2" },
              ],
            },
          ],
        },
        {
          title: "Subtract t = 'aba' → a:−1, b:1",
          body:
            "Walk `t` and decrement: `a` twice (1 → 0 → −1) and `b` once (2 → 1).\n\nNow each slot is `count_s − count_t`: `a` is negative (t has too many), `b` is positive (t has too few).",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [
                -1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
              ],
              indexLabels: [
                "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m",
                "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
              ],
              states: { 0: "compare", 1: "found" },
              caption: "count_s − count_t",
            },
            {
              kind: "calc",
              label: "a",
              left: "1",
              op: "−",
              right: "2",
              result: "−1",
              verdict: "too-small",
              verdictText: "t has one extra a",
            },
            { kind: "vars", items: [{ name: "diff[b]", value: "2 − 1 = 1", state: "found" }] },
          ],
        },
        {
          title: "Keep only the positive slots",
          body:
            "A positive slot is a character `t` lacks; a negative slot is a character `t` has in surplus. Every surplus is consumed by a replacement, so only positives are summed.\n\nHere `a` (−1) is ignored and `b` (1) counts.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "diff",
              values: [
                -1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
              ],
              indexLabels: [
                "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m",
                "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z",
              ],
              states: { 0: "out", 1: "found" },
              caption: "out = ignored · found = counted",
            },
          ],
        },
        {
          title: "Sum → 1",
          body:
            "`sum(d for d in diff if d > 0) = 1`.\n\nTwo linear passes plus a fixed 26-slot scan: O(n) time, O(1) space - the optimal shape for this problem.",
          pseudoLine: 6,
          codeLine: 7,
          visual: [
            { kind: "answer", label: "return", value: "1", sub: "O(n) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
