import type { Lesson } from "../../lib/types";

export const largestNumber: Lesson = {
  question: 179,
  statement:
    "Given a list of non-negative integers `nums`, arrange them so they form the largest possible number, and return it as a string. The result can be far too large for a normal integer, so it is returned as a string - and it must not start with zeros unless the whole number is `\"0\"`.",
  example: {
    input: "nums = [10, 2]",
    output: '"210"',
    explanation: '2 before 10 gives "210"; 10 before 2 gives "102" - 210 is larger.',
  },
  tags: ["Array", "String", "Greedy", "Sorting"],
  approaches: [
    {
      id: "all-permutations",
      name: "All permutations",
      tagline: "Every order is a candidate - build them all and keep the biggest string.",
      time: "O(n! · n)",
      space: "O(n)",
      pseudocode: [
        "best = \"0\"",
        "for perm in all permutations of nums:",
        "    candidate = concatenate str(x) for x in perm",
        "    if candidate > best:",
        "        best = candidate",
        "return best.lstrip(\"0\") or \"0\"",
      ],
      code: `from itertools import permutations

def largest_number(nums):
    best = "0"
    for perm in permutations(nums):
        candidate = "".join(str(x) for x in perm)
        if candidate > best:
            best = candidate
    return best.lstrip("0") or "0"`,
      steps: [
        {
          title: "Try every order",
          body:
            "The most literal idea: a number made from all values is just one specific order of them, so try all `n!` orders and keep the largest string.\n\nFor `[10, 2]` there are only `2! = 2` orders.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [10, 2],
              pointers: [
                { name: "1st", index: 0 },
                { name: "2nd", index: 1, tone: "mint" },
              ],
            },
            { kind: "vars", items: [{ name: "orders", value: "2! = 2" }] },
          ],
        },
        {
          title: '10 then 2 → "102"',
          body:
            "Concatenate in this order: `\"10\" + \"2\" = \"102\"`. The first candidate becomes `best` by default.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [10, 2],
              pointers: [
                { name: "1st", index: 0 },
                { name: "2nd", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: '"10"', op: "+", right: '"2"', result: '"102"' },
            { kind: "vars", items: [{ name: "best", value: '"102"' }] },
          ],
        },
        {
          title: '2 then 10 → "210"',
          body:
            "The other order: `\"2\" + \"10\" = \"210\"`.\n\nSame digits, different arrangement - and this one already looks bigger because it starts with 2.",
          pseudoLine: 3,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [2, 10],
              pointers: [
                { name: "1st", index: 0 },
                { name: "2nd", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", left: '"2"', op: "+", right: '"10"', result: '"210"' },
          ],
        },
        {
          title: '"210" > "102" → best',
          body:
            "Both candidates have the same length, so plain string comparison agrees with numeric comparison: `\"210\" > \"102\"`. Keep the bigger one.\n\nAfter all orders are checked, `best` is the answer.",
          pseudoLine: 4,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "order",
              values: [2, 10],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "compare", value: '"210" > "102"' },
                { name: "best", value: '"210"', state: "found" },
              ],
            },
          ],
        },
        {
          title: "It explodes fast",
          body:
            "With 5 values there are already `5! = 120` orders, with 10 values 3.6 million, and with 20 values 2.4 quintillion - hopeless.\n\nNo order can be skipped by this approach, so it is only useful for very small inputs.",
          pseudoLine: 2,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "nums",
              values: [3, 30, 34, 5, 9],
            },
            {
              kind: "vars",
              items: [
                { name: "5 values", value: "5! = 120" },
                { name: "10 values", value: "3.6M" },
                { name: "20 values", value: "2.4e18" },
              ],
            },
          ],
        },
        {
          title: 'Return "210"',
          body:
            "For `nums = [10, 2]` the best order is `2, 10` → `\"210\"`.\n\nEdge case: `[0, 0]` produces `\"00\"` - strip leading zeros and fall back to `\"0\"`.",
          pseudoLine: 6,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "result",
              chars: true,
              values: ["2", "1", "0"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: '"210"', sub: "a string, not an integer" },
          ],
        },
      ],
    },
    {
      id: "repeated-key-sort",
      name: "Repeated-string key",
      tagline: "Pad every string with itself, then sort - no comparator function needed.",
      time: "O(n log n · k)",
      space: "O(n · k)",
      pseudocode: [
        "strs = [str(x) for x in nums]",
        "width = longest string length",
        "sort strs by s * width, descending",
        "return \"\".join(strs).lstrip(\"0\") or \"0\"",
      ],
      code: `def largest_number(nums):
    strs = [str(x) for x in nums]
    width = max(len(s) for s in strs)
    strs.sort(key=lambda s: s * width, reverse=True)
    return "".join(strs).lstrip("0") or "0"`,
      steps: [
        {
          title: "From pair compare to a sort key",
          body:
            "For two strings `a` and `b`, `a` should come first exactly when `a + b > b + a`. Comparing those concatenations is the same as comparing the infinite repetitions `a∞` and `b∞` - so repeating each string enough times turns the comparator into a plain sort key.\n\nFor `[10, 2]` the longest string has 2 characters, so `width = 2`.",
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["10", "2"],
              pointers: [{ name: "width", index: 0 }],
            },
            {
              kind: "vars",
              items: [
                { name: "len(\"10\")", value: "2" },
                { name: "len(\"2\")", value: "1" },
                { name: "width", value: "2", state: "active" },
              ],
            },
          ],
        },
        {
          title: 'Build the keys: "1010" vs "22"',
          body:
            "Repeat each string until it reaches the common width: `\"10\" * 2 = \"1010\"` and `\"2\" * 2 = \"22\"`.\n\nEach key now behaves like the infinite repetition of its string.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: '"10" × 2',
              chars: true,
              values: ["1", "0", "1", "0"],
            },
            {
              kind: "array",
              label: '"2" × 2',
              chars: true,
              values: ["2", "2"],
            },
          ],
        },
        {
          title: '"1010" < "22" → 2 first',
          body:
            "Compare character by character: `'1' < '2'` at the very first position, so `\"1010\" < \"22\"` and 2 sorts before 10.\n\nExactly the same decision the pairwise rule `\"2\" + \"10\" > \"10\" + \"2\"` makes - but with a key Python can sort on directly.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: '"10" × 2',
              chars: true,
              values: ["1", "0", "1", "0"],
              states: { 0: "compare" },
            },
            {
              kind: "array",
              label: '"2" × 2',
              chars: true,
              values: ["2", "2"],
              states: { 0: "compare" },
            },
            { kind: "vars", items: [{ name: "descending order", value: "2, 10" }] },
          ],
        },
        {
          title: "Same trick on [3, 30, 34, 5, 9]",
          body:
            "Width 2 again: keys `33, 3030, 3434, 55, 99`. Sorted descending they give `99, 55, 3434, 33, 3030` → `9, 5, 34, 3, 30` → `\"9534330\"`.\n\nNotice 3 before 30: `\"33\" > \"3030\"` matches `\"330\" > \"303\"`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "hash",
              label: "keys, sorted descending (value → key)",
              entries: [
                { key: "9", value: '"99"', state: "found" },
                { key: "5", value: '"55"' },
                { key: "34", value: '"3434"' },
                { key: "3", value: '"33"' },
                { key: "30", value: '"3030"' },
              ],
            },
          ],
        },
        {
          title: 'Join and strip zeros → "210"',
          body:
            "Joining the sorted strings gives `\"210\"`. `lstrip(\"0\")` handles the all-zero case: `[0, 0]` joins to `\"00\"` and falls back to `\"0\"`.\n\nThe key computation costs `O(n · k)` extra memory, but the comparisons stay a single string compare each.",
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "joined",
              chars: true,
              values: ["2", "1", "0"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: '"210"', sub: "O(n log n · k) time · O(n · k) space" },
          ],
        },
      ],
    },
    {
      id: "comparator-sort",
      name: "Comparator sort",
      tagline: "Teach the sort one rule: a before b whenever a+b beats b+a.",
      time: "O(n log n · k)",
      space: "O(n · k)",
      pseudocode: [
        "strs = [str(x) for x in nums]",
        "compare(a, b):",
        "    if a + b > b + a: return -1    # a first",
        "    if a + b < b + a: return 1",
        "    return 0",
        "sort strs with compare",
        "return \"\".join(strs).lstrip(\"0\") or \"0\"",
      ],
      code: `from functools import cmp_to_key

def largest_number(nums):
    strs = [str(x) for x in nums]

    def compare(a, b):
        if a + b > b + a:
            return -1
        if a + b < b + a:
            return 1
        return 0

    strs.sort(key=cmp_to_key(compare))
    return "".join(strs).lstrip("0") or "0"`,
      steps: [
        {
          title: "Sort with a custom comparator",
          body:
            "The rule is pairwise: `a` before `b` iff `a + b > b + a`. Python's sort wants a key, so `cmp_to_key` wraps the comparator into one.\n\n`compare` returns `-1` when `a` should come first, `1` when `b` should, and `0` for a tie.",
          pseudoLine: 2,
          codeLine: 6,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["10", "2"],
            },
            {
              kind: "vars",
              items: [
                { name: "return -1", value: "a first" },
                { name: "return 1", value: "b first" },
                { name: "return 0", value: "tie" },
              ],
            },
          ],
        },
        {
          title: 'Compare 10 and 2: "102" vs "210"',
          body:
            "Compute both concatenations before deciding anything: `\"10\" + \"2\" = \"102\"` and `\"2\" + \"10\" = \"210\"`.\n\nThe comparator never looks at the numbers - only at these two strings.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["10", "2"],
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1, tone: "mint" },
              ],
              connectors: [{ from: 0, to: 1, label: "a + b", tone: "amber" }],
            },
            { kind: "calc", label: "a + b", left: '"10"', op: "+", right: '"2"', result: '"102"' },
            { kind: "calc", label: "b + a", left: '"2"', op: "+", right: '"10"', result: '"210"' },
          ],
        },
        {
          title: '"210" is bigger → 2 goes first',
          body:
            "The first `if` fails (`\"102\" < \"210\"`), so the second returns `1`: the second argument, 2, should come first.\n\nThe sorted order is `[2, 10]`.",
          pseudoLine: 4,
          codeLine: 10,
          visual: [
            {
              kind: "array",
              label: "sorted strs",
              values: ["2", "10"],
              states: { 0: "found", 1: "found" },
            },
            {
              kind: "vars",
              items: [
                { name: "compare(10, 2)", value: "1", state: "active" },
                { name: "order", value: "2, 10" },
              ],
            },
          ],
        },
        {
          title: 'Compare 3 and 30: "330" vs "303"',
          body:
            "The same rule on a trickier pair - equal prefixes make it interesting: `\"3\" + \"30\" = \"330\"` and `\"30\" + \"3\" = \"303\"`.",
          pseudoLine: 3,
          codeLine: 7,
          visual: [
            {
              kind: "array",
              label: "strs",
              values: ["3", "30", "34", "5", "9"],
              pointers: [
                { name: "a", index: 0 },
                { name: "b", index: 1, tone: "mint" },
              ],
            },
            { kind: "calc", label: "a + b", left: '"3"', op: "+", right: '"30"', result: '"330"' },
            { kind: "calc", label: "b + a", left: '"30"', op: "+", right: '"3"', result: '"303"' },
          ],
        },
        {
          title: "330 wins → 3 before 30",
          body:
            "`\"330\" > \"303\"`, so compare returns `-1`: 3 first. Plain numeric order would have said 30 < 3 and gotten `303...` - the wrong answer.\n\nApplying the rule to every pair sorts `[3, 30, 34, 5, 9]` into `[9, 5, 34, 3, 30]`.",
          pseudoLine: 3,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "sorted strs",
              values: ["9", "5", "34", "3", "30"],
              states: { 0: "found", 1: "found", 2: "found", 3: "found", 4: "found" },
              caption: "join → \"9534330\"",
            },
          ],
        },
        {
          title: "Sort call → [2, 10]",
          body:
            "`strs.sort(key=cmp_to_key(compare))` runs the comparator `O(n log n)` times and reorders the strings accordingly.\n\nFor `[10, 2]` the result is `[2, 10]`.",
          pseudoLine: 6,
          codeLine: 13,
          visual: [
            {
              kind: "array",
              label: "sorted strs",
              values: ["2", "10"],
              states: { 0: "found", 1: "found" },
            },
          ],
        },
        {
          title: 'Join, strip zeros → "210"',
          body:
            "Join the sorted strings: `\"210\"`. If every entry is 0 the join is all zeros, and `lstrip(\"0\") or \"0\"` returns `\"0\"`.\n\nOne comparison rule, one sort - this is the canonical O(n log n) solution.",
          pseudoLine: 7,
          codeLine: 14,
          visual: [
            {
              kind: "array",
              label: "joined",
              chars: true,
              values: ["2", "1", "0"],
              states: { 0: "found", 1: "found", 2: "found" },
            },
            { kind: "answer", label: "return", value: '"210"', sub: "O(n log n · k) time · O(n · k) space" },
          ],
        },
      ],
    },
  ],
};
