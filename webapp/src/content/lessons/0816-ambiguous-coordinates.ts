import type { Lesson } from "../../lib/types";

export const ambiguousCoordinates: Lesson = {
  question: 816,
  statement:
    "A coordinate like `(1, 23)` or `(1.2, 3)` had its comma, space, and decimal points removed, leaving only digits inside the parentheses - e.g. `\"(123)\"`. Given the stripped string `s`, return all possible original coordinate strings of the form `(x, y)`. A number is valid when it has no leading zeros (unless it is exactly `0`) and its fractional part does not end in 0.",
  example: {
    input: 's = "(123)"',
    output: '["(1, 2.3)", "(1, 23)", "(1.2, 3)", "(12, 3)"]',
    explanation: "Split the digits as 1 | 23 or 12 | 3, and each side may carry at most one decimal point.",
  },
  tags: ["String", "Backtracking", "Enumeration"],
  approaches: [
    {
      id: "every-dot",
      name: "Every dot, then validate",
      tagline: "Enumerate every split and every dot placement, and keep the pairs whose numbers are valid.",
      time: "O(n⁴)",
      space: "O(n)",
      pseudocode: [
        "digits = s without the parentheses",
        "result = []",
        "for every split i of digits:",
        "    left, right = digits[:i], digits[i:]",
        "    for a in forms(left), b in forms(right):",
        "        if valid(a) and valid(b):",
        "            result.append(\"(a, b)\")",
        "forms(part) = part plus every part[:d] + \".\" + part[d:]",
        "valid(num) = no leading zero unless \"0\", and no fraction ending in \"0\"",
        "return result",
      ],
      code: `def ambiguous_coordinates(s):
    digits = s[1:-1]
    result = []
    for i in range(1, len(digits)):
        left, right = digits[:i], digits[i:]
        for a in forms(left):
            for b in forms(right):
                if valid(a) and valid(b):
                    result.append(f"({a}, {b})")
    return result

def forms(part):
    return [part] + [part[:d] + "." + part[d:] for d in range(1, len(part))]

def valid(num):
    whole, _, frac = num.partition(".")
    if len(whole) > 1 and whole[0] == "0":
        return False
    return not frac.endswith("0")`,
      steps: [
        {
          title: "Keep only the digits",
          body:
            "The parentheses always stay at the ends - everything interesting happens between them. So peel them off and work with `digits = \"123\"`.\n\nEvery answer will be re-wrapped as `(left, right)` at the end.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "s",
              chars: true,
              values: ["(", "1", "2", "3", ")"],
              states: { 0: "muted", 4: "muted" },
              window: { from: 1, to: 3 },
              caption: 'digits = "123"',
            },
          ],
        },
        {
          title: "Split at i = 1: 1 | 23",
          body:
            "The comma can sit after any digit except the last, so the first split is `left = \"1\"`, `right = \"23\"`.\n\nEach side then independently decides whether to carry a decimal point.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "left = digits[:1]", values: ["1"], states: { 0: "active" } },
            { kind: "array", label: "right = digits[1:]", values: ["2", "3"] },
          ],
        },
        {
          title: "Forms: 1 → [1], 23 → [23, 2.3]",
          body:
            "`forms(part)` lists the part as-is plus every version with one dot inserted: for `\"23\"` that is `23` and `2.3`.\n\nSo this split has 1 × 2 = 2 candidate pairs to validate.",
          pseudoLine: 5,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "forms()",
              entries: [
                { key: "forms(1)", value: "1" },
                { key: "forms(23)", value: "23, 2.3", state: "new" },
              ],
            },
          ],
        },
        {
          title: "Validate 23 and 2.3",
          body:
            "For `23`: the whole part is `\"23\"`, which does not start with 0 → valid. For `2.3`: whole `\"2\"` (fine) and fraction `\"3\"`, which does not end in 0 → valid.\n\nBoth checks come before any formatting - a pair is only printed if both numbers pass.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "23: whole", value: "23" },
                { name: "23: leading 0?", value: "no" },
                { name: "2.3: whole", value: "2" },
                { name: "2.3: frac", value: "3" },
                { name: "2.3: frac ends 0?", value: "no" },
              ],
            },
          ],
        },
        {
          title: "Append (1, 23) and (1, 2.3)",
          body:
            "Both candidates are valid, so both are formatted and appended. Order within the list does not matter - LeetCode accepts any order.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["(1, 23)", "(1, 2.3)"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: "Split at i = 2: 12 | 3",
          body:
            "Now the comma moves one digit right: `left = \"12\"`, `right = \"3\"`. Their forms are `12, 1.2` and just `3`.\n\nAgain 2 candidate pairs.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            { kind: "array", label: "left = digits[:2]", values: ["1", "2"], states: { 1: "active" } },
            { kind: "array", label: "right = digits[2:]", values: ["3"] },
            { kind: "vars", items: [{ name: "forms(12)", value: "12, 1.2" }, { name: "forms(3)", value: "3" }] },
          ],
        },
        {
          title: "Validate 12, 1.2 and 3",
          body:
            "`12` has no leading zero → valid. `1.2` has whole `1` and fraction `2` → valid. `3` is a single digit → valid.\n\nEverything passes again.",
          pseudoLine: 6,
          codeLine: 8,
          visual: [
            {
              kind: "hash",
              label: "valid()",
              entries: [
                { key: "12", value: "no leading 0 → valid", state: "found" },
                { key: "1.2", value: "whole 1, frac 2 → valid", state: "found" },
                { key: "3", value: "valid", state: "found" },
              ],
            },
          ],
        },
        {
          title: "Append (12, 3) and (1.2, 3)",
          body:
            "The result now holds four coordinates - every possible original string for `\"(123)\"`.",
          pseudoLine: 7,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["(1, 23)", "(1, 2.3)", "(12, 3)", "(1.2, 3)"],
              states: { 0: "found", 1: "found", 2: "active", 3: "active" },
            },
          ],
        },
        {
          title: "Return all four",
          body:
            "The loops are exhausted, so return the list. This version tries every dot placement blindly and validates afterwards - correct, but it builds many strings that get thrown away.",
          pseudoLine: 10,
          codeLine: 10,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["(1, 23)", "(1, 2.3)", "(12, 3)", "(1.2, 3)"]',
              sub: "any order is accepted",
            },
          ],
        },
      ],
    },
    {
      id: "split-positions",
      name: "Split positions + generator",
      tagline: "For each split, generate only valid numbers per half - never build an invalid string at all.",
      time: "O(n⁴)",
      space: "O(n)",
      pseudocode: [
        "digits = s without the parentheses",
        "make(part):",
        "    for every cut d in 1..len(part):",
        "        left, right = part[:d], part[d:]",
        "        if left has no leading zero and right does not end in \"0\":",
        "            yield left + (\".\" + right if right else \"\")",
        "for every split i of digits:",
        "    pair every make(left) with every make(right): \"(a, b)\"",
        "return the pairs",
      ],
      code: `def ambiguous_coordinates(s):
    digits = s[1:-1]

    def make(part):
        forms = []
        for d in range(1, len(part) + 1):
            left, right = part[:d], part[d:]
            if (left == "0" or not left.startswith("0")) and not right.endswith("0"):
                forms.append(left + ("." + right if right else ""))
        return forms

    result = []
    for i in range(1, len(digits)):
        for a in make(digits[:i]):
            for b in make(digits[i:]):
                result.append(f"({a}, {b})")
    return result`,
      steps: [
        {
          title: "make() tries every cut",
          body:
            "Instead of inserting a dot and validating later, cut the part after `d` digits: the left piece becomes the whole part and the right piece becomes the fraction (no dot when the right piece is empty).\n\nOne cut = one candidate number.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: 'make("23"), d = 1',
              values: ["2", "3"],
              states: { 0: "active", 1: "compare" },
              connectors: [{ from: 0, to: 1, label: "dot goes here", tone: "amber" }],
            },
          ],
        },
        {
          title: "make(\"1\"): cut d = 1 → 1 | empty",
          body:
            "The shortest part: `d` can only be 1, so `left = \"1\"` and `right = \"\"`.\n\nNow check both pieces before appending anything.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: 'part = "1"', values: ["1"], states: { 0: "active" } },
            {
              kind: "vars",
              items: [
                { name: "left", value: "1" },
                { name: "right", value: "(empty)" },
              ],
            },
          ],
        },
        {
          title: "Both checks pass → \"1\"",
          body:
            "`left = \"1\"` is not a leading zero problem, and `right` is empty so it cannot end in 0. The candidate is just `\"1\"`.",
          pseudoLine: 5,
          codeLine: 8,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left == 0 or no leading 0", value: "true" },
                { name: "right ends with 0?", value: "no (empty)" },
                { name: "append", value: '"1"', state: "new" },
              ],
            },
          ],
        },
        {
          title: 'make("23"): d = 1 → 2 | 3',
          body:
            "Cut after the first digit: `left = \"2\"`, `right = \"3\"`. This cut corresponds to the number `2.3`.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            { kind: "array", label: 'part = "23"', values: ["2", "3"], states: { 0: "active", 1: "compare" } },
            {
              kind: "vars",
              items: [
                { name: "left", value: "2" },
                { name: "right", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Checks pass → append \"2.3\"",
          body:
            "`\"2\"` has no leading zero and `\"3\"` does not end in 0, so the fraction is allowed: `\"2\" + \".\" + \"3\" = \"2.3\"`.\n\nIf `right` ended in 0 - say `\"20\"` - the dot would be rejected, because `2.0` would strip back to the same digits as `20`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left starts with 0?", value: "no" },
                { name: "right ends with 0?", value: "no" },
                { name: "forms", value: '["2.3"]', state: "new" },
              ],
            },
          ],
        },
        {
          title: 'make("23"): d = 2 → 23 | empty',
          body:
            "The last cut puts everything on the left: `left = \"23\"`, `right = \"\"`. Both checks pass, so the integer `\"23\"` is also a form.\n\n`make(\"23\") = [\"2.3\", \"23\"]` - the dot first, the integer second.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "vars",
              items: [
                { name: "left", value: "23" },
                { name: "right", value: "(empty)" },
                { name: "forms", value: '["2.3", "23"]', state: "new" },
              ],
            },
          ],
        },
        {
          title: "Split 1: pair the two lists",
          body:
            "For `i = 1`: `make(\"1\") = [\"1\"]` and `make(\"23\") = [\"2.3\", \"23\"]`. The product of the two lists gives both coordinates at once.",
          pseudoLine: 7,
          codeLine: 13,
          visual: [
            {
              kind: "hash",
              label: "make results",
              entries: [
                { key: "make(1)", value: "1" },
                { key: "make(23)", value: "2.3, 23" },
              ],
            },
            { kind: "array", label: "result", values: ["(1, 2.3)", "(1, 23)"], states: { 0: "found", 1: "found" } },
          ],
        },
        {
          title: "Split 2: make(12) and make(3)",
          body:
            "For `i = 2`: `make(\"12\")` cuts into `1.2` and `12`; `make(\"3\")` is just `3`.\n\nNo invalid form ever exists, so nothing needs to be filtered.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "hash",
              label: "make results",
              entries: [
                { key: "make(12)", value: "1.2, 12" },
                { key: "make(3)", value: "3" },
              ],
            },
          ],
        },
        {
          title: "Pair → (1.2, 3), (12, 3)",
          body:
            "Append the product. Together with split 1 that is the full answer set.",
          pseudoLine: 8,
          codeLine: 16,
          visual: [
            {
              kind: "array",
              label: "result",
              values: ["(1, 2.3)", "(1, 23)", "(1.2, 3)", "(12, 3)"],
              states: { 2: "active", 3: "active" },
            },
          ],
        },
        {
          title: "All four coordinates",
          body:
            "Return the list. Every split is tried once and each half yields at most `len(part)` valid forms - the same asymptotics as brute force, but with all invalid strings pruned at the source.",
          pseudoLine: 9,
          codeLine: 17,
          visual: [
            {
              kind: "answer",
              label: "return",
              value: '["(1, 2.3)", "(1, 23)", "(1.2, 3)", "(12, 3)"]',
              sub: "the order the repo solution produces",
            },
          ],
        },
      ],
    },
  ],
};
