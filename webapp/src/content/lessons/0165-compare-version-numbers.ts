import type { Lesson } from "../../lib/types";

export const compareVersionNumbers: Lesson = {
  question: 165,
  statement:
    "Given two version strings `version1` and `version2`, each a list of revisions separated by dots, compare them revision by revision as integers. Return `1` if `version1 > version2`, `-1` if `version1 < version2`, and `0` if they are equal. Leading zeros inside a revision are ignored, and a missing revision counts as `0`.",
  example: {
    input: 'version1 = "1.01", version2 = "1.001"',
    output: "0",
    explanation: 'Both parse to [1, 1] - "01" and "001" are just 1. Likewise "1.0" vs "1.0.0" is 0: the missing revision counts as 0.',
  },
  tags: ["String", "Two Pointers"],
  approaches: [
    {
      id: "split-pad",
      name: "Split + pad with zeros",
      tagline: "Turn each version into a list of ints, pad the shorter list, then compare position by position.",
      time: "O(n + m)",
      space: "O(n + m)",
      pseudocode: [
        "v1 = [int(x) for x in version1.split('.')]",
        "v2 = [int(x) for x in version2.split('.')]",
        "pad the shorter list with zeros",
        "for a, b in zip(v1, v2):",
        "    if a != b:",
        "        return 1 if a > b else -1",
        "return 0",
      ],
      code: `def compare_version(version1, version2):
    v1 = [int(x) for x in version1.split(".")]
    v2 = [int(x) for x in version2.split(".")]
    while len(v1) < len(v2):
        v1.append(0)
    while len(v2) < len(v1):
        v2.append(0)
    for a, b in zip(v1, v2):
        if a != b:
            return 1 if a > b else -1
    return 0`,
      steps: [
        {
          title: "Split and parse version1: [1, 1]",
          body:
            "The most literal reading: a version is a list of integer revisions. `version1 = 1.01` splits on dots into `[1, 01]`.\n\nThen each piece goes through `int()`: `int(01) = 1`. The leading zero simply vanishes - that is the whole trick of this problem.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "version1",
              chars: true,
              values: ["1", ".", "0", "1"],
              states: { 0: "active", 2: "visited", 3: "visited" },
            },
            { kind: "array", label: "v1", values: [1, 1], indexLabels: ["rev 0", "rev 1"] },
            { kind: "vars", items: [{ name: 'int("01")', value: "1", state: "new" }] },
          ],
        },
        {
          title: "Split and parse version2: [1, 1]",
          body:
            "Same for `version2 = 1.001`: it splits into `[1, 001]` and `int(001)` is also 1.\n\nBoth versions are now `[1, 1]` - numeric lists, so `01` vs `001` no longer matters.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "version2",
              chars: true,
              values: ["1", ".", "0", "0", "1"],
              states: { 0: "active", 2: "visited", 3: "visited", 4: "visited" },
            },
            { kind: "array", label: "v2", values: [1, 1], indexLabels: ["rev 0", "rev 1"] },
            { kind: "vars", items: [{ name: 'int("001")', value: "1", state: "new" }] },
          ],
        },
        {
          title: "Pad the shorter list - here nothing to do",
          body:
            "Both lists have length 2, so neither `while` loop appends anything.\n\nPadding matters when the lengths differ: for `1.0` vs `1.0.0`, `v1 = [1, 0]` is shorter, so it becomes `[1, 0, 0]`. A missing revision means 0.",
          pseudoLine: 3,
          codeLine: 4,
          note: {
            kind: "tip",
            title: "Why pad at all?",
            text: "zip() stops at the shorter list. Without padding, the extra revision of the longer version would never be compared.",
          },
          visual: [
            { kind: "array", label: "v1", values: [1, 1] },
            { kind: "array", label: "v2", values: [1, 1] },
            { kind: "vars", items: [{ name: "len(v1)", value: "2" }, { name: "len(v2)", value: "2" }, { name: "appended", value: "none" }] },
          ],
        },
        {
          title: "Revision 0: 1 − 1 = 0 → equal",
          body:
            "Compare the first pair: `a = 1`, `b = 1`. Their difference is `1 - 1 = 0`, so `a != b` is false and we move on.",
          pseudoLine: 4,
          codeLine: 8,
          visual: [
            { kind: "array", label: "v1", values: [1, 1], states: { 0: "compare" }, pointers: [{ name: "a", index: 0 }] },
            { kind: "array", label: "v2", values: [1, 1], states: { 0: "compare" }, pointers: [{ name: "b", index: 0, tone: "mint" }] },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdict: "match", verdictText: "equal → next revision" },
          ],
        },
        {
          title: "Revision 1: 1 − 1 = 0 → equal",
          body:
            "Second pair: `1 - 1 = 0` again. All revisions matched.\n\nIf one had differed, say 2 vs 1, then `2 - 1 = 1 > 0` and the code would return `1` (or `-1` when negative).",
          pseudoLine: 5,
          codeLine: 9,
          visual: [
            { kind: "array", label: "v1", values: [1, 1], states: { 0: "visited", 1: "compare" }, pointers: [{ name: "a", index: 1 }] },
            { kind: "array", label: "v2", values: [1, 1], states: { 0: "visited", 1: "compare" }, pointers: [{ name: "b", index: 1, tone: "mint" }] },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdict: "match", verdictText: "equal → next revision" },
          ],
        },
        {
          title: "Return 0",
          body:
            "No revision differed, so the versions are equal: `1.01` and `1.001` are the same version written differently.",
          pseudoLine: 7,
          codeLine: 11,
          visual: [
            {
              kind: "hash",
              label: "v1 vs v2",
              entries: [
                { key: "rev 0", value: "1 vs 1", state: "found" },
                { key: "rev 1", value: "1 vs 1", state: "found" },
              ],
            },
            { kind: "answer", label: "return", value: "0", sub: "all revisions equal" },
          ],
        },
      ],
    },
    {
      id: "zip-longest",
      name: "Split + zip_longest",
      tagline: "Let itertools do the padding: zip_longest pairs missing revisions with a fill value of 0.",
      time: "O(n + m)",
      space: "O(n + m)",
      pseudocode: [
        "v1 = [int(x) for x in version1.split('.')]",
        "v2 = [int(x) for x in version2.split('.')]",
        "for a, b in zip_longest(v1, v2, fillvalue=0):",
        "    if a != b:",
        "        return 1 if a > b else -1",
        "return 0",
      ],
      code: `from itertools import zip_longest
def compare_version(version1, version2):
    v1 = [int(x) for x in version1.split(".")]
    v2 = [int(x) for x in version2.split(".")]
    for a, b in zip_longest(v1, v2, fillvalue=0):
        if a != b:
            return 1 if a > b else -1
    return 0`,
      steps: [
        {
          title: "Parse both versions",
          body:
            "Same first move: `1.01` becomes `[1, 1]` and `1.001` becomes `[1, 1]`.",
          pseudoLine: 1,
          codeLine: 3,
          visual: [
            { kind: "array", label: "v1", values: [1, 1] },
            { kind: "array", label: "v2", values: [1, 1] },
          ],
        },
        {
          title: "Pair them up: (1, 1), (1, 1)",
          body:
            "`zip_longest` walks both lists at once. Unlike `zip`, it keeps going when one list runs out, filling the missing side with `fillvalue = 0`.\n\nHere both lists are the same length, so the pairs are just `(1, 1)` and `(1, 1)`.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "v1",
              values: [1, 1],
              connectors: [
                { from: 0, to: 0, label: "(1, 1)", tone: "mint" },
                { from: 1, to: 1, label: "(1, 1)", tone: "mint" },
              ],
            },
            { kind: "array", label: "v2", values: [1, 1] },
          ],
        },
        {
          title: "First pair: 1 − 1 = 0 → equal",
          body: "`a = 1`, `b = 1`, difference 0 - no return, loop continues.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "v1", values: [1, 1], states: { 0: "compare" } },
            { kind: "array", label: "v2", values: [1, 1], states: { 0: "compare" } },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdict: "match", verdictText: "equal" },
          ],
        },
        {
          title: "Second pair: 1 − 1 = 0 → equal",
          body: "Same again. The loop ends with no mismatch.",
          pseudoLine: 4,
          codeLine: 6,
          visual: [
            { kind: "array", label: "v1", values: [1, 1], states: { 0: "visited", 1: "compare" } },
            { kind: "array", label: "v2", values: [1, 1], states: { 0: "visited", 1: "compare" } },
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdict: "match", verdictText: "equal" },
          ],
        },
        {
          title: "fillvalue in action: 1.0 vs 1.0.0",
          body:
            "Take `1.0` vs `1.0.0`: `v1 = [1, 0]` and `v2 = [1, 0, 0]`. The third pair has nothing on the left, so `zip_longest` supplies `0`: the pair is `(0, 0)`.\n\n`0 - 0 = 0`, so these versions are equal too - exactly like the earlier padding approach, just automatic.",
          pseudoLine: 3,
          codeLine: 5,
          visual: [
            { kind: "array", label: "v1", values: [1, 0], caption: "no third revision" },
            {
              kind: "array",
              label: "v2",
              values: [1, 0, 0],
              states: { 2: "compare" },
            },
            { kind: "vars", items: [{ name: "third pair", value: "(fill 0, 0)" }] },
            { kind: "calc", left: "0", op: "−", right: "0", result: "0", verdict: "match", verdictText: "missing revision counts as 0" },
          ],
        },
        {
          title: "Return 0",
          body: "Every pair was equal, so the versions are equal.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            { kind: "answer", label: "return", value: "0", sub: "1.01 == 1.001" },
          ],
        },
      ],
    },
    {
      id: "two-pointers",
      name: "Two pointers, no split",
      tagline: "Walk both strings once, building each revision as a number and skipping the dots.",
      time: "O(n + m)",
      space: "O(1)",
      pseudocode: [
        "i = j = 0",
        "while i < len(v1) or j < len(v2):",
        "    num1 = num2 = 0",
        "    while i < len(v1) and v1[i] != '.':",
        "        num1 = num1 * 10 + int(v1[i])",
        "        i += 1",
        "    while j < len(v2) and v2[j] != '.':",
        "        num2 = num2 * 10 + int(v2[j])",
        "        j += 1",
        "    if num1 != num2:",
        "        return 1 if num1 > num2 else -1",
        "    i += 1; j += 1",
        "return 0",
      ],
      code: `def compare_version(version1, version2):
    i = j = 0
    while i < len(version1) or j < len(version2):
        num1 = num2 = 0
        while i < len(version1) and version1[i] != ".":
            num1 = num1 * 10 + int(version1[i])
            i += 1
        while j < len(version2) and version2[j] != ".":
            num2 = num2 * 10 + int(version2[j])
            j += 1
        if num1 != num2:
            return 1 if num1 > num2 else -1
        i += 1
        j += 1
    return 0`,
      steps: [
        {
          title: "Two pointers, i = j = 0",
          body:
            "The optimal version never splits and never stores a list: `i` walks `version1`, `j` walks `version2`, and each round parses one revision on each side.\n\nStart both at the first character.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "version1",
              chars: true,
              values: ["1", ".", "0", "1"],
              pointers: [{ name: "i", index: 0 }],
            },
            {
              kind: "array",
              label: "version2",
              chars: true,
              values: ["1", ".", "0", "0", "1"],
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "vars", items: [{ name: "num1", value: "0" }, { name: "num2", value: "0" }] },
          ],
        },
        {
          title: "Parse version1's revision: 0 × 10 + 1 = 1",
          body:
            "Digits are read left to right with `num1 = num1 * 10 + digit`. Starting from 0 and reading `1` gives `0 × 10 + 1 = 1`.\n\n`i` advances to 1, where the dot stops the inner loop.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "version1",
              chars: true,
              values: ["1", ".", "0", "1"],
              states: { 0: "active", 1: "muted" },
              pointers: [{ name: "i", index: 0 }],
            },
            { kind: "calc", left: "0", op: "× 10 +", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "num1", value: "1", state: "new" }, { name: "i", value: "1 (at the dot)" }] },
          ],
        },
        {
          title: "Parse version2's revision: 0 × 10 + 1 = 1",
          body:
            "The same accumulation on the other string: `num2 = 0 × 10 + 1 = 1`, and `j` stops at its dot.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "version2",
              chars: true,
              values: ["1", ".", "0", "0", "1"],
              states: { 0: "active", 1: "muted" },
              pointers: [{ name: "j", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "0", op: "× 10 +", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "num2", value: "1", state: "new" }, { name: "j", value: "1 (at the dot)" }] },
          ],
        },
        {
          title: "Compare: 1 − 1 = 0 → equal",
          body: "`num1 == num2`, so no return. Both revisions were exactly 1.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdict: "match", verdictText: "equal → continue" },
          ],
        },
        {
          title: "Skip both dots: i = 2, j = 2",
          body:
            "The equal branch advances both pointers by one, stepping over the dots. Now both point at the start of the second revision.",
          pseudoLine: 12,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "version1",
              chars: true,
              values: ["1", ".", "0", "1"],
              states: { 0: "visited", 1: "out", 2: "active" },
              pointers: [{ name: "i", index: 2 }],
            },
            {
              kind: "array",
              label: "version2",
              chars: true,
              values: ["1", ".", "0", "0", "1"],
              states: { 0: "visited", 1: "out", 2: "active" },
              pointers: [{ name: "j", index: 2, tone: "mint" }],
            },
          ],
        },
        {
          title: "Parse version1's second revision: 01 → 1",
          body:
            "Read the `0`: `num1 = 0 × 10 + 0 = 0`. Then read the `1`: `num1 = 0 × 10 + 1 = 1`.\n\nThe leading zero contributed nothing - multiplying by 10 keeps it at 0.",
          pseudoLine: 5,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "version1",
              chars: true,
              values: ["1", ".", "0", "1"],
              states: { 2: "visited", 3: "active" },
              pointers: [{ name: "i", index: 3 }],
            },
            { kind: "calc", left: "0", op: "× 10 +", right: "0", result: "0" },
            { kind: "calc", left: "0", op: "× 10 +", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "num1", value: "1", state: "new" }, { name: "i", value: "4 (end)" }] },
          ],
        },
        {
          title: "Parse version2's second revision: 001 → 1",
          body:
            "Two zeros then a one: `0 × 10 + 0 = 0`, `0 × 10 + 0 = 0`, `0 × 10 + 1 = 1`.\n\nNo matter how many zeros a revision starts with, the number is the same.",
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "version2",
              chars: true,
              values: ["1", ".", "0", "0", "1"],
              states: { 2: "visited", 3: "visited", 4: "active" },
              pointers: [{ name: "j", index: 4, tone: "mint" }],
            },
            { kind: "calc", left: "0", op: "× 10 +", right: "0", result: "0" },
            { kind: "calc", left: "0", op: "× 10 +", right: "1", result: "1" },
            { kind: "vars", items: [{ name: "num2", value: "1", state: "new" }, { name: "j", value: "5 (end)" }] },
          ],
        },
        {
          title: "Compare: 1 − 1 = 0 → equal",
          body: "Equal again, so both pointers step past their (nonexistent) dots to 5 and 6.",
          pseudoLine: 10,
          codeLine: 11,
          visual: [
            { kind: "calc", left: "1", op: "−", right: "1", result: "0", verdict: "match", verdictText: "equal → continue" },
            { kind: "vars", items: [{ name: "i", value: "5" }, { name: "j", value: "6" }] },
          ],
        },
        {
          title: "Both strings exhausted → return 0",
          body:
            "The `while` condition checks `i < len(version1) or j < len(version2)` - both are false, so the loop ends and we return 0.\n\nOne pass over each string, constant extra space: this is the optimal solution.",
          pseudoLine: 13,
          codeLine: 15,
          visual: [
            {
              kind: "array",
              label: "version1",
              chars: true,
              values: ["1", ".", "0", "1"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found" },
            },
            {
              kind: "array",
              label: "version2",
              chars: true,
              values: ["1", ".", "0", "0", "1"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
            },
            { kind: "answer", label: "return", value: "0", sub: "O(n + m) time · O(1) space" },
          ],
        },
      ],
    },
  ],
};
