import type { Lesson } from "../../lib/types";

export const findSmallestLetterGreaterThanTarget: Lesson = {
  question: 744,
  statement:
    "You are given an array of characters `letters` sorted in non-decreasing order and a character `target`. Return the smallest character in `letters` that is strictly greater than `target`. If no such character exists, return `letters[0]` - the comparison wraps around.",
  example: {
    input: 'letters = ["c","f","j"], target = "a"',
    output: '"c"',
    explanation: '"c" is the smallest letter strictly greater than "a".',
  },
  tags: ["Array", "Binary Search"],
  approaches: [
    {
      id: "linear-scan",
      name: "Linear scan",
      tagline: "Walk the sorted array and return the first letter bigger than the target.",
      time: "O(n)",
      space: "O(1)",
      pseudocode: [
        "for ch in letters:",
        "    if ch > target:",
        "        return ch",
        "return letters[0]",
      ],
      code: `def next_greatest_letter(letters, target):
    for ch in letters:
        if ch > target:
            return ch
    return letters[0]`,
      steps: [
        {
          title: "Scan from the left",
          body:
            'The literal solution ignores that the array is sorted: walk it and return the first letter strictly greater than `target = "a"`.\n\nStart at index 0, holding `"c"`.',
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "letters",
              chars: true,
              values: ["c", "f", "j"],
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "vars", items: [{ name: "target", value: '"a"' }] },
          ],
        },
        {
          title: 'Compare "c" > "a"',
          body:
            'Compute the comparison for the current letter: `"c" > "a"` is True - c comes after a in the alphabet.\n\nOnly now do we decide what to do with the result.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "letters",
              chars: true,
              values: ["c", "f", "j"],
              states: { 0: "compare" },
              pointers: [{ name: "ch", index: 0 }],
            },
            { kind: "calc", left: "c", op: ">", right: "a", result: "True", verdict: "match", verdictText: 'first letter greater than "a"' },
          ],
        },
        {
          title: 'Return "c"',
          body:
            'The condition is True, so return immediately: `"c"`. One comparison was enough because the first letter already wins.\n\nIf it had failed, the loop would move on to `"f"` and then `"j"`.',
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "letters",
              chars: true,
              values: ["c", "f", "j"],
              states: { 0: "found", 1: "out", 2: "out" },
            },
            { kind: "answer", label: "return", value: '"c"', sub: "first letter greater than target" },
          ],
        },
        {
          title: 'When nothing is greater: target "j"',
          body:
            'Take `target = "j"`. Every check fails: `"c" > "j"` is False, `"f" > "j"` is False, and even `"j" > "j"` is False - the comparison is **strict**.\n\nThe loop runs off the end without returning anything.',
          pseudoLine: 2,
          codeLine: 3,
          visual: [
            {
              kind: "array",
              label: "letters",
              chars: true,
              values: ["c", "f", "j"],
              states: { 0: "compare", 1: "compare", 2: "compare" },
            },
            {
              kind: "vars",
              items: [
                { name: '"c" > "j"', value: "False", state: "muted" },
                { name: '"f" > "j"', value: "False", state: "muted" },
                { name: '"j" > "j"', value: "False", state: "muted" },
              ],
            },
          ],
        },
        {
          title: 'Wrap around → letters[0] = "c"',
          body:
            'The problem wraps: when no letter is greater, return the first one. `letters[0] = "c"` - which is also the smallest letter, since the array is sorted.\n\nThat is why the answer for target `"j"` is `"c"`.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "letters",
              chars: true,
              values: ["c", "f", "j"],
              states: { 0: "found", 1: "muted", 2: "muted" },
            },
            { kind: "answer", label: "return", value: '"c"', sub: 'no letter > "j", so wrap to letters[0]' },
          ],
        },
      ],
    },
    {
      id: "binary-search",
      name: "Binary search",
      tagline: "Halve the range each probe and let left land on the first letter greater than the target.",
      time: "O(log n)",
      space: "O(1)",
      pseudocode: [
        "left, right = 0, len(letters) - 1",
        "while left <= right:",
        "    mid = (left + right) // 2",
        "    if letters[mid] <= target:",
        "        left = mid + 1",
        "    else:",
        "        right = mid - 1",
        "return letters[left % len(letters)]",
      ],
      code: `def next_greatest_letter(letters, target):
    left, right = 0, len(letters) - 1
    while left <= right:
        mid = (left + right) // 2
        if letters[mid] <= target:
            left = mid + 1
        else:
            right = mid - 1
    return letters[left % len(letters)]`,
      steps: [
        {
          title: "Bounds: left = 0, right = 2",
          body:
            "Binary search keeps a range `[left, right]` that may still contain the answer. Start with the whole array: `left = 0`, `right = len(letters) - 1 = 2`.\n\nThe invariant: everything left of `left` is `<= target` and can be discarded.",
          pseudoLine: 1,
          codeLine: 2,
          visual: [
            {
              kind: "array",
              label: "letters",
              chars: true,
              values: ["c", "f", "j"],
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "vars", items: [{ name: "target", value: '"a"' }] },
          ],
        },
        {
          title: "mid = (0 + 2) // 2 = 1",
          body:
            "Compute the middle index of the range **before** looking at any letter: `(0 + 2) // 2 = 1`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "letters",
              chars: true,
              values: ["c", "f", "j"],
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 1 },
                { name: "right", index: 2, tone: "mint" },
              ],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "(0 + 2)", op: "//", right: "2", result: "1" },
          ],
        },
        {
          title: 'letters[1] = "f" <= "a"?',
          body:
            'Probe `letters[1] = "f"`. The test is `letters[mid] <= target`: `"f" <= "a"` is False - f is already greater than a.\n\nSo the answer is at index 1 or to its left; everything right of mid is irrelevant.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "letters",
              chars: true,
              values: ["c", "f", "j"],
              states: { 1: "compare" },
              pointers: [{ name: "mid", index: 1 }],
              window: { from: 0, to: 2 },
            },
            { kind: "calc", left: "f", op: "<=", right: "a", result: "False", verdictText: 'not <= "a" → search the left half' },
          ],
        },
        {
          title: "False → right = mid − 1 = 0",
          body:
            "Because the probe was greater than the target, discard `mid` and everything to its right: `right = 1 - 1 = 0`.\n\nThe range shrinks from 3 cells to 1.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "letters",
              chars: true,
              values: ["c", "f", "j"],
              states: { 0: "active", 1: "out", 2: "out" },
              pointers: [
                { name: "left", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "vars", items: [{ name: "right", value: "1 − 1 = 0", state: "active" }] },
          ],
        },
        {
          title: "mid = (0 + 0) // 2 = 0",
          body: "The range is now a single cell `[0, 0]`, so the middle is `(0 + 0) // 2 = 0`.",
          pseudoLine: 3,
          codeLine: 4,
          visual: [
            {
              kind: "array",
              label: "letters",
              chars: true,
              values: ["c", "f", "j"],
              pointers: [
                { name: "left", index: 0 },
                { name: "mid", index: 0 },
                { name: "right", index: 0, tone: "mint" },
              ],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "(0 + 0)", op: "//", right: "2", result: "0" },
          ],
        },
        {
          title: 'letters[0] = "c" <= "a"?',
          body:
            'Probe `letters[0] = "c"`: `"c" <= "a"` is False again. The letter is greater than the target, so index 0 is a real candidate - but nothing to its right survives.',
          pseudoLine: 4,
          codeLine: 5,
          visual: [
            {
              kind: "array",
              label: "letters",
              chars: true,
              values: ["c", "f", "j"],
              states: { 0: "compare" },
              pointers: [{ name: "mid", index: 0 }],
              window: { from: 0, to: 0 },
            },
            { kind: "calc", left: "c", op: "<=", right: "a", result: "False", verdictText: "still greater than the target" },
          ],
        },
        {
          title: "False → right = −1, loop ends",
          body:
            "Set `right = 0 - 1 = -1`. Now `left = 0` is greater than `right = -1`, so the while condition `0 <= -1` is False and the search stops.\n\n`left` never moved from 0, meaning `letters[0]` is the first letter greater than the target.",
          pseudoLine: 7,
          codeLine: 8,
          visual: [
            {
              kind: "array",
              label: "letters",
              chars: true,
              values: ["c", "f", "j"],
              states: { 0: "active" },
              pointers: [{ name: "left", index: 0, tone: "mint" }],
            },
            { kind: "calc", left: "0", op: "<=", right: "-1", result: "False", verdictText: "while condition fails → stop" },
            { kind: "vars", items: [{ name: "left", value: "0" }, { name: "right", value: "0 − 1 = −1", state: "muted" }] },
          ],
        },
        {
          title: "Return letters[0 % 3]",
          body:
            'The modulo handles the wrap: `0 % 3 = 0`, so return `letters[0] = "c"`.\n\nIndex 0 is inside the array, so the wrap is a no-op here.',
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            { kind: "calc", left: "0", op: "%", right: "3", result: "0" },
            {
              kind: "array",
              label: "letters",
              chars: true,
              values: ["c", "f", "j"],
              states: { 0: "found", 1: "muted", 2: "muted" },
            },
            { kind: "answer", label: "return", value: '"c"', sub: "letters[0]" },
          ],
        },
        {
          title: 'Wrap case: target "j"',
          body:
            'For `target = "j"` every probe satisfies `letters[mid] <= target`, so `left` climbs to 3 - one past the end. Then `3 % 3 = 0` and the answer wraps to `"c"`.\n\nThat is the same wrap the linear scan does with `return letters[0]`.',
          pseudoLine: 8,
          codeLine: 9,
          visual: [
            {
              kind: "array",
              label: "letters",
              chars: true,
              values: ["c", "f", "j"],
              states: { 0: "muted", 1: "muted", 2: "muted" },
            },
            { kind: "calc", left: "3", op: "%", right: "3", result: "0", verdictText: "left ran past the end → wrap" },
            { kind: "answer", label: "return", value: '"c"', sub: 'target "j" has no greater letter' },
          ],
        },
      ],
    },
  ],
};
